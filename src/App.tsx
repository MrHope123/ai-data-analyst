// Root component. Wraps the app with AiConnectProvider so all components share the connection state.
// useAiChat tracks the conversation turns so ChartPanel can watch the latest answer for CHART_DATA.
import { useState } from 'react';
import { AiConnectProvider, useAiChat } from '@tensorpass/aiconnect-react';
import { McpToolSource } from '@tensorpass/aiconnect';
import { client } from './aiConnect.ts';
import ConnectButton from './components/ConnectButton.tsx';
import UploadZone from './components/UploadZone.tsx';
import ChatPanel from './components/ChatPanel.tsx';
import ChartPanel from './components/ChartPanel.tsx';
import { SYSTEM } from './components/ChatPanel.tsx';
import type { UploadResult } from './components/UploadZone.tsx';
import './App.css';

// Inner component runs inside AiConnectProvider so it can call useAiChat.
function Inner() {
  const [upload, setUpload] = useState<UploadResult | null>(null);

  // Build the MCP tool source once an upload exists so turns track tool calls.
  const tools = upload
    ? new McpToolSource(`${upload.serverUrl}/api/mcp`, 'Data Analyst', {
      headers: { 'X-Session-Id': upload.sessionId },
    })
    : undefined;

  const { turns } = useAiChat({ system: SYSTEM, tools });

  // The latest completed answer — watch it for CHART_DATA.
  const latestAnswer = turns.at(-1)?.answer ?? '';

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>AI Data Analyst</h1>
        <p className="app-subtitle">Upload a CSV, ask questions in plain English, get answers and charts.</p>
      </header>
      <main className="app-main">
        <section className="app-section">
          <h2 className="section-label">1. Upload your CSV</h2>
          <UploadZone onUploaded={setUpload} />
          {upload && (
            <p className="upload-info">
              {upload.rows} rows · {upload.headers.length} columns: {upload.headers.join(', ')}
            </p>
          )}
        </section>

        <section className="app-section">
          <h2 className="section-label">2. Connect your AI</h2>
          <ConnectButton />
        </section>

        {upload && (
          <section className="app-section">
            <h2 className="section-label">3. Ask a question</h2>
            <ChatPanel upload={upload} />
          </section>
        )}

        <ChartPanel answerText={latestAnswer} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AiConnectProvider client={client}>
      <Inner />
    </AiConnectProvider>
  );
}
