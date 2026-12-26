import { useEffect, useState } from 'react';

const COMPACT_QUERY = '(max-width: 768px), (hover: none) and (pointer: coarse)';

function readCompactMatch() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(COMPACT_QUERY).matches;
}

/**
 * Returns true on mobile viewports (<= 768px) or touch-primary devices so
 * continuous desktop RAF loops and filter-blur transitions can stay off on mobile
 * without changing desktop behavior.
 */
export function useCompactViewport() {
  const [isCompact, setIsCompact] = useState(readCompactMatch);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mql = window.matchMedia(COMPACT_QUERY);
    const update = (e) => setIsCompact(e.matches);
    setIsCompact(mql.matches);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', update);
      return () => mql.removeEventListener('change', update);
    }
    mql.addListener(update);
    return () => mql.removeListener(update);
  }, []);

  return isCompact;
}
