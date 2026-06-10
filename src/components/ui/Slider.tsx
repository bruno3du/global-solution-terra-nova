interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  formatValue?: (v: number) => string;
  onChange: (v: number) => void;
}

export function Slider({ label, value, min, max, step = 1, unit, formatValue, onChange }: SliderProps) {
  const display = formatValue ? formatValue(value) : `${value}${unit ? ` ${unit}` : ''}`;
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <label style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 400 }}>{label}</label>
        <span style={{ fontSize: 13, color: 'var(--cyan-accent)', fontWeight: 500 }}>{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--blue-primary)' }}
      />
    </div>
  );
}
