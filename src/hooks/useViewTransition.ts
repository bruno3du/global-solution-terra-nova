import { useEffect, useState } from 'react';

export function useViewTransition(viewKey: string, delay = 300) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayKey, setDisplayKey] = useState(viewKey);

  useEffect(() => {
    if (viewKey === displayKey) return;

    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setDisplayKey(viewKey);
      setIsTransitioning(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [viewKey, displayKey, delay]);

  return { isTransitioning, displayKey };
}
