# AI Data Analyst

Upload a CSV, connect your own AI account, and ask questions in plain English. The model searches, filters and aggregates your data through MCP tools — and renders charts from the results.

Built with [AI Connect](https://github.com/tensorpass/aiconnect) by TensorPass. The visitor's AI (ChatGPT, Claude, Gemini) does the reasoning. The site provides the tools. You pay nothing per answer.

## How it works

```
Visitor uploads CSV
        │
        ▼
  MCP server stores it (per session, in memory)
        │
        ▼
  Visitor asks a question in plain English
        │
        ▼
  AI Connect sends it to the visitor's own AI account
        │
        ▼
  Model calls MCP tools: get_columns → query_data → group_by
        │
        ▼
  Page renders the answer + chart
```

## MCP tools

| Tool | What it does |
|---|---|
| `get_columns` | Lists column names, inferred types and a 5-row sample |
| `query_data` | Filters rows by column value, returns up to 500 rows |
| `summarize_column` | count, sum, mean, min, max for a numeric column |
| `group_by` | Groups by a column, counts or aggregates a numeric column |

## Run locally

You need Node.js 22 or later.

```bash
git clone https://github.com/mrhope123/ai-data-analyst.git
cd ai-data-analyst
```

**Start the MCP server:**

```bash
cd server
npm install
npm start
```

The server runs on http://localhost:3001.

**Serve the frontend:**

Open a second terminal from the project root:

```bash
cd frontend
npx serve .
```

Or open `frontend/index.html` directly in your browser — it works without a build step.

1. Open http://localhost:3000 (or the address `serve` prints).
2. Drop `sample.csv` from the project root onto the upload zone.
3. Add [AI Wallet](https://chromewebstore.google.com/detail/ai-wallet/...) to your browser and connect a ChatGPT, Claude or Gemini account. Without the extension, choose **Sign in with OpenRouter**.
4. Ask: *"What is the average salary by department?"* or *"Show me headcount per location as a chart."*

## Deploy

**Server → Railway (free tier):**

1. Push the repo to GitHub.
2. Create a new project on [railway.app](https://railway.app), point it at the `server` folder.
3. Railway detects Node.js, runs `npm start`, and gives you a URL.
4. Copy that URL into `frontend/app.js` where it says `your-server.railway.app`.

**Frontend → GitHub Pages:**

1. In your repo settings, enable Pages from the `frontend` folder (or `docs/` if you rename it).
2. Your app is live at `https://mrhope123.github.io/ai-data-analyst`.

## Stack

- [AI Connect](https://github.com/tensorpass/aiconnect) — SDK that runs the chat on the visitor's own AI account
- [Model Context Protocol](https://modelcontextprotocol.io) — how the AI calls the data tools
- [@modelcontextprotocol/sdk](https://github.com/modelcontextprotocol/typescript-sdk) — MCP server in Node.js
- [Chart.js](https://www.chartjs.org) — chart rendering
- Plain HTML, CSS and JavaScript — no build step on the frontend

## Sample questions to try

- *"What columns does this dataset have?"*
- *"What is the average salary?"*
- *"Show me total sales by region as a bar chart."*
- *"Which department has the most employees?"*
- *"Find all rows where status is active."*
