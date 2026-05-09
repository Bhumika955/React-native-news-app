// src/hooks/usePageVisibility.ts
import { useEffect } from 'react';

const STALE_MS = 5 * 60 * 1000;

export function usePageVisibility({
  lastFetchedAt, onStale,
}: { lastFetchedAt: number | null; onStale: () => void }) {
  useEffect(() => {
    const fn = () => {
      if (document.visibilityState === 'visible' && lastFetchedAt) {
        if (Date.now() - lastFetchedAt > STALE_MS) onStale();
      }
    };
    document.addEventListener('visibilitychange', fn);
    return () => document.removeEventListener('visibilitychange', fn);
  }, [lastFetchedAt, onStale]);
}