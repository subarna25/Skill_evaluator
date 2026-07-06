# 🚀 Skill Evaluator - Quick Start

## Run Locally (3 Steps)

### Step 1: Install Dependencies
```bash
cd ~/Desktop/skill_evaluator
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Open: http://localhost:5173

---

## Deploy to Web (Free)

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Login (creates free account)
vercel login

# Deploy
vercel --prod
```

You'll get a URL like: `https://skill-evaluator-xyz.vercel.app`

### Option 2: Netlify
```bash
# Build the project
npm run build

# Go to https://app.netlify.com/drop
# Drag the 'dist' folder onto the page
```

---

## How to Use

1. **Get API Key**: Visit https://console.anthropic.com and create an API key
2. **Paste API Key**: In the app sidebar
3. **Add SKILL.md**: Paste your skill definition
4. **Describe Worker**: Explain what your digital worker does
5. **Run Evaluation**: Click "▶ Run Evaluation"
6. **Review Results**: See metrics, test results, and improvements

---

## Project Structure

```
skill_evaluator/
├── src/
│   ├── App.jsx       # Main application
│   └── main.jsx      # React entry point
├── index.html        # HTML template
├── package.json      # Dependencies
├── vite.config.js    # Build config
└── README.md         # This file
```

---

## Troubleshooting

**"npm: command not found"**
- Install Node.js from https://nodejs.org

**Port already in use**
- The app will automatically use a different port
- Or stop other dev servers

**API Error**
- Check your API key is correct
- Ensure you have credits at console.anthropic.com

---

## Next Steps

- ✅ Run locally with `npm run dev`
- ✅ Test with your SKILL.md
- ✅ Deploy to Vercel for free hosting
- ✅ Share your URL with your team!