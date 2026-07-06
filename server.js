import crypto from "crypto";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const port = Number(process.env.ICA_PROXY_PORT || 8787);
const ICA_AGENT_API_KEY = process.env.ICA_AGENT_API_KEY;
const ICA_AGENT_COOKIE = process.env.ICA_AGENT_COOKIE;

const ICA_AGENT_URL =
  process.env.ICA_AGENT_URL ||
  "https://servicesessentials.ibm.com/agenticapps/a2a/5a4f5c5d-4f07-4515-992a-b9e3525fa288/agents/6a1db021-4be1-4ce5-9cc9-c207bc9744e7";
const ICA_AGENT_RPC_URL = ICA_AGENT_URL.endsWith("/jsonrpc")
  ? ICA_AGENT_URL
  : `${ICA_AGENT_URL.replace(/\/$/, "")}/jsonrpc`;

function buildAuthHeaders() {
  if (ICA_AGENT_COOKIE) {
    return {
      Cookie: `ica_core_auth_proxy=${ICA_AGENT_COOKIE}`,
    };
  }

  if (ICA_AGENT_API_KEY) {
    return {
      Authorization: `Bearer ${ICA_AGENT_API_KEY}`,
    };
  }

  return {};
}

function buildIcaRequest(promptText) {
  return {
    jsonrpc: "2.0",
    id: crypto.randomUUID(),
    method: "message/send",
    params: {
      message: {
        kind: "message",
        messageId: crypto.randomUUID(),
        role: "user",
        parts: [{ kind: "text", text: promptText }],
      },
      configuration: {
        blocking: true,
        acceptedOutputModes: ["text/plain", "text/markdown", "application/json"],
      },
    },
  };
}

function extractTextFromParts(parts) {
  if (!Array.isArray(parts)) return "";

  return parts
    .flatMap((part) => {
      if (!part || typeof part !== "object") return [];
      if (typeof part.text === "string") return [part.text.trim()];
      if (part.kind === "data" && part.data !== undefined) {
        return [JSON.stringify(part.data)];
      }
      return [];
    })
    .filter(Boolean)
    .join("\n\n");
}

function extractTextFromMessage(message) {
  if (!message || typeof message !== "object") return "";
  return extractTextFromParts(message.parts);
}

function extractTextFromTask(task) {
  if (!task || typeof task !== "object") return "";

  const artifactText = Array.isArray(task.artifacts)
    ? task.artifacts
        .map((artifact) => extractTextFromParts(artifact?.parts))
        .filter(Boolean)
        .join("\n\n")
    : "";

  if (artifactText) return artifactText;

  const statusText = extractTextFromMessage(task.status?.message);
  if (statusText) return statusText;

  if (Array.isArray(task.history)) {
    const latestHistoryText = [...task.history]
      .reverse()
      .map((message) => extractTextFromMessage(message))
      .find(Boolean);

    if (latestHistoryText) return latestHistoryText;
  }

  return "";
}

function extractOutputText(payload) {
  if (!payload || typeof payload !== "object") return "";

  if (typeof payload.output_text === "string") return payload.output_text.trim();
  if (typeof payload.output === "string") return payload.output.trim();
  if (typeof payload.response === "string") return payload.response.trim();
  if (typeof payload.result === "string") return payload.result.trim();
  if (typeof payload.message === "string") return payload.message.trim();
  if (typeof payload.detail === "string") return payload.detail.trim();

  if (payload.result?.kind === "message") {
    return extractTextFromMessage(payload.result);
  }

  if (payload.result?.kind === "task") {
    return extractTextFromTask(payload.result);
  }

  if (payload.message?.kind === "message") {
    return extractTextFromMessage(payload.message);
  }

  if (payload.task?.kind === "task") {
    return extractTextFromTask(payload.task);
  }

  return "";
}

function extractErrorMessage(payload) {
  if (!payload || typeof payload !== "object") return "";

  if (typeof payload.error === "string") return payload.error.trim();
  if (typeof payload.detail === "string") return payload.detail.trim();
  if (typeof payload.message === "string") return payload.message.trim();

  if (payload.error && typeof payload.error === "object") {
    const message = typeof payload.error.message === "string"
      ? payload.error.message.trim()
      : "";
    const detail =
      typeof payload.error.data === "string"
        ? payload.error.data.trim()
        : payload.error.data
          ? JSON.stringify(payload.error.data)
          : "";

    return [message, detail].filter(Boolean).join(": ");
  }

  return "";
}

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/ica-agent", async (req, res) => {
  const promptText = String(req.body?.input || "").trim();

  if (!ICA_AGENT_API_KEY && !ICA_AGENT_COOKIE) {
    return res.status(500).json({
      error:
        "Missing ICA credentials. Set ICA_AGENT_API_KEY or ICA_AGENT_COOKIE in your local .env file.",
    });
  }

  if (!promptText) {
    return res.status(400).json({
      error: "Missing input text for ICA request.",
    });
  }

  const requestBody = buildIcaRequest(promptText);

  try {
    const upstreamResponse = await fetch(ICA_AGENT_RPC_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...buildAuthHeaders(),
      },
      body: JSON.stringify(requestBody),
    });

    const text = await upstreamResponse.text();
    const contentType = upstreamResponse.headers.get("content-type") || "";
    let data = null;

    if (contentType.includes("application/json")) {
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
    }

    const outputText = extractOutputText(data) || text;
    const errorMessage = extractErrorMessage(data) || (!upstreamResponse.ok ? text : "");

    if (!upstreamResponse.ok || data?.error) {
      return res.status(upstreamResponse.ok ? 400 : upstreamResponse.status).json({
        error: errorMessage || "ICA proxy request failed",
        upstreamStatus: upstreamResponse.status,
        raw: data || text,
      });
    }

    return res.json({
      output_text: outputText,
      raw: data || text,
    });
  } catch (error) {
    return res.status(502).json({
      error: error instanceof Error ? error.message : "ICA proxy request failed",
    });
  }
});

const server = app.listen(port, () => {
  console.log(`ICA proxy server running on http://localhost:${port}`);
  console.log(`ICA agent endpoint: ${ICA_AGENT_URL}`);
  console.log(`ICA agent RPC endpoint: ${ICA_AGENT_RPC_URL}`);
  console.log(
    `ICA auth mode: ${ICA_AGENT_COOKIE ? "session-cookie" : ICA_AGENT_API_KEY ? "bearer-api-key" : "missing"}`
  );
});

server.on("error", (error) => {
  if (error && typeof error === "object" && "code" in error && error.code === "EADDRINUSE") {
    console.error(
      `Port ${port} is already in use. The ICA proxy is likely already running. ` +
      `Stop the existing process or change ICA_PROXY_PORT in .env before restarting.`
    );
    process.exit(1);
  }

  throw error;
});

// Made with Bob
