import { useState, useEffect, useRef, useCallback } from 'react';

interface ScrollPosition {
  x: number;
  y: number;
  direction: 'up' | 'down' | 'left' | 'right' | null;
  isScrolledToTop: boolean;
  isScrolledToBottom: boolean;
  scrollPercent: number;
}

interface UseScrollPositionOptions {
  throttleMs?: number;
  element?: React.RefObject<HTMLElement | null>;
}

export function useScrollPosition(
  options: UseScrollPositionOptions = {}
): ScrollPosition {
  const { throttleMs = 100, element } = options;

  const [position, setPosition] = useState<ScrollPosition>({
    x: 0,
    y: 0,
    direction: null,
    isScrolledToTop: true,
    isScrolledToBottom: false,
    scrollPercent: 0,
  });

  const prevRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const target = element?.current || window;
    if (!target) return;

    const handleScroll = () => {
      if (timerRef.current) return;

      timerRef.current = setTimeout(() => {
        timerRef.current = null;

        let x: number, y: number, maxScroll: number;

        if (target === window) {
          x = window.pageXOffset;
          y = window.pageYOffset;
          maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        } else {
          const el = target as HTMLElement;
          x = el.scrollLeft;
          y = el.scrollTop;
          maxScroll = el.scrollHeight - el.clientHeight;
        }

        const prevX = prevRef.current.x;
        const prevY = prevRef.current.y;

        let direction: ScrollPosition['direction'] = null;
        if (Math.abs(y - prevY) > Math.abs(x - prevX)) {
          direction = y > prevY ? 'down' : 'up';
        } else if (x !== prevX) {
          direction = x > prevX ? 'right' : 'left';
        }

        prevRef.current = { x, y };

        setPosition({
          x,
          y,
          direction,
          isScrolledToTop: y <= 0,
          isScrolledToBottom: maxScroll > 0 && y >= maxScroll - 1,
          scrollPercent: maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0,
        });
      }, throttleMs);
    };

    target.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      target.removeEventListener('scroll', handleScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [throttleMs, element]);

  return position;
}

export function useScrollToTop(): () => void {
  return useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
}

export default useScrollPosition;
