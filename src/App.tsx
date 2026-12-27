// Root component. Wraps the app with AiConnectProvider so all components share the connection state.
import { useState } from 'react';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import { client } from './aiConnect.ts';
import ConnectButton from './components/ConnectButton.tsx';
import UploadZone from './components/UploadZone.tsx';
import ChatPanel from './components/ChatPanel.tsx';
import type { UploadResult } from './components/UploadZone.tsx';
import './App.css';

export default function App() {
  const [upload, setUpload] = useState<UploadResult | null>(null);

  return (
    <AiConnectProvider client={client}>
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
        </main>
      </div>
    </AiConnectProvider>
  );
}
