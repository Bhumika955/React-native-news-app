// src/hooks/useInfiniteScroll.ts
import { useEffect, useRef, useCallback } from 'react';

export function useInfiniteScroll({
  hasMore, isLoading, onLoadMore,
}: { hasMore: boolean; isLoading: boolean; onLoadMore: () => void }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const cb = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && hasMore && !isLoading) onLoadMore(); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, isLoading, onLoadMore]);

  useEffect(() => { return cb(); }, [cb]);
  return ref;
}