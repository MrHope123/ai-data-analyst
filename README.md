# ai-data-analyst

Upload a CSV, connect your own AI account, and ask questions in plain English. The model searches, filters and aggregates your data through MCP tools — and renders charts from the results.

Built with [AI Connect](https://github.com/tensorpass/aiconnect) by TensorPass. The visitor's AI (ChatGPT, Claude, Gemini) does the reasoning. The site provides the tools. You pay nothing per answer.

## How it works

```
Visitor uploads CSV
        │
        ▼
  ai-data-analyst-mcp stores it (per session, in memory)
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

## Repos

| Repo | What it is |
|---|---|
| `ai-data-analyst` (this one) | Frontend — plain HTML, CSS, JS. Deploys to GitHub Pages. |
| [ai-data-analyst-mcp](https://github.com/MrHope123/ai-data-analyst-mcp) | MCP server — Node.js. Deploys to Railway. |

## Run locally

You need Node.js 22 or later. Start the MCP server first:

```bash
git clone https://github.com/MrHope123/ai-data-analyst-mcp.git
cd ai-data-analyst-mcp
npm install
npm start
```

Then open the frontend. In a second terminal from this repo:

```bash
cd frontend
npx serve .
```

Open http://localhost:3000 in your browser.

1. Drop `sample.csv` onto the upload zone.
2. Add [AI Wallet](https://tensorpass.app) to your browser and connect a ChatGPT, Claude or Gemini account. Without the extension, choose **Sign in with OpenRouter**.
3. Ask: *"What is the average salary by department?"* or *"Show me headcount per location as a chart."*

## Deploy

**MCP server → Railway:**

See [ai-data-analyst-mcp](https://github.com/MrHope123/ai-data-analyst-mcp) for deploy instructions. Once deployed, copy the Railway URL into `frontend/app.js` where it says `ai-data-analyst-mcp.railway.app`.

**Frontend → GitHub Pages:**

In your repo settings, enable Pages from the `frontend` folder. Your app goes live at `https://mrhope123.github.io/ai-data-analyst`.

## Sample questions to try

- *"What columns does this dataset have?"*
- *"What is the average salary?"*
- *"Show me total salary by department as a bar chart."*
- *"Which location has the most employees?"*
- *"Find all rows where status is active."*

## Stack

- [AI Connect](https://github.com/tensorpass/aiconnect) — runs the chat on the visitor's own AI account
- [ai-data-analyst-mcp](https://github.com/MrHope123/ai-data-analyst-mcp) — MCP server with data analysis tools
- [Chart.js](https://www.chartjs.org) — chart rendering
- Plain HTML, CSS and JavaScript — no build step
