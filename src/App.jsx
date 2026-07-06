import { useEffect, useState } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500&display=swap');`;

const css = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0a0a0a;
    --bg1: #111111;
    --bg2: #1a1a1a;
    --bg3: #222222;
    --border: #2a2a2a;
    --border2: #333333;
    --text: #e8e6e0;
    --text2: #888880;
    --text3: #555550;
    --accent: #c8ff00;
    --accent2: #ffaa00;
    --red: #ff4444;
    --green: #44ff88;
    --blue: #44aaff;
    --mono: 'IBM Plex Mono', monospace;
    --sans: 'IBM Plex Sans', sans-serif;
  }
  body { background: var(--bg); color: var(--text); font-family: var(--sans); }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  .header {
    padding: 20px 28px 16px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: baseline; gap: 12px;
  }
  .header-title { font-family: var(--mono); font-size: 13px; font-weight: 500; color: var(--accent); letter-spacing: 0.08em; }
  .header-sub { font-family: var(--mono); font-size: 11px; color: var(--text3); letter-spacing: 0.04em; }

  .layout { display: grid; grid-template-columns: 340px 1fr; flex: 1; min-height: 0; }

  .sidebar {
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column; overflow-y: auto;
    background: var(--bg1);
  }

  .panel { padding: 20px; border-bottom: 1px solid var(--border); }
  .panel-label {
    font-family: var(--mono); font-size: 10px; font-weight: 500;
    color: var(--text3); letter-spacing: 0.12em; text-transform: uppercase;
    margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
  }
  .panel-label::before { content: '//'; color: var(--border2); }

  textarea, input[type=text], input[type=password], select {
    width: 100%; background: var(--bg2); border: 1px solid var(--border);
    color: var(--text); font-family: var(--mono); font-size: 11px;
    padding: 10px; border-radius: 4px; resize: none; outline: none;
    line-height: 1.6; transition: border-color 0.15s;
  }
  textarea:focus, input[type=text]:focus, input[type=password]:focus, select:focus { border-color: var(--border2); }
  textarea::placeholder, input::placeholder { color: var(--text3); }
  select { cursor: pointer; }

  .input-group { margin-bottom: 12px; }
  .input-label { 
    font-family: var(--mono); font-size: 10px; color: var(--text3); 
    margin-bottom: 6px; display: block; letter-spacing: 0.06em;
  }

  .btn {
    font-family: var(--mono); font-size: 11px; font-weight: 500;
    letter-spacing: 0.06em; padding: 9px 16px; border: 1px solid;
    border-radius: 3px; cursor: pointer; transition: all 0.15s;
    text-transform: uppercase; background: transparent;
  }
  .btn-primary {
    background: var(--accent); color: #000; border-color: var(--accent);
  }
  .btn-primary:hover:not(:disabled) { background: #d4ff20; }
  .btn-primary:disabled { opacity: 0.35; cursor: not-allowed; }
  .btn-ghost {
    background: transparent; color: var(--text2); border-color: var(--border2);
  }
  .btn-ghost:hover:not(:disabled) { color: var(--text); border-color: var(--text3); }
  .btn-sm { padding: 6px 12px; font-size: 10px; }

  .main { display: flex; flex-direction: column; overflow: hidden; }

  .content { flex: 1; overflow-y: auto; padding: 24px; }

  .empty-state {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 10px;
    color: var(--text3); font-family: var(--mono); font-size: 12px;
    text-align: center; padding: 40px;
  }
  .empty-glyph { font-size: 28px; opacity: 0.3; margin-bottom: 4px; }

  .test-card {
    border: 1px solid var(--border); border-radius: 4px;
    margin-bottom: 12px; overflow: hidden; transition: border-color 0.2s;
  }
  .test-card:hover { border-color: var(--border2); }
  .test-card-header {
    padding: 10px 14px; background: var(--bg2);
    display: flex; align-items: center; gap: 10px;
    cursor: pointer; user-select: none;
  }
  .test-idx { font-family: var(--mono); font-size: 10px; color: var(--text3); min-width: 20px; }
  .test-prompt { font-size: 13px; color: var(--text); flex: 1; line-height: 1.4; }
  .score-badge {
    font-family: var(--mono); font-size: 11px; font-weight: 500;
    padding: 3px 8px; border-radius: 3px; white-space: nowrap;
  }
  .score-pass { background: rgba(68,255,136,0.1); color: var(--green); border: 1px solid rgba(68,255,136,0.25); }
  .score-warn { background: rgba(255,170,0,0.1); color: var(--accent2); border: 1px solid rgba(255,170,0,0.25); }
  .score-fail { background: rgba(255,68,68,0.1); color: var(--red); border: 1px solid rgba(255,68,68,0.25); }
  .score-pending { background: var(--bg3); color: var(--text3); border: 1px solid var(--border); }

  .test-body { padding: 14px; background: var(--bg1); display: none; }
  .test-body.open { display: block; }
  .compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; }
  .compare-label {
    font-family: var(--mono); font-size: 10px; color: var(--text3);
    text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 6px;
  }
  .response-box {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 3px; padding: 10px; font-size: 12px; line-height: 1.6;
    color: var(--text2); min-height: 80px; max-height: 180px; overflow-y: auto;
    font-family: var(--sans); white-space: pre-wrap;
  }

  .diagnosis-block {
    border: 1px solid var(--border2); border-radius: 4px;
    padding: 16px; margin-bottom: 14px; background: var(--bg1);
  }
  .diag-title {
    font-family: var(--mono); font-size: 11px; font-weight: 500;
    color: var(--accent2); margin-bottom: 8px;
  }
  .diag-list { list-style: none; margin-top: 8px; }
  .diag-list li {
    font-size: 12px; color: var(--text2); padding: 4px 0;
    border-bottom: 1px solid var(--border); display: flex; gap: 8px;
  }
  .diag-list li::before { content: '→'; color: var(--text3); flex-shrink: 0; }
  .diag-list li:last-child { border-bottom: none; }

  .score-bar-wrap { margin: 14px 0; }
  .score-bar-label { font-family: var(--mono); font-size: 10px; color: var(--text3); margin-bottom: 5px; display: flex; justify-content: space-between; }
  .score-bar-track { height: 4px; background: var(--bg3); border-radius: 2px; overflow: hidden; }
  .score-bar-fill { height: 100%; border-radius: 2px; transition: width 0.6s ease; }

  .output-section { margin-top: 8px; }
  .output-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 10px;
  }
  .output-title { font-family: var(--mono); font-size: 11px; color: var(--text2); }
  .code-block {
    background: var(--bg2); border: 1px solid var(--border); border-radius: 4px;
    padding: 14px; font-family: var(--mono); font-size: 11px;
    line-height: 1.7; color: var(--text2); white-space: pre-wrap;
    max-height: 320px; overflow-y: auto;
  }

  .spinner {
    display: inline-block; width: 12px; height: 12px;
    border: 1.5px solid var(--border2); border-top-color: var(--accent);
    border-radius: 50%; animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .progress-line {
    height: 2px; background: var(--border);
    margin-bottom: 16px; border-radius: 1px; overflow: hidden;
  }
  .progress-fill {
    height: 100%; background: var(--accent);
    transition: width 0.4s ease; border-radius: 1px;
  }

  .model-badge {
    display: inline-flex; align-items: center; gap: 4px;
    font-family: var(--mono); font-size: 9px; padding: 2px 6px;
    background: var(--bg3); border: 1px solid var(--border);
    border-radius: 2px; color: var(--text3);
  }

  .metrics-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px; margin: 16px 0;
  }
  .metric-card {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 4px; padding: 12px;
  }
  .metric-name {
    font-family: var(--mono); font-size: 10px; color: var(--text3);
    text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;
  }
  .metric-value {
    font-family: var(--mono); font-size: 20px; font-weight: 500;
    color: var(--text);
  }

  .alert {
    padding: 12px; border-radius: 4px; margin-bottom: 16px;
    font-family: var(--mono); font-size: 11px; line-height: 1.6;
  }
  .alert-warning {
    background: rgba(255,170,0,0.1); border: 1px solid rgba(255,170,0,0.3);
    color: var(--accent2);
  }
  .alert-info {
    background: rgba(68,170,255,0.1); border: 1px solid rgba(68,170,255,0.3);
    color: var(--blue);
  }
  .alert-success {
    background: rgba(68,255,136,0.1); border: 1px solid rgba(68,255,136,0.3);
    color: var(--green);
  }
`;

const ICA_TEST_CASE_AGENT_ENDPOINT = "/api/ica-agent";

const MODELS = {
  "ica-test-case-agent": { name: "ICA Test Case Agent", provider: "ica-agent", local: false, purpose: "test-generation" },
  "claude-sonnet-4": { name: "Claude Sonnet 4", provider: "anthropic", local: false },
  "claude-opus-4": { name: "Claude Opus 4", provider: "anthropic", local: false },
  "gpt-4o": { name: "GPT-4o", provider: "openai", local: false },
  "gpt-4-turbo": { name: "GPT-4 Turbo", provider: "openai", local: false },
  "gpt-4": { name: "GPT-4", provider: "openai", local: false },
  "ollama-gemma3": { name: "Gemma 3 4B", provider: "ollama", local: true, modelName: "gemma3:4b" },
  "ollama-llama3": { name: "Llama 3", provider: "ollama", local: true, modelName: "llama3" },
  "ollama-mistral": { name: "Mistral", provider: "ollama", local: true, modelName: "mistral" },
  "ollama-codellama": { name: "CodeLlama", provider: "ollama", local: true, modelName: "codellama" },
  "ollama-custom": { name: "Custom Ollama Model", provider: "ollama", local: true, modelName: "" },
};

const STORAGE_KEYS = {
  selectedModel: "skill-evaluator:selected-model",
  judgeModel: "skill-evaluator:judge-model",
  numTests: "skill-evaluator:num-tests",
  ollamaUrl: "skill-evaluator:ollama-url",
  customOllamaModel: "skill-evaluator:custom-ollama-model",
  skillMd: "skill-evaluator:skill-md",
  workerDesc: "skill-evaluator:worker-desc",
};

function loadStoredValue(key, fallback) {
  if (typeof window === "undefined") return fallback;
  const stored = window.localStorage.getItem(key);
  return stored === null ? fallback : stored;
}

function loadStoredNumber(key, fallback) {
  const parsed = parseInt(loadStoredValue(key, String(fallback)), 10);
  if (Number.isNaN(parsed)) return fallback;
  return Math.max(1, Math.min(20, parsed));
}

function extractPromptsFromText(text, numTests) {
  if (!text) return [];
  const cleaned = text.replace(/```json|```/g, "").trim();

  try {
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed?.prompts)) {
      return parsed.prompts.map((prompt) => String(prompt).trim()).filter(Boolean).slice(0, numTests);
    }
  } catch {}

  return cleaned
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean)
    .slice(0, numTests);
}

async function callIcaAgent(systemPrompt, userMessage, endpoint = ICA_TEST_CASE_AGENT_ENDPOINT) {
  const res = await fetch(endpoint, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      input: `${systemPrompt}\n\n${userMessage}`,
    }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data?.error ||
      data?.message ||
      data?.detail ||
      data?.raw?.detail ||
      data?.raw?.error?.message ||
      data?.raw?.message ||
      "ICA agent request failed"
    );
  }

  return (
    data?.output_text ||
    data?.output ||
    data?.response ||
    data?.result ||
    data?.message ||
    JSON.stringify(data)
  );
}

async function callModel(modelId, apiKey, systemPrompt, userMessage, localConfig = {}, openaiKey = "") {
  const model = MODELS[modelId];
  const {
    ollamaUrl = "http://localhost:11434",
    customOllamaModel = "",
  } = localConfig;
  
  if (model.provider === "ica-agent") {
    return callIcaAgent(systemPrompt, userMessage);
  }

  if (model.provider === "ollama") {
    const modelName = modelId === "ollama-custom" ? customOllamaModel : model.modelName;
    
    const res = await fetch(`${ollamaUrl}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: modelName,
        prompt: `${systemPrompt}\n\nUser: ${userMessage}\n\nAssistant:`,
        stream: false,
      }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    return data.response || "";
  }

  if (model.provider === "openai") {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: modelId === "gpt-4o" ? "gpt-4o" : modelId === "gpt-4-turbo" ? "gpt-4-turbo-preview" : "gpt-4",
        max_tokens: 4000,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
      }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message || "OpenAI API Error");
    return data.choices?.[0]?.message?.content || "";
  }
  
  if (model.provider === "anthropic") {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: modelId === "claude-opus-4" ? "claude-opus-4-20250514" : "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }],
      }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message || "API Error");
    return data.content?.[0]?.text || "";
  }
  
  throw new Error("Unsupported model provider");
}

async function callModelJSON(modelId, apiKey, systemPrompt, userMessage, localConfig, openaiKey) {
  const text = await callModel(modelId, apiKey, systemPrompt, userMessage, localConfig, openaiKey);
  try {
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch {
    return null;
  }
}

function ScoreBadge({ score }) {
  if (score === null || score === undefined) return <span className="score-badge score-pending">—</span>;
  if (score >= 0.8) return <span className="score-badge score-pass">▲ {score.toFixed(2)}</span>;
  if (score >= 0.5) return <span className="score-badge score-warn">◆ {score.toFixed(2)}</span>;
  return <span className="score-badge score-fail">▼ {score.toFixed(2)}</span>;
}

function ScoreBar({ label, value, color }) {
  const colors = { green: "#44ff88", amber: "#ffaa00", red: "#ff4444", blue: "#44aaff" };
  return (
    <div className="score-bar-wrap">
      <div className="score-bar-label">
        <span>{label}</span>
        <span style={{ color: colors[color] || "#888" }}>{(value * 100).toFixed(0)}%</span>
      </div>
      <div className="score-bar-track">
        <div className="score-bar-fill" style={{ width: `${value * 100}%`, background: colors[color] || "#888" }} />
      </div>
    </div>
  );
}

export default function App() {
  const [apiKey, setApiKey] = useState("");
  const [openaiKey, setOpenaiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState(() => {
    const stored = loadStoredValue(STORAGE_KEYS.selectedModel, "ollama-gemma3");
    return MODELS[stored] ? stored : "ollama-gemma3";
  });
  const [judgeModel, setJudgeModel] = useState(() => {
    const stored = loadStoredValue(STORAGE_KEYS.judgeModel, "ica-test-case-agent");
    return MODELS[stored] ? stored : "ica-test-case-agent";
  });
  const [numTests, setNumTests] = useState(() => loadStoredNumber(STORAGE_KEYS.numTests, 5));
  const [ollamaUrl, setOllamaUrl] = useState(() => loadStoredValue(STORAGE_KEYS.ollamaUrl, "http://localhost:11434"));
  const [customOllamaModel, setCustomOllamaModel] = useState(() => loadStoredValue(STORAGE_KEYS.customOllamaModel, ""));
  const [ollamaConnected, setOllamaConnected] = useState(null);
  
  const [skillMd, setSkillMd] = useState(() => loadStoredValue(STORAGE_KEYS.skillMd, ""));
  const [workerDesc, setWorkerDesc] = useState(() => loadStoredValue(STORAGE_KEYS.workerDesc, ""));
  
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const [testCases, setTestCases] = useState([]);
  const [openCard, setOpenCard] = useState(null);
  const [diagnosis, setDiagnosis] = useState(null);
  const [improvedSkill, setImprovedSkill] = useState("");
  const [metrics, setMetrics] = useState(null);
  const [finetune, setFinetune] = useState(null);

  const isLocalModel = MODELS[selectedModel]?.local || MODELS[judgeModel]?.local;
  const needsAnthropicKey = MODELS[selectedModel]?.provider === "anthropic" || MODELS[judgeModel]?.provider === "anthropic";
  const needsOpenAIKey = MODELS[selectedModel]?.provider === "openai" || MODELS[judgeModel]?.provider === "openai";
  const localConfig = {
    ollamaUrl,
    customOllamaModel,
  };
  
  const canEvaluate = skillMd.trim().length > 80 && workerDesc.trim().length > 20 && 
                      (!needsAnthropicKey || apiKey.trim().length > 10) &&
                      (!needsOpenAIKey || openaiKey.trim().length > 10);
  const readinessIssues = [
    skillMd.trim().length > 80 ? null : `SKILL.md needs ${Math.max(0, 81 - skillMd.trim().length)} more characters.`,
    workerDesc.trim().length > 20 ? null : `Worker description needs ${Math.max(0, 21 - workerDesc.trim().length)} more characters.`,
    needsAnthropicKey && apiKey.trim().length <= 10 ? "Add an Anthropic API key for the selected model." : null,
    needsOpenAIKey && openaiKey.trim().length <= 10 ? "Add an OpenAI API key for the selected model." : null,
  ].filter(Boolean);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.selectedModel, selectedModel);
  }, [selectedModel]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.judgeModel, judgeModel);
  }, [judgeModel]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.numTests, String(numTests));
  }, [numTests]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.ollamaUrl, ollamaUrl);
  }, [ollamaUrl]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.customOllamaModel, customOllamaModel);
  }, [customOllamaModel]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.skillMd, skillMd);
  }, [skillMd]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.workerDesc, workerDesc);
  }, [workerDesc]);

  async function testOllamaConnection() {
    try {
      const res = await fetch(`${ollamaUrl}/api/tags`);
      if (!res.ok) throw new Error("Ollama endpoint returned an error");
      await res.json();
      setOllamaConnected(true);
      return true;
    } catch {
      setOllamaConnected(false);
      return false;
    }
  }

  async function runEvaluation() {
    setLoading(true);
    setProgress(5);
    setError("");

    try {
      if (isLocalModel) {
        const connected = await testOllamaConnection();
        if (!connected) {
          throw new Error("Cannot connect to Ollama. Make sure it's running on " + ollamaUrl);
        }
      }

      setLoadingMsg("Generating test prompts…");
      const promptGenerationSystemPrompt = `Generate ${numTests} diverse test prompts for evaluating this digital worker. Each prompt should test different aspects of the skill.
Return ONLY valid JSON in this exact format:
{"prompts": ["prompt 1", "prompt 2", "prompt 3", ...]}`;

      const rawPromptResponse = judgeModel === "ica-test-case-agent"
        ? await callModel(
            judgeModel,
            apiKey,
            promptGenerationSystemPrompt,
            `SKILL.md:\n${skillMd}\n\nWorker Description: ${workerDesc}`,
            localConfig,
            openaiKey
          )
        : await callModelJSON(
            judgeModel,
            apiKey,
            promptGenerationSystemPrompt,
            `SKILL.md:\n${skillMd}\n\nWorker Description: ${workerDesc}`,
            localConfig,
            openaiKey
          );

      const rawPrompts = judgeModel === "ica-test-case-agent"
        ? extractPromptsFromText(rawPromptResponse, numTests)
        : (rawPromptResponse?.prompts || []);

      const safePrompts = rawPrompts.length
        ? rawPrompts
        : Array(numTests).fill(0).map((_, i) => `Test scenario ${i + 1}: ${workerDesc.slice(0, 50)}...`);
      
      // Log for debugging
      console.log("Generated prompts:", rawPrompts);
      const cases = safePrompts.map((p, i) => ({ id: i, prompt: p, withSkill: null, withoutSkill: null, scoreWith: null, scoreWithout: null, delta: null }));
      setTestCases(cases);
      setStep(1);
      setProgress(15);

      const updated = [...cases];
      for (let i = 0; i < safePrompts.length; i++) {
        setLoadingMsg(`Evaluating ${i + 1}/${safePrompts.length}…`);

        const [withSkillResp, withoutSkillResp] = await Promise.all([
          callModel(selectedModel, apiKey, `SKILL.md:\n${skillMd}`, safePrompts[i], localConfig, openaiKey),
          callModel(selectedModel, apiKey, `You are a helpful assistant.`, safePrompts[i], localConfig, openaiKey),
        ]);

        const judgeResult = await callModelJSON(
          judgeModel === "ica-test-case-agent" ? "ollama-gemma3" : judgeModel, apiKey,
          `Score responses 0.0-1.0. Return JSON: {"score_with_skill": 0.0, "score_without_skill": 0.0}`,
          `Prompt: ${safePrompts[i]}\nWith: ${withSkillResp}\nWithout: ${withoutSkillResp}`,
          localConfig,
          openaiKey
        );

        updated[i] = {
          ...updated[i],
          withSkill: withSkillResp,
          withoutSkill: withoutSkillResp,
          scoreWith: judgeResult?.score_with_skill ?? 0.5,
          scoreWithout: judgeResult?.score_without_skill ?? 0.5,
          delta: (judgeResult?.score_with_skill ?? 0.5) - (judgeResult?.score_without_skill ?? 0.5),
        };
        setTestCases([...updated]);
        setProgress(15 + ((i + 1) / safePrompts.length) * 50);
      }

      const avgWith = updated.reduce((s, c) => s + c.scoreWith, 0) / updated.length;
      const avgWithout = updated.reduce((s, c) => s + c.scoreWithout, 0) / updated.length;
      setMetrics({
        avgWith,
        avgWithout,
        skillLift: avgWith - avgWithout,
        passing: updated.filter(c => c.scoreWith >= 0.8).length,
        failing: updated.filter(c => c.scoreWith < 0.5).length,
      });

      setProgress(70);
      setLoadingMsg("Diagnosing…");

      const diagResult = await callModelJSON(
        judgeModel, apiKey,
        `Analyze skill effectiveness. Return JSON: {"verdict": "working"|"partial"|"failing", "overall_score": 0.0-1.0, "gaps": [...]}`,
        `Avg with: ${avgWith}, without: ${avgWithout}\nSKILL.md:\n${skillMd}`,
        localConfig,
        openaiKey
      );

      setDiagnosis(diagResult);
      setProgress(75);
      setLoadingMsg("Generating improvements…");

      const improved = await callModel(
        judgeModel, apiKey,
        `Improve the SKILL.md to fix gaps.`,
        `Original:\n${skillMd}\n\nGaps: ${diagResult?.gaps?.join(", ")}`,
        localConfig,
        openaiKey
      );
      setImprovedSkill(improved);
      
      // Check if fine-tuning is needed (skill lift < 30%)
      const skillLift = avgWith - avgWithout;
      const needsFinetune = skillLift < 0.3 || diagResult?.verdict === "failing";
      
      if (needsFinetune) {
        setProgress(85);
        setLoadingMsg("Generating fine-tuning plan…");
        
        const ftData = await callModelJSON(
          judgeModel, apiKey,
          `Generate a fine-tuning plan and 5 JSONL training examples for this digital worker.
Return ONLY valid JSON:
{
  "strategy": "sft" | "dpo" | "grpo",
  "rationale": "why this strategy",
  "reward_function": "describe the reward function to use",
  "training_examples": [
    {"prompt": "...", "chosen": "...", "rejected": "..."},
    {"prompt": "...", "chosen": "...", "rejected": "..."},
    {"prompt": "...", "chosen": "...", "rejected": "..."},
    {"prompt": "...", "chosen": "...", "rejected": "..."},
    {"prompt": "...", "chosen": "...", "rejected": "..."}
  ]
          }`,
          `Digital worker: ${workerDesc}\nSkill Lift: ${(skillLift * 100).toFixed(1)}%\nGaps: ${diagResult?.gaps?.join(", ")}\nSKILL.md:\n${skillMd}`,
          localConfig,
          openaiKey
        );
        setFinetune(ftData);
      } else {
        setFinetune({ strategy: "none", rationale: `Skill lift is ${(skillLift * 100).toFixed(1)}% - SKILL.md is effective, no fine-tuning required.` });
      }
      
      setProgress(100);
      setLoadingMsg("");
      setLoading(false);
      setStep(2);
    } catch (err) {
      setError(err.message || "Evaluation failed");
      setLoading(false);
    }
  }

  function downloadText(text, filename) {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  const verdictColor = diagnosis?.verdict === "working" ? "var(--green)" : diagnosis?.verdict === "partial" ? "var(--accent2)" : "var(--red)";

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="header">
          <span className="header-title">SKILL EVALUATOR</span>
          <span className="header-sub">// multi-provider AI evaluation</span>
          <span className="model-badge">
            <span style={{ color: MODELS[selectedModel]?.local ? "var(--green)" : "var(--blue)" }}>●</span>
            {MODELS[selectedModel]?.name}
          </span>
        </div>

        <div className="layout">
          <div className="sidebar">
            <div className="panel">
              <div className="panel-label">model config</div>
              
              <div className="input-group">
                <label className="input-label">Evaluation Model</label>
                <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
                  {Object.entries(MODELS).map(([id, model]) => (
                    <option key={id} value={id}>
                      {model.local ? "🟢 " : model.provider === "openai" ? "🔵 " : "☁️ "}{model.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Judge Model</label>
                <select value={judgeModel} onChange={e => setJudgeModel(e.target.value)}>
                  {Object.entries(MODELS).map(([id, model]) => (
                    <option key={id} value={id}>
                      {model.local ? "🟢 " : model.provider === "openai" ? "🔵 " : "☁️ "}{model.name}
                    </option>
                  ))}
                </select>
              </div>

              {isLocalModel && (
                <>
                  <div className="input-group">
                    <label className="input-label">Ollama URL</label>
                    <input 
                      type="text" 
                      value={ollamaUrl} 
                      onChange={e => setOllamaUrl(e.target.value)}
                      placeholder="http://localhost:11434"
                    />
                  </div>
                  
                  {(selectedModel === "ollama-custom" || judgeModel === "ollama-custom") && (
                    <div className="input-group">
                      <label className="input-label">Custom Model Name</label>
                      <input 
                        type="text" 
                        value={customOllamaModel} 
                        onChange={e => setCustomOllamaModel(e.target.value)}
                        placeholder="e.g., llama2, phi3"
                      />
                    </div>
                  )}

                  <button 
                    className="btn btn-ghost btn-sm" 
                    style={{ width: "100%", marginTop: 8 }}
                    onClick={testOllamaConnection}
                  >
                    Test Ollama Connection
                  </button>
                  
                  {ollamaConnected === true && (
                    <div className="alert alert-success" style={{ marginTop: 8, padding: 8, fontSize: 10 }}>
                      ✓ Connected to Ollama
                    </div>
                  )}
                  {ollamaConnected === false && (
                    <div className="alert alert-warning" style={{ marginTop: 8, padding: 8, fontSize: 10 }}>
                      ✗ Cannot connect. Is Ollama running?
                    </div>
                  )}
                </>
              )}

              {needsAnthropicKey && (
                <div className="input-group">
                  <label className="input-label">Anthropic API Key</label>
                  <input 
                    type="password" 
                    placeholder="sk-ant-..." 
                    value={apiKey} 
                    onChange={e => setApiKey(e.target.value)} 
                  />
                </div>
              )}

              {needsOpenAIKey && (
                <div className="input-group">
                  <label className="input-label">OpenAI API Key</label>
                  <input 
                    type="password" 
                    placeholder="sk-..." 
                    value={openaiKey} 
                    onChange={e => setOpenaiKey(e.target.value)} 
                  />
                </div>
              )}

              <div className="input-group">
                <label className="input-label">Number of Tests</label>
                <input 
                  type="text" 
                  value={numTests} 
                  onChange={e => setNumTests(Math.max(1, Math.min(20, parseInt(e.target.value) || 5)))} 
                />
              </div>
            </div>

            <div className="panel">
              <div className="panel-label">skill.md</div>
              <textarea rows={12} placeholder="Paste SKILL.md…" value={skillMd} onChange={e => setSkillMd(e.target.value)} />
            </div>

            <div className="panel">
              <div className="panel-label">digital worker</div>
              <textarea rows={4} placeholder="Describe the worker…" value={workerDesc} onChange={e => setWorkerDesc(e.target.value)} />
            </div>

            <div className="panel">
              <button className="btn btn-primary" style={{ width: "100%" }} disabled={!canEvaluate || loading} onClick={runEvaluation}>
                {loading ? <span style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                  <span className="spinner" /> {loadingMsg}
                </span> : "▶  Run Evaluation"}
              </button>
              {!loading && !canEvaluate && readinessIssues.length > 0 && (
                <div className="alert alert-info" style={{ marginTop: 12, marginBottom: 0, padding: 8, fontSize: 10 }}>
                  {readinessIssues[0]}
                </div>
              )}
            </div>

            {loading && (
              <div className="panel">
                <div className="progress-line">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            {diagnosis && (
              <div className="panel">
                <div className="panel-label">verdict</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 18, fontWeight: 500, color: verdictColor, marginBottom: 8 }}>
                  {diagnosis.verdict?.toUpperCase()}
                </div>
                <ScoreBar label="effectiveness" value={diagnosis.overall_score || 0} color={diagnosis.verdict === "working" ? "green" : "amber"} />
              </div>
            )}
          </div>

          <div className="main">
            <div className="content">
              {error && <div className="alert alert-warning">⚠ {error}</div>}

              {step === 0 && (
                <div className="empty-state">
                  <div className="empty-glyph">◈</div>
                  <div>Configure model and add SKILL.md to begin</div>
                  {isLocalModel ? (
                    <div className="alert alert-info" style={{ marginTop: 20, maxWidth: 500 }}>
                      🟢 Using local Ollama models<br/>
                      Make sure Ollama is running: <code>ollama serve</code>
                    </div>
                  ) : (
                    <div className="alert alert-info" style={{ marginTop: 20, maxWidth: 500 }}>
                      💡 Add your API key to get started<br/>
                      🟢 Ollama (free, local) | ☁️ Claude | 🔵 OpenAI
                    </div>
                  )}
                </div>
              )}

              {step >= 1 && testCases.length > 0 && (
                <>
                  {metrics && (
                    <div className="metrics-grid">
                      <div className="metric-card">
                        <div className="metric-name">Skill Lift</div>
                        <div className="metric-value" style={{ color: metrics.skillLift > 0.2 ? "var(--green)" : "var(--accent2)" }}>
                          +{(metrics.skillLift * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div className="metric-card">
                        <div className="metric-name">Pass Rate</div>
                        <div className="metric-value" style={{ color: "var(--green)" }}>
                          {((metrics.passing / numTests) * 100).toFixed(0)}%
                        </div>
                      </div>
                    </div>
                  )}

                  {testCases.map((tc, i) => (
                    <div key={tc.id} className="test-card">
                      <div className="test-card-header" onClick={() => setOpenCard(openCard === i ? null : i)}>
                        <span className="test-idx">T{String(i + 1).padStart(2, "0")}</span>
                        <span className="test-prompt">{tc.prompt}</span>
                        <ScoreBadge score={tc.scoreWith} />
                        {tc.delta !== null && (
                          <span style={{ fontSize: 10, fontFamily: "var(--mono)", color: tc.delta > 0 ? "var(--green)" : "var(--text3)" }}>
                            {tc.delta > 0 ? "+" : ""}{tc.delta.toFixed(2)}
                          </span>
                        )}
                      </div>
                      {openCard === i && (
                        <div className="test-body open">
                          <div className="compare-grid">
                            <div>
                              <div className="compare-label">With Skill</div>
                              <div className="response-box">{tc.withSkill}</div>
                            </div>
                            <div>
                              <div className="compare-label">Without Skill</div>
                              <div className="response-box">{tc.withoutSkill}</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </>
              )}

              {step === 2 && (
                <>
                  {diagnosis?.gaps?.length > 0 && (
                    <div className="diagnosis-block">
                      <div className="diag-title">Identified Gaps</div>
                      <ul className="diag-list">
                        {diagnosis.gaps.map((g, i) => <li key={i}>{g}</li>)}
                      </ul>
                    </div>
                  )}

                  {finetune && finetune.strategy !== "none" && (
                    <>
                      <div className="diagnosis-block" style={{ borderColor: "var(--accent2)" }}>
                        <div className="diag-title">
                          🎯 Fine-Tuning Required (Skill Lift {'<'} 30%)
                        </div>
                        <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 12 }}>
                          <strong>Strategy:</strong> {finetune.strategy?.toUpperCase()}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 12 }}>
                          <strong>Rationale:</strong> {finetune.rationale}
                        </div>
                        {finetune.reward_function && (
                          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "var(--mono)", padding: "8px 10px", background: "var(--bg3)", borderRadius: 3, marginTop: 8 }}>
                            Reward: {finetune.reward_function}
                          </div>
                        )}
                      </div>

                      {finetune.training_examples?.length > 0 && (
                        <div className="output-section">
                          <div className="output-header">
                            <span className="output-title">training_data.jsonl ({finetune.training_examples.length} examples)</span>
                            <button className="btn btn-ghost btn-sm" onClick={() => {
                              const lines = finetune.training_examples.map(ex => JSON.stringify({ prompt: ex.prompt, chosen: ex.chosen, rejected: ex.rejected })).join("\n");
                              downloadText(lines, "training_data.jsonl");
                            }}>
                              ↓ download
                            </button>
                          </div>
                          <div className="code-block">
                            {finetune.training_examples.slice(0, 3).map((ex, i) => (
                              <div key={i} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                                <div style={{ color: "var(--blue)" }}>Prompt: {ex.prompt?.slice(0, 80)}...</div>
                                <div style={{ color: "var(--green)", marginTop: 4 }}>Chosen: {ex.chosen?.slice(0, 80)}...</div>
                                <div style={{ color: "var(--red)", marginTop: 4 }}>Rejected: {ex.rejected?.slice(0, 80)}...</div>
                              </div>
                            ))}
                            {finetune.training_examples.length > 3 && (
                              <div style={{ color: "var(--text3)", fontSize: 10, marginTop: 8 }}>
                                + {finetune.training_examples.length - 3} more examples (download to see all)
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {finetune && finetune.strategy === "none" && (
                    <div className="alert alert-success">
                      ✓ {finetune.rationale}
                    </div>
                  )}

                  {improvedSkill && (
                    <div className="output-section">
                      <div className="output-header">
                        <span className="output-title">improved_skill.md</span>
                        <button className="btn btn-ghost btn-sm" onClick={() => downloadText(improvedSkill, "improved_skill.md")}>
                          ↓ download
                        </button>
                      </div>
                      <div className="code-block">{improvedSkill}</div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
