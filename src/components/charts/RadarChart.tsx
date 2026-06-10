interface RadarChartProps {
  axes: string[];
  region: number[];
  benchmark: number[];
  size?: number;
}

export function RadarChart({ axes, region, benchmark, size = 280 }: RadarChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.38;
  const levels = 5;
  const angleStep = (2 * Math.PI) / axes.length;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const toPolygon = (values: number[]) =>
    values.map((v, i) => {
      const p = getPoint(i, v);
      return `${p.x},${p.y}`;
    }).join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {Array.from({ length: levels }, (_, l) => {
        const r = ((l + 1) / levels) * maxR;
        const points = axes.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2;
          return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
        }).join(' ');
        return (
          <polygon
            key={l}
            points={points}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
          />
        );
      })}
      {axes.map((_, i) => {
        const p = getPoint(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />;
      })}
      <polygon
        points={toPolygon(benchmark)}
        fill="rgba(45,125,210,0.08)"
        stroke="#2D7DD2"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />
      <polygon
        points={toPolygon(region)}
        fill="rgba(0,212,180,0.15)"
        stroke="#00D4B4"
        strokeWidth={2}
      />
      {axes.map((label, i) => {
        const p = getPoint(i, 115);
        return (
          <text
            key={label}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--text-secondary)"
            fontSize={10}
            fontFamily="Inter, sans-serif"
          >
            {label}
          </text>
        );
      })}
      <circle cx={cx + maxR + 30} cy={cy - maxR + 10} r={4} fill="#00D4B4" />
      <text x={cx + maxR + 38} y={cy - maxR + 14} fill="var(--text-secondary)" fontSize={10} fontFamily="Inter">Região atual</text>
      <circle cx={cx + maxR + 30} cy={cy - maxR + 28} r={4} fill="none" stroke="#2D7DD2" strokeWidth={1.5} strokeDasharray="3 2" />
      <text x={cx + maxR + 38} y={cy - maxR + 32} fill="var(--text-secondary)" fontSize={10} fontFamily="Inter">Benchmark ZEE</text>
    </svg>
  );
}
