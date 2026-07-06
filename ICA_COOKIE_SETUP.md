# ICA Agent Auth Setup

This project uses a small local backend to call the ICA agent securely with either an Agent Studio API key or your logged-in IBM session cookie.

## Files involved

- [`server.js`](server.js) stores the API key or session cookie on the server side and calls the ICA endpoint
- [`vite.config.js`](vite.config.js) proxies frontend requests to the local backend
- [`src/App.jsx`](src/App.jsx) continues calling [`/api/ica-agent`](vite.config.js:9)
- [`.env.example`](.env.example) shows the required local environment variable

## Why this change was needed

The ICA endpoint requires valid authentication. In practice, the endpoint can accept either:

- an API key in the `Authorization: Bearer ...` header
- the `ica_core_auth_proxy` session cookie from a signed-in IBM browser session

The local backend fixes that by reading your credentials from a local `.env` file and attaching them directly in the server request.

## Setup

### 1. Create your local env file

From [`Skill_evaluator/`](.) create a file named [`.env`](.env.example) using [`.env.example`](.env.example):

```bash
cp .env.example .env
```

### 2. Add your ICA credentials

Open [`.env`](.env.example) and set:

```text
ICA_AGENT_API_KEY=<paste your Agent Studio API key here>
ICA_PROXY_PORT=8787
ICA_AGENT_URL=https://servicesessentials.ibm.com/agenticapps/a2a/<workspace-or-app-id>/agents/<agent-id>
ICA_AGENT_COOKIE=
```

Use one of these auth approaches:

- Preferred for headless use: set `ICA_AGENT_API_KEY`
- Fallback when the IBM UI works but API key calls return `403`: set `ICA_AGENT_COOKIE`

## How to get the API key

1. Open Agent Studio
2. Go to `Settings`
3. Generate or copy your API key
4. Paste it into [`.env`](.env.example)

## How to get the session cookie fallback

Use this only if your IBM browser session can invoke the agent but bearer API key requests still return `Insufficient permissions for this operation`.

1. Sign in to the IBM ICA / Agent Studio UI in your browser
2. Open browser developer tools
3. Find the cookie named `ica_core_auth_proxy` for the `servicesessentials.ibm.com` domain
4. Copy only the cookie value
5. Paste that value into `ICA_AGENT_COOKIE` in [`.env`](.env.example)
6. Restart [`server.js`](server.js)

If `ICA_AGENT_COOKIE` is set, the proxy will use the session-cookie auth path instead of the bearer API key path.

## How to get the correct ICA agent URL

The proxy must point at the exact deployed A2A agent endpoint that your API key is allowed to call.

In watsonx Orchestrate / Agent Studio:

1. Open the agent you want to call
2. Find its configuration or deployment details
3. Copy the agent `API url`
4. Paste that full value into `ICA_AGENT_URL` in [`.env`](.env.example)

IBM documents that the agent details page exposes an `API url`, which is the endpoint used to communicate with the agent.

## How to run locally

From [`Skill_evaluator/`](.):

```bash
npm install
npm run dev:server
npm run dev
```

### Expected local services

- frontend: `http://localhost:5173`
- backend proxy: `http://localhost:8787`

## How requests flow now

1. The UI sends a request to [`/api/ica-agent`](vite.config.js:9)
2. Vite proxies that request to [`server.js`](server.js)
3. [`server.js`](server.js) reads `ICA_AGENT_API_KEY` and `ICA_AGENT_COOKIE` from [`.env`](.env.example)
4. [`server.js`](server.js) reads `ICA_AGENT_URL` from [`.env`](.env.example)
5. [`server.js`](server.js) calls the ICA agent with one of:
   - header `Authorization: Bearer <your API key>`
   - header `Cookie: ica_core_auth_proxy=<your cookie value>`

## Troubleshooting

### If you still get `401`
- the API key may be invalid or expired
- generate a fresh key in Agent Studio
- restart [`server.js`](server.js) after updating [`.env`](.env.example)

### If you get `Insufficient permissions for this operation`
- confirm `ICA_AGENT_URL` points to the exact agent you can access
- confirm the API key and agent belong to the same workspace or tenant
- if you changed the URL in [`.env`](.env.example), restart [`server.js`](server.js)
- if the IBM UI works but the API key still returns `403`, try `ICA_AGENT_COOKIE`

### If the backend says ICA credentials are missing
- confirm [`.env`](.env.example) exists next to [`package.json`](package.json)
- confirm either `ICA_AGENT_API_KEY` or `ICA_AGENT_COOKIE` is set

### If the frontend cannot connect
- confirm [`npm run dev:server`](package.json:7) is running
- confirm [`npm run dev`](package.json:6) is running
- open [`http://localhost:8787/api/health`](server.js:14) and verify it returns JSON

## Security note

- do not commit [`.env`](.env.example) with a real API key
- treat the ICA API key and session cookie like secrets
