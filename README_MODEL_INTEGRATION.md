# Skill Evaluator - Model Integration Guide

## Overview

This enhanced version of the Skill Evaluator includes a **complete model evaluation framework** that allows you to:

1. **Configure different AI models** for evaluation
2. **Compare model performance** with and without skill context
3. **Track comprehensive metrics** (skill lift, consistency, latency, pass rates)
4. **Generate fine-tuning datasets** based on identified gaps
5. **Export evaluation reports** for analysis

---

## Key Features Added

### 1. **Model Configuration System**
- **Multiple Model Support**: Choose from Claude Sonnet 4, Claude Opus 4, GPT-4, and GPT-4 Turbo
- **Separate Judge Model**: Use a more powerful model for evaluation/judging
- **API Key Management**: Secure input for API credentials
- **Configurable Test Count**: Run 1-20 tests per evaluation

### 2. **Enhanced Evaluation Metrics**

The system now tracks:

| Metric | Description |
|--------|-------------|
| **Skill Lift** | Performance improvement with skill context vs. baseline |
| **Pass Rate** | Percentage of tests scoring ≥0.8 |
| **Consistency** | How stable responses are across similar prompts |
| **Average Latency** | Response time for model calls |
| **Score Distribution** | Passing/Partial/Failing test breakdown |

### 3. **Model Evaluation Workflow**

```
┌─────────────────┐
│  Configuration  │  ← Set API key, select models, configure tests
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Generate      │  ← Judge model creates test prompts
│   Test Suite    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Run Tests     │  ← Evaluation model runs with/without skill
│   With & Without│
│   Skill Context │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Judge Model   │  ← Scores responses on 0.0-1.0 scale
│   Evaluates     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Diagnose      │  ← Identifies gaps, missing sections
│   Skill Gaps    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Generate      │  ← Creates training data + improved SKILL.md
│   Fine-tuning   │
│   Plan          │
└─────────────────┘
```

---

## Usage Instructions

### Step 1: Configure Models

```javascript
// In the sidebar, configure:
1. API Key: Your Anthropic API key (sk-ant-...)
2. Evaluation Model: The model to test (e.g., Claude Sonnet 4)
3. Judge Model: The model to score responses (e.g., Claude Opus 4)
4. Number of Tests: How many test cases to generate (5-10 recommended)
```

### Step 2: Add Your SKILL.md

Paste your SKILL.md content that defines how the digital worker should behave.

Example:
```markdown
# Customer Support Agent Skill

## Role
You are a customer support agent for TechCorp...

## Guidelines
- Always be polite and professional
- Use the customer's name when available
- Escalate billing issues to finance team
...
```

### Step 3: Describe the Digital Worker

Provide context about what the worker does:
```
A customer support agent that handles technical inquiries, 
billing questions, and product information for TechCorp's 
SaaS platform.
```

### Step 4: Run Evaluation

Click **"▶ Run Evaluation"** and the system will:

1. Generate realistic test prompts
2. Run each prompt with and without skill context
3. Score responses using the judge model
4. Calculate metrics and identify gaps
5. Generate fine-tuning recommendations

---

## Model Selection Guide

### When to Use Each Model

| Model | Best For | Cost | Speed |
|-------|----------|------|-------|
| **Claude Sonnet 4** | Evaluation target - balanced performance | $$ | Fast |
| **Claude Opus 4** | Judge model - highest accuracy | $$$ | Moderate |
| **GPT-4** | Alternative evaluation target | $$ | Moderate |
| **GPT-4 Turbo** | Faster alternative | $ | Fast |

### Recommended Configurations

**For Production Evaluation:**
```
Evaluation Model: Claude Sonnet 4
Judge Model: Claude Opus 4
Tests: 10
```

**For Quick Testing:**
```
Evaluation Model: Claude Sonnet 4
Judge Model: Claude Sonnet 4
Tests: 5
```

**For Cost-Effective Evaluation:**
```
Evaluation Model: Claude Sonnet 4
Judge Model: Claude Sonnet 4
Tests: 5
```

---

## Understanding the Metrics

### Skill Lift
```
Skill Lift = Avg Score (with skill) - Avg Score (without skill)

✅ Good: > 0.2 (20% improvement)
⚠️  Moderate: 0.1 - 0.2 (10-20% improvement)
❌ Poor: < 0.1 (less than 10% improvement)
```

### Pass Rate
```
Pass Rate = (Tests scoring ≥ 0.8) / Total Tests

✅ Good: > 80%
⚠️  Moderate: 50-80%
❌ Poor: < 50%
```

### Consistency
```
Consistency = 1 - (Average deviation from mean score)

✅ Good: > 0.8 (stable responses)
⚠️  Moderate: 0.6 - 0.8
❌ Poor: < 0.6 (inconsistent)
```

---

## Fine-Tuning Strategies

The system recommends one of three strategies:

### 1. **SFT (Supervised Fine-Tuning)**
- **When**: Skill is partially working but needs reinforcement
- **Approach**: Train on correct examples
- **Output**: JSONL with prompt/completion pairs

### 2. **DPO (Direct Preference Optimization)**
- **When**: Model produces mixed quality responses
- **Approach**: Train on chosen vs. rejected pairs
- **Output**: JSONL with prompt/chosen/rejected triplets

### 3. **GRPO (Group Relative Policy Optimization)**
- **When**: Need to optimize for specific reward function
- **Approach**: Train with custom reward signals
- **Output**: JSONL with prompt/response/reward

---

## API Integration

### Anthropic API

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": apiKey,
    "anthropic-version": "2023-06-01",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4000,
    system: systemPrompt,
    messages: [{ role: "user", content: userMessage }],
  }),
});
```

### OpenAI API (Future Support)

```javascript
const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: "gpt-4",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ],
  }),
});
```

---

## Export Options

### 1. Download Improved SKILL.md
- Click "↓ download" next to improved_skill.md
- Use this as your updated skill definition

### 2. Download Training Data (JSONL)
- Click "↓ download" next to training_data.jsonl
- Use for fine-tuning with Claude or OpenAI

### 3. Download Evaluation Report
- Comprehensive markdown report with all metrics
- Includes test results, gaps, and recommendations

---

## Troubleshooting

### "API Error" Message
- **Check**: API key is correct and has credits
- **Check**: Model ID is valid
- **Try**: Reduce number of tests

### Low Skill Lift
- **Issue**: SKILL.md may be too generic
- **Fix**: Add more specific examples and guidelines
- **Fix**: Include domain-specific terminology

### Inconsistent Scores
- **Issue**: Test prompts may be too varied
- **Fix**: Focus on specific use cases
- **Fix**: Add more structure to SKILL.md

### Slow Evaluation
- **Issue**: Too many tests or slow model
- **Fix**: Reduce test count
- **Fix**: Use faster model (Sonnet instead of Opus)

---

## Best Practices

1. **Start Small**: Run 5 tests first to validate setup
2. **Use Strong Judge**: Claude Opus 4 provides most accurate scoring
3. **Iterate**: Use improved SKILL.md and re-evaluate
4. **Track Progress**: Compare metrics across iterations
5. **Domain-Specific**: Tailor test prompts to your use case

---

## Example Workflow

```bash
# 1. Initial Evaluation
- Model: Claude Sonnet 4
- Tests: 5
- Result: 60% pass rate, 0.15 skill lift

# 2. Review Gaps
- Missing: Specific product knowledge
- Missing: Escalation procedures
- Missing: Tone guidelines

# 3. Update SKILL.md
- Add product details
- Add escalation matrix
- Add tone examples

# 4. Re-evaluate
- Model: Claude Sonnet 4
- Tests: 10
- Result: 85% pass rate, 0.35 skill lift ✅

# 5. Fine-tune (if needed)
- Download training data
- Fine-tune model
- Deploy improved version
```

---

## Technical Architecture

```
┌─────────────────────────────────────────┐
│         React Application               │
│  (skill_evaluator_with_model.jsx)       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│      Model Abstraction Layer            │
│  - callModel(modelId, apiKey, ...)      │
│  - callModelJSON(...)                   │
└──────────────┬──────────────────────────┘
               │
        ┌──────┴──────┐
        │             │
        ▼             ▼
┌──────────────┐ ┌──────────────┐
│  Anthropic   │ │   OpenAI     │
│     API      │ │     API      │
└──────────────┘ └──────────────┘
```

---

## Future Enhancements

- [ ] Multi-model comparison (A/B testing)
- [ ] Custom scoring rubrics
- [ ] Automated regression testing
- [ ] Integration with CI/CD pipelines
- [ ] Real-time monitoring dashboard
- [ ] Cost tracking per evaluation
- [ ] Historical trend analysis

---

## License & Credits

Built on top of the original Skill Evaluator artifact.
Enhanced with model evaluation framework for production use.

**Version**: 2.0.0  
**Last Updated**: 2026-05-19