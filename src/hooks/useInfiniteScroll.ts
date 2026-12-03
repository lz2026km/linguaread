import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  rootMargin?: string;
  enabled?: boolean;
  onLoadMore: () => Promise<boolean>;
}

interface UseInfiniteScrollReturn {
  containerRef: React.RefObject<HTMLDivElement>;
  sentinelRef: React.RefObject<HTMLDivElement>;
  isLoading: boolean;
  hasMore: boolean;
  error: string | null;
  reset: () => void;
}

const useInfiniteScroll = (options: UseInfiniteScrollOptions): UseInfiniteScrollReturn => {
  const {
    threshold = 0,
    rootMargin = '100px',
    enabled = true,
    onLoadMore,
  } = options;

  const containerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore || !enabled) return;

    loadingRef.current = true;
    setIsLoading(true);
    setError(null);

    try {
      const moreAvailable = await onLoadMore();
      setHasMore(moreAvailable);
    } catch (err) {
      console.warn('[useInfiniteScroll] Load failed:', err);
      setError('加载失败');
    } finally {
      setIsLoading(false);
      loadingRef.current = false;
    }
  }, [hasMore, enabled, onLoadMore]);

  useEffect(() => {
    if (!enabled || !sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          loadMore();
        }
      },
      {
        threshold,
        rootMargin,
        root: containerRef.current,
      }
    );

    observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  }, [loadMore, threshold, rootMargin, enabled]);

  const reset = useCallback(() => {
    setHasMore(true);
    setError(null);
    setIsLoading(false);
    loadingRef.current = false;
  }, []);

  return {
    containerRef,
    sentinelRef,
    isLoading,
    hasMore,
    error,
    reset,
  };
};

export default useInfiniteScroll;
