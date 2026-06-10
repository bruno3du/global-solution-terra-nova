import { getScoreColor } from '../../utils/scoreColors';

interface ScoreCircleProps {
  score: number;
  size?: number;
  showLabel?: boolean;
}

export function ScoreCircle({ score, size = 120, showLabel = true }: ScoreCircleProps) {
  const color = getScoreColor(score);
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={6}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      {showLabel && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span className="kpi-number" style={{ fontSize: size * 0.22, color, lineHeight: 1 }}>
            {score}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>/100</span>
        </div>
      )}
    </div>
  );
}
