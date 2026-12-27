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
| `ai-data-analyst` (this one) | Frontend — React + Vite + TypeScript. |
| [ai-data-analyst-mcp](https://github.com/MrHope123/ai-data-analyst-mcp-) | MCP server — Node.js. Deploys to Railway. |

## Run locally

You need Node.js 22 or later. Start the MCP server first:

```bash
git clone https://github.com/MrHope123/ai-data-analyst-mcp-.git
cd ai-data-analyst-mcp-
npm install
npm start
```

Then in a second terminal, from this repo:

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Stack

- [AI Connect](https://github.com/tensorpass/aiconnect) — runs the chat on the visitor's own AI account
- [ai-data-analyst-mcp](https://github.com/MrHope123/ai-data-analyst-mcp-) — MCP server with data analysis tools
- React 19, Vite, TypeScript
- Chart.js — chart rendering (added in a later PR)
