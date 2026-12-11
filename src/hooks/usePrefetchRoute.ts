/**
 * Route prefetch on hover hook.
 * Dynamically imports route chunks when user hovers over links.
 */

import { useRef, useCallback, useEffect } from 'react';

type RouteImport = () => Promise<unknown>;

interface UsePrefetchRouteResult {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function usePrefetchRoute(
  routeImport: RouteImport,
  debounceMs: number = 200
): UsePrefetchRouteResult {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefetchedRef = useRef(false);

  const prefetch = useCallback(() => {
    if (prefetchedRef.current) return;

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      try {
        routeImport()
          .then(() => {
            prefetchedRef.current = true;
          })
          .catch((error) => {
            // Prefetch is best-effort; surface it in dev without breaking hover.
            console.warn('[usePrefetchRoute] Prefetch failed:', error);
          });
      } catch (error) {
        console.warn('[usePrefetchRoute] Prefetch threw synchronously:', error);
      }
    }, debounceMs);
  }, [routeImport, debounceMs]);

  const cancelPrefetch = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // A hover can be in flight when the link unmounts; do not let the deferred
  // import (and its state-free callback) run after teardown.
  useEffect(() => cancelPrefetch, [cancelPrefetch]);

  const onMouseEnter = useCallback(() => {
    prefetch();
  }, [prefetch]);

  const onMouseLeave = useCallback(() => {
    cancelPrefetch();
  }, [cancelPrefetch]);

  return { onMouseEnter, onMouseLeave };
}

export default usePrefetchRoute;
