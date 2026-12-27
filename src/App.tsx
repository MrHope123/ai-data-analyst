// Root component. Wraps the app with AiConnectProvider so all components share the connection state.
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import { client } from './aiConnect.ts';
import ConnectButton from './components/ConnectButton.tsx';
import './App.css';

export default function App() {
  return (
    <AiConnectProvider client={client}>
      <div className="app-layout">
        <header className="app-header">
          <h1>AI Data Analyst</h1>
          <p className="app-subtitle">Upload a CSV, ask questions in plain English, get answers and charts.</p>
        </header>
        <main className="app-main">
          <section className="app-section">
            <h2 className="section-label">1. Connect your AI</h2>
            <ConnectButton />
          </section>
        </main>
      </div>
    </AiConnectProvider>
  );
}
