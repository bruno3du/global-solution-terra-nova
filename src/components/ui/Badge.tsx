import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  color?: string;
  variant?: 'default' | 'outline';
}

export function Badge({ children, color = 'var(--blue-primary)', variant = 'default' }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        background: variant === 'default' ? `${color}22` : 'transparent',
        color,
        border: variant === 'outline' ? `1px solid ${color}55` : 'none',
      }}
    >
      {children}
    </span>
  );
}
