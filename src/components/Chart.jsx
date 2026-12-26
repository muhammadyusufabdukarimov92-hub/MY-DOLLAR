export default function Chart({ history }) {
  const values = history.length ? history : [0];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((value, index) => {
    const x = values.length === 1
      ? 50
      : (index / (values.length - 1)) * 300;

    const y = 100 - ((value - min) / range) * 75;

    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="panel chart-panel">
      <h2>📈 Kurs dinamikasi</h2>
      <p>Ilova ishlagan vaqtdagi kuzatuvlar</p>

      <svg viewBox="0 0 300 110" className="chart">
        <defs>
          <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#24e58a" stopOpacity=".4" />
            <stop offset="100%" stopColor="#24e58a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <polygon
          points={`0,110 ${points} 300,110`}
          fill="url(#chartGlow)"
        />

        <polyline
          points={points}
          fill="none"
          stroke="#24e58a"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
