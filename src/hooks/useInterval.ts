import { useEffect, useRef, useCallback } from 'react';

export function useInterval(
  callback: () => void,
  delay: number | null
): { reset: () => void; clear: () => void } {
  const callbackRef = useRef(callback);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  callbackRef.current = callback;

  const clear = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clear();
    if (delay !== null) {
      timerRef.current = setInterval(() => callbackRef.current(), delay);
    }
  }, [delay, clear]);

  useEffect(() => {
    if (delay !== null) {
      timerRef.current = setInterval(() => callbackRef.current(), delay);
    }
    return clear;
  }, [delay, clear]);

  useEffect(() => {
    return clear;
  }, [clear]);

  return { reset, clear };
}

export default useInterval;
