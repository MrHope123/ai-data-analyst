// app.js — wires the CSV upload to the server and watches the chat for chart data.

// Point this at your deployed server. During local development both run on localhost.
const SERVER_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3001'
  : 'https://your-server.railway.app'; // replace with your Railway/Render URL after deploy

// A session id keeps this visitor's data separate from others on the server.
const SESSION_ID = crypto.randomUUID();

// ── CSV upload ────────────────────────────────────────────────────────────────

const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadStatus = document.getElementById('upload-status');
const chatElement = document.getElementById('ai-chat');

function setStatus(message, type = '') {
  uploadStatus.textContent = message;
  uploadStatus.className = type;
}

async function uploadCsv(file) {
  if (!file.name.endsWith('.csv')) {
    setStatus('Please choose a .csv file.', 'error');
    return;
  }
  setStatus('Reading file…');
  const content = await file.text();
  setStatus('Uploading to analyst…');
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
      const err = await response.json().catch(() => ({ error: response.statusText }));
      setStatus(err.error ?? 'Upload failed.', 'error');
      return;
    }
    const result = await response.json();
    setStatus(`✓ ${file.name} loaded — ${result.rows} rows, ${result.headers.length} columns.`, 'success');
    dropZone.classList.add('success');

    // Point the chat's MCP at the server and pass the session id.
    chatElement.setAttribute('mcp', `${SERVER_URL}/api/mcp`);
    chatElement.setAttribute('data-mcp-headers', JSON.stringify({ 'X-Session-Id': SESSION_ID }));
  } catch {
    setStatus('Could not reach the server. Is it running?', 'error');
  }
}

// Drag and drop
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('over');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('over'));
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('over');
  const file = e.dataTransfer?.files[0];
  if (file) uploadCsv(file);
});
dropZone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') fileInput.click();
});
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (file) uploadCsv(file);
});

// ── Chart rendering ───────────────────────────────────────────────────────────
// The AI is instructed to end a message with CHART_DATA:{...} when the result suits a chart.
// We watch the chat's answer text for that marker and render it with Chart.js.

const chartSection = document.getElementById('chart-section');
const chartCanvas = document.getElementById('chart-canvas');
let chartInstance = null;

// aiconnect-chat fires a custom 'answer' event (or we observe text changes via MutationObserver).
// We use MutationObserver on the chat element's shadow content as a fallback.
function extractChartData(text) {
  const match = text.match(/CHART_DATA:(\{[\s\S]*\})/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch {
    return null;
  }
}

function renderChart(data) {
  if (!data || !data.labels || !data.values) return;
  chartSection.hidden = false;
  if (chartInstance) {
    chartInstance.destroy();
  }
  const colors = data.labels.map((_, i) => `hsl(${(i * 47) % 360} 70% 55%)`);
  chartInstance = new Chart(chartCanvas, {
    type: data.type === 'pie' ? 'pie' : 'bar',
    data: {
      labels: data.labels,
      datasets: [{
        label: data.label ?? '',
        data: data.values,
        backgroundColor: colors,
        borderColor: data.type === 'pie' ? '#fff' : colors,
        borderWidth: data.type === 'pie' ? 2 : 0,
        borderRadius: data.type !== 'pie' ? 6 : 0,
      }],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: data.type === 'pie' },
        tooltip: { mode: 'index' },
      },
      scales: data.type === 'pie' ? {} : {
        y: { beginAtZero: true },
      },
    },
  });
}

// Watch the chat element's subtree for text that contains CHART_DATA.
const observer = new MutationObserver(() => {
  const text = chatElement.shadowRoot
    ? chatElement.shadowRoot.textContent ?? ''
    : chatElement.textContent ?? '';
  const chartData = extractChartData(text);
  if (chartData) renderChart(chartData);
});

// Start observing once the custom element is defined.
customElements.whenDefined('aiconnect-chat').then(() => {
  observer.observe(chatElement, { childList: true, subtree: true, characterData: true });
});
