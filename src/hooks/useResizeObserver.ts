import { useState, useEffect, useRef, useCallback, RefCallback } from 'react';

interface Size {
  width: number;
  height: number;
  top: number;
  left: number;
}

interface UseResizeObserverOptions {
  debounceMs?: number;
  box?: 'border-box' | 'content-box';
}

export function useResizeObserver<T extends Element = HTMLDivElement>(
  options: UseResizeObserverOptions = {}
): [RefCallback<T | null>, Size] {
  const { debounceMs = 0, box = 'border-box' } = options;

  const [size, setSize] = useState<Size>({ width: 0, height: 0, top: 0, left: 0 });
  const elementRef = useRef<T | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ref = useCallback((node: T | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    elementRef.current = node;

    if (!node) return;

    observerRef.current = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const updateSize = () => {
        const { width, height, top, left } = entry.contentRect;
        setSize((prev) => {
          if (
            prev.width === width &&
            prev.height === height &&
            prev.top === top &&
            prev.left === left
          ) {
            return prev;
          }
          return { width, height, top, left };
        });
      };

      if (debounceMs > 0) {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(updateSize, debounceMs);
      } else {
        updateSize();
      }
    });

    observerRef.current.observe(node, { box });
  }, [debounceMs, box]);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return [ref, size];
}

export default useResizeObserver;
