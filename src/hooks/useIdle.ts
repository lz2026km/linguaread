import { useState, useEffect, useCallback, useRef } from 'react';

interface UseIdleOptions {
  timeout?: number;
  events?: string[];
  initialState?: boolean;
}

export function useIdle(options: UseIdleOptions = {}): boolean {
  const {
    timeout = 60_000,
    events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'],
    initialState = false,
  } = options;

  const [isIdle, setIsIdle] = useState<boolean>(initialState);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsIdle(false);
    timerRef.current = setTimeout(() => setIsIdle(true), timeout);
  }, [timeout]);

  useEffect(() => {
    resetTimer();

    for (const event of events) {
      window.addEventListener(event, resetTimer, { passive: true });
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      for (const event of events) {
        window.removeEventListener(event, resetTimer);
      }
    };
  }, [events, resetTimer]);

  return isIdle;
}

export default useIdle;
