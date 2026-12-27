// UploadZone lets the visitor drag and drop or pick a CSV file.
// On success it calls onUploaded with the server URL and session id so the chat can use them.

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import './UploadZone.css';

const SERVER_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3001'
  : 'https://ai-data-analyst-mcp.railway.app';

// A session id keeps this visitor's data separate from others on the server.
const SESSION_ID = crypto.randomUUID();

interface UploadResult {
  serverUrl: string;
  sessionId: string;
  filename: string;
  rows: number;
  headers: string[];
}

interface Props {
  onUploaded: (result: UploadResult) => void;
}

type UploadStatus = 'idle' | 'reading' | 'uploading' | 'success' | 'error';

export default function UploadZone({ onUploaded }: Props) {
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [message, setMessage] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File): Promise<void> {
    if (!file.name.endsWith('.csv')) {
      setStatus('error');
      setMessage('Please choose a .csv file.');
      return;
    }
    setStatus('reading');
    setMessage('Reading file…');
    const content = await file.text();

    setStatus('uploading');
    setMessage('Uploading…');
    try {
      const response = await fetch(`${SERVER_URL}/api/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Session-Id': SESSION_ID,
        },
        body: JSON.stringify({ filename: file.name, content }),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: response.statusText })) as { error: string };
        setStatus('error');
        setMessage(err.error ?? 'Upload failed.');
        return;
      }
      const result = await response.json() as { rows: number; headers: string[] };
      setStatus('success');
      setMessage(`${file.name} — ${result.rows} rows, ${result.headers.length} columns.`);
      onUploaded({
        serverUrl: SERVER_URL,
        sessionId: SESSION_ID,
        filename: file.name,
        rows: result.rows,
        headers: result.headers,
      });
    } catch {
      setStatus('error');
      setMessage('Could not reach the server. Is it running?');
    }
  }

  function onDragOver(e: DragEvent<HTMLDivElement>): void {
    e.preventDefault();
    setIsDragOver(true);
  }

  function onDragLeave(): void {
    setIsDragOver(false);
  }

  function onDrop(e: DragEvent<HTMLDivElement>): void {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) void uploadFile(file);
  }

  function onFileChange(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];
    if (file) void uploadFile(file);
  }

  const zoneClass = [
    'upload-zone',
    isDragOver ? 'upload-zone--over' : '',
    status === 'success' ? 'upload-zone--success' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="upload-wrapper">
      <div
        className={zoneClass}
        role="button"
        tabIndex={0}
        aria-label="Drop a CSV file here or click to choose one"
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        onClick={() => inputRef.current?.click()}
      >
        {status === 'success'
          ? <span>✓ File loaded</span>
          : <span>Drop a CSV here or <span className="upload-link">choose a file</span></span>
        }
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="upload-input"
          aria-label="Choose a CSV file"
          onChange={onFileChange}
        />
      </div>
      {message && (
        <p className={`upload-status upload-status--${status}`} role="status" aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}

export type { UploadResult };
