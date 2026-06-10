interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
}

export function ProgressBar({ value, max = 100, color = 'var(--cyan-accent)', height = 4 }: ProgressBarProps) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div
      style={{
        width: '100%',
        height,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: height,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: color,
          borderRadius: height,
          transition: 'width 0.5s ease',
        }}
      />
    </div>
  );
}
