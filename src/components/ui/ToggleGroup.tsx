interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

interface ToggleGroupProps<T extends string> {
  options: ToggleOption<T>[];
  value: T;
  onChange: (v: T) => void;
  size?: 'sm' | 'md';
}

export function ToggleGroup<T extends string>({ options, value, onChange, size = 'md' }: ToggleGroupProps<T>) {
  return (
    <div
      style={{
        display: 'inline-flex',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 8,
        padding: 3,
        gap: 2,
      }}
    >
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={{
            padding: size === 'sm' ? '5px 10px' : '7px 14px',
            borderRadius: 6,
            fontSize: size === 'sm' ? 11 : 12,
            fontWeight: value === opt.value ? 500 : 400,
            color: value === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: value === opt.value ? 'var(--bg-card)' : 'transparent',
            border: value === opt.value ? '1px solid var(--border-accent)' : '1px solid transparent',
            transition: 'all 0.2s',
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
