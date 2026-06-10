import { useEffect, useState } from 'react';

export function SatelliteCounter({ target = 47 }: { target?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.ceil(target / 30);
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <span style={{ color: 'var(--cyan-accent)', fontWeight: 500 }}>
      {count} satélites ativos
    </span>
  );
}
