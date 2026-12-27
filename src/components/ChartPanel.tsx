// ChartPanel listens to the AI's answers and renders a chart when the model includes CHART_DATA.
// The model is instructed to end its message with CHART_DATA:{...} when the result suits a chart.

import { useEffect, useRef, useState } from 'react';
import { Chart, BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import './ChartPanel.css';

// Register only the Chart.js components we use to keep the bundle small.
Chart.register(BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend);

interface ChartData {
  type: 'bar' | 'pie';
  labels: string[];
  values: number[];
  label: string;
}

interface Props {
  // The latest answer text from the AI, watched for CHART_DATA.
  answerText: string;
}

function extractChartData(text: string): ChartData | null {
  const match = text.match(/CHART_DATA:(\{[\s\S]*?\})/);
  if (!match) return null;
  try {
    return JSON.parse(match[1]) as ChartData;
  } catch {
    return null;
  }
}

export default function ChartPanel({ answerText }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const [hasChart, setHasChart] = useState(false);

  useEffect(() => {
    const data = extractChartData(answerText);
    if (!data || !canvasRef.current) return;

    // Destroy the previous chart before drawing a new one.
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const colors = data.labels.map((_, i) => `hsl(${(i * 47) % 360} 70% 55%)`);

    chartRef.current = new Chart(canvasRef.current, {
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

    setHasChart(true);

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [answerText]);

  if (!hasChart) return null;

  return (
    <section className="chart-panel">
      <h2 className="section-label">Chart</h2>
      <div className="chart-wrapper">
        <canvas ref={canvasRef} role="img" aria-label="Data chart" />
      </div>
    </section>
  );
}
