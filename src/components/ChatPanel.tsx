// ChatPanel renders the AI chat inline in the page once a CSV has been uploaded.
// It passes the MCP server URL and session id as headers so the model can call the data tools.
// The visitor must have a CSV uploaded before the chat is active.

import { AiChatInline } from '@tensorpass/aiconnect-react';
import type { UploadResult } from './UploadZone.tsx';
import './ChatPanel.css';

const SYSTEM =
  'You are an AI data analyst. The visitor has uploaded a CSV file. ' +
  'Use the available tools to answer their questions: ' +
  'get_columns to understand the data, ' +
  'query_data to look up specific rows, ' +
  'summarize_column for statistics like average, total, min and max, ' +
  'and group_by for breakdowns by category. ' +
  'Always call get_columns first if you are unsure of the structure. ' +
  'After calling group_by or summarize_column, include the numbers in your answer. ' +
  'If the result suits a chart, end your message with a JSON block in this exact format: ' +
  'CHART_DATA:{"type":"bar","labels":[...],"values":[...],"label":"..."}. ' +
  'Use type bar for comparisons and pie for proportions. ' +
  'Answer in the visitor\'s language.';

interface Props {
  upload: UploadResult;
}

export default function ChatPanel({ upload }: Props) {
  // The MCP server needs the session id to find this visitor's uploaded CSV.
  const mcpHeaders = { 'X-Session-Id': upload.sessionId };

  return (
    <div className="chat-panel">
      <AiChatInline
        mcp={`${upload.serverUrl}/api/mcp`}
        mcpHeaders={mcpHeaders}
        system={SYSTEM}
        placeholder="Ask a question about your data…"
      />
    </div>
  );
}
