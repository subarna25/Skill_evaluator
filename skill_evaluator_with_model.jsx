import { useEffect, useState, useRef, useCallback } from "react";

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
  .btn-ghost:disabled { opacity: 0.3; cursor: not-allowed; }
  .btn-sm { padding: 6px 12px; font-size: 10px; }

  .main { display: flex; flex-direction: column; overflow: hidden; }

  .steps-bar {
    display: flex; border-bottom: 1px solid var(--border);
    padding: 0 24px; background: var(--bg1); gap: 0;
  }
  .step-tab {
    font-family: var(--mono); font-size: 10px; font-weight: 500;
    letter-spacing: 0.08em; text-transform: uppercase;
    padding: 13px 16px; color: var(--text3); cursor: default;
    border-bottom: 2px solid transparent; transition: all 0.15s;
    display: flex; align-items: center; gap: 6px;
  }
  .step-tab.active { color: var(--accent); border-bottom-color: var(--accent); }
  .step-tab.done { color: var(--text2); cursor: pointer; }
  .step-tab.done:hover { color: var(--text); }
  .step-num {
    width: 16px; height: 16px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 9px; border: 1px solid currentColor;
  }
  .step-tab.done .step-num { background: var(--border2); border-color: var(--border2); color: var(--text2); }
  .step-tab.active .step-num { background: var(--accent); border-color: var(--accent); color: #000; }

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
    color: var(--accent2); margin-bottom: 8px; display: flex;
    align-items: center; gap: 6px;
  }
  .diag-body { font-size: 13px; line-height: 1.7; color: var(--text2); }
  .diag-list { list-style: none; margin-top: 8px; }
  .diag-list li {
    font-size: 12px; color: var(--text2); padding: 4px 0;
    border-bottom: 1px solid var(--border); display: flex; gap: 8px;
  }
  .diag-list li::before { content: '→'; color: var(--text3); flex-shrink: 0; }
  .diag-list li:last-child { border-bottom: none; }

  .summary-bar {
    display: flex; gap: 20px; padding: 14px 0; margin-bottom: 20px;
    border-bottom: 1px solid var(--border);
  }
  .stat { text-align: center; }
  .stat-num { font-family: var(--mono); font-size: 24px; font-weight: 500; }
  .stat-label { font-family: var(--mono); font-size: 10px; color: var(--text3); letter-spacing: 0.08em; margin-top: 2px; }

  .score-bar-wrap { margin: 14px 0; }
  .score-bar-label { font-family: var(--mono); font-size: 10px; color: var(--text3); margin-bottom: 5px; display: flex; justify-content: space-between; }
  .score-bar-track { height: 4px; background: var(--bg3); border-radius: 2px; overflow: hidden; }
  .score-bar-fill { height: 100%; border-radius: 2px; transition: width 0.6s ease; }

  .output-section { margin-top: 8px; }
  .output-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 10px;
  }
  .output-title { font-family: var(--mono); font-size: 11px; color: var(--text2); letter-spacing: 0.06em; }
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
  .metric-desc {
    font-size: 11px; color: var(--text3); margin-top: 4px; line-height: 1.4;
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
`;

const STEP_LABELS = ["01 config", "02 evaluate", "03 diagnose", "04 fine-tune"];

const MODELS = {
  "claude-sonnet-4": { name: "Claude Sonnet 4", provider: "anthropic" },
  "claude-opus-4": { name: "Claude Opus 4", provider: "anthropic" },
  "gpt-4": { name: "GPT-4", provider: "openai" },
  "gpt-4-turbo": { name: "GPT-4 Turbo", provider: "openai" },
};

const STORAGE_KEYS = {
  selectedModel: "skill-evaluator:selected-model",
  judgeModel: "skill-evaluator:judge-model",
  numTests: "skill-evaluator:num-tests",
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

async function callModel(modelId, apiKey, systemPrompt, userMessage) {
  const model = MODELS[modelId];
  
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

async function callModelJSON(modelId, apiKey, systemPrompt, userMessage) {
  const text = await callModel(modelId, apiKey, systemPrompt, userMessage);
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
  const [selectedModel, setSelectedModel] = useState(() => loadStoredValue(STORAGE_KEYS.selectedModel, "claude-sonnet-4"));
  const [judgeModel, setJudgeModel] = useState(() => loadStoredValue(STORAGE_KEYS.judgeModel, "claude-opus-4"));
  const [numTests, setNumTests] = useState(() => loadStoredNumber(STORAGE_KEYS.numTests, 5));
  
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
  const [finetune, setFinetune] = useState(null);
  const [improvedSkill, setImprovedSkill] = useState("");
  const [metrics, setMetrics] = useState(null);

  const canEvaluate = skillMd.trim().length > 80 && workerDesc.trim().length > 20 && apiKey.trim().length > 10;
  const readinessIssues = [
    skillMd.trim().length > 80 ? null : `SKILL.md needs ${Math.max(0, 81 - skillMd.trim().length)} more characters.`,
    workerDesc.trim().length > 20 ? null : `Worker description needs ${Math.max(0, 21 - workerDesc.trim().length)} more characters.`,
    apiKey.trim().length > 10 ? null : "Add an API key for the selected model.",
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
    window.localStorage.setItem(STORAGE_KEYS.skillMd, skillMd);
  }, [skillMd]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.workerDesc, workerDesc);
  }, [workerDesc]);

  async function runEvaluation() {
    setLoading(true);
    setProgress(5);
    setError("");

    try {
      setLoadingMsg("Generating test prompts…");
      const prompts = await callModelJSON(
        judgeModel, apiKey,
        `Generate ${numTests} test prompts for a digital worker. Return JSON: {"prompts": [...]}`,
        `SKILL.md:\n${skillMd}\n\nWorker: ${workerDesc}`
      );

      const rawPrompts = prompts?.prompts || Array(numTests).fill("Test prompt");
      const cases = rawPrompts.map((p, i) => ({ id: i, prompt: p, withSkill: null, withoutSkill: null, scoreWith: null, scoreWithout: null, delta: null }));
      setTestCases(cases);
      setStep(1);
      setProgress(15);

      const updated = [...cases];
      for (let i = 0; i < rawPrompts.length; i++) {
        setLoadingMsg(`Evaluating ${i + 1}/${rawPrompts.length}…`);

        const [withSkillResp, withoutSkillResp] = await Promise.all([
          callModel(selectedModel, apiKey, `SKILL.md:\n${skillMd}`, rawPrompts[i]),
          callModel(selectedModel, apiKey, `You are a helpful assistant.`, rawPrompts[i]),
        ]);

        const judgeResult = await callModelJSON(
          judgeModel, apiKey,
          `Score responses 0.0-1.0. Return JSON: {"score_with_skill": 0.0, "score_without_skill": 0.0}`,
          `Prompt: ${rawPrompts[i]}\nWith: ${withSkillResp}\nWithout: ${withoutSkillResp}`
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
        setProgress(15 + ((i + 1) / rawPrompts.length) * 50);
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
        `Avg with: ${avgWith}, without: ${avgWithout}\nSKILL.md:\n${skillMd}`
      );

      setDiagnosis(diagResult);
      setProgress(85);
      setLoadingMsg("Generating fine-tuning plan…");

      const ftData = await callModelJSON(
        judgeModel, apiKey,
        `Generate fine-tuning plan. Return JSON: {"strategy": "sft"|"dpo", "training_examples": [{"prompt": "...", "chosen": "...", "rejected": "..."}]}`,
        `Gaps: ${diagResult?.gaps?.join(", ")}\nSKILL.md:\n${skillMd}`
      );
      setFinetune(ftData);

      const improved = await callModel(
        judgeModel, apiKey,
        `Improve the SKILL.md to fix gaps.`,
        `Original:\n${skillMd}\n\nGaps: ${diagResult?.gaps?.join(", ")}`
      );
      setImprovedSkill(improved);
      
      setProgress(100);
      setLoadingMsg("");
      setLoading(false);
      setStep(3);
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
          <span className="header-sub">// with model evaluation</span>
          <span className="model-badge">
            <span style={{ color: "var(--accent)" }}>●</span>
            {MODELS[selectedModel].name}
          </span>
        </div>

        <div className="layout">
          <div className="sidebar">
            <div className="panel">
              <div className="panel-label">model config</div>
              
              <div className="input-group">
                <label className="input-label">API Key</label>
                <input type="password" placeholder="sk-ant-..." value={apiKey} onChange={e => setApiKey(e.target.value)} />
              </div>

              <div className="input-group">
                <label className="input-label">Evaluation Model</label>
                <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
                  {Object.entries(MODELS).map(([id, model]) => (
                    <option key={id} value={id}>{model.name}</option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Judge Model</label>
                <select value={judgeModel} onChange={e => setJudgeModel(e.target.value)}>
                  {Object.entries(MODELS).map(([id, model]) => (
                    <option key={id} value={id}>{model.name}</option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Number of Tests</label>
                <input type="text" value={numTests} onChange={e => setNumTests(Math.max(1, Math.min(20, parseInt(e.target.value) || 5)))} />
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
            <div className="steps-bar">
              {STEP_LABELS.map((label, i) => (
                <div key={i} className={`step-tab ${step === i ? "active" : step > i ? "done" : ""}`} onClick={() => step > i && setStep(i)}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </div>
              ))}
            </div>

            <div className="content">
              {error && <div className="alert alert-warning">⚠ {error}</div>}

              {step === 0 && (
                <div className="empty-state">
                  <div className="empty-glyph">◈</div>
                  <div>Configure model and add SKILL.md to begin</div>
                  {!apiKey && (
                    <div className="alert alert-info" style={{ marginTop: 20, maxWidth: 500 }}>
                      💡 Add your Anthropic API key to get started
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

              {step === 3 && (
                <>
                  {diagnosis?.gaps?.length > 0 && (
                    <div className="diagnosis-block">
                      <div className="diag-title">Identified Gaps</div>
                      <ul className="diag-list">
                        {diagnosis.gaps.map((g, i) => <li key={i}>{g}</li>)}
                      </ul>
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
