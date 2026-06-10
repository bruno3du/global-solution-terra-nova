import { useCountUp } from '../../hooks/useCountUp';
import { formatNumber } from '../../utils/formatters';

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  format?: boolean;
}

export function CountUpNumber({ value, prefix = '', suffix = '', className = 'kpi-number', format = true }: CountUpNumberProps) {
  const animated = useCountUp(value);
  const display = format ? formatNumber(animated) : String(animated);

  return (
    <span className={`${className} count-pulse`} key={value}>
      {prefix}{display}{suffix}
    </span>
  );
}
