interface GaugeChartProps {
  value: number;
  size?: number;
  label?: string;
}

export function GaugeChart({ value, size = 180, label = 'Viabilidade' }: GaugeChartProps) {
  const cx = size / 2;
  const cy = size * 0.55;
  const r = size * 0.38;
  const startAngle = Math.PI;
  const endAngle = 0;
  const valueAngle = startAngle - (value / 100) * Math.PI;

  const polarToCartesian = (angle: number) => ({
    x: cx + r * Math.cos(angle),
    y: cy - r * Math.sin(angle),
  });

  const start = polarToCartesian(startAngle);
  const end = polarToCartesian(endAngle);
  const valuePt = polarToCartesian(valueAngle);

  const bgArc = `M ${start.x} ${start.y} A ${r} ${r} 0 0 1 ${end.x} ${end.y}`;
  const valueArc = `M ${start.x} ${start.y} A ${r} ${r} 0 ${value > 50 ? 1 : 0} 1 ${valuePt.x} ${valuePt.y}`;

  const color = value >= 75 ? '#00D4B4' : value >= 50 ? '#2D7DD2' : value >= 25 ? '#F5A623' : '#E85D3A';

  return (
    <svg width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`}>
      <path d={bgArc} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={10} strokeLinecap="round" />
      <path d={valueArc} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" style={{ transition: 'all 0.6s ease' }} />
      <text x={cx} y={cy - 10} textAnchor="middle" fill={color} fontSize={28} fontFamily="Orbitron, sans-serif" fontWeight={600}>
        {value}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="var(--text-secondary)" fontSize={11} fontFamily="Inter, sans-serif">
        {label}
      </text>
    </svg>
  );
}
