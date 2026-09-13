import { useState, useEffect, useRef, useCallback, RefCallback } from 'react';

interface ElementSize {
  width: number;
  height: number;
}

interface UseElementSizeOptions {
  debounceMs?: number;
}

export function useElementSize<T extends Element = HTMLDivElement>(
  options: UseElementSizeOptions = {}
): [RefCallback<T | null>, ElementSize] {
  const { debounceMs = 0 } = options;

  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });
  const observerRef = useRef<ResizeObserver | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ref = useCallback((node: T | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!node) return;

    observerRef.current = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const updateSize = () => {
        const { width, height } = entry.contentRect;
        setSize((prev) => {
          if (prev.width === width && prev.height === height) return prev;
          return { width, height };
        });
      };

      if (debounceMs > 0) {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(updateSize, debounceMs);
      } else {
        updateSize();
      }
    });

    observerRef.current.observe(node);
  }, [debounceMs]);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return [ref, size];
}

export function useWindowSize(): ElementSize {
  const [size, setSize] = useState<ElementSize>({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = null;
        setSize({ width: window.innerWidth, height: window.innerHeight });
      }, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return size;
}

export default useElementSize;
