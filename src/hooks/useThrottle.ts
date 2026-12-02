import { useState, useEffect, useRef, useCallback } from 'react';

export function useThrottle<T>(value: T, interval: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecRef = useRef<number>(Date.now());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const now = Date.now();
    const elapsed = now - lastExecRef.current;

    if (elapsed >= interval) {
      lastExecRef.current = now;
      setThrottledValue(value);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        lastExecRef.current = Date.now();
        setThrottledValue(value);
      }, interval - elapsed);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [value, interval]);

  return throttledValue;
}

export function useThrottledCallback<T extends (...args: never[]) => unknown>(
  callback: T,
  interval: number
): (...args: Parameters<T>) => void {
  const lastExecRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      const elapsed = now - lastExecRef.current;

      if (elapsed >= interval) {
        lastExecRef.current = now;
        callbackRef.current(...args);
      } else {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          lastExecRef.current = Date.now();
          callbackRef.current(...args);
        }, interval - elapsed);
      }
    },
    [interval]
  );
}

export function useThrottledState<T>(
  defaultValue: T,
  interval: number
): [T, T, (value: T | ((prev: T) => T)) => void] {
  const [immediateValue, setImmediateValue] = useState<T>(defaultValue);
  const throttledValue = useThrottle(immediateValue, interval);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setImmediateValue(value);
    },
    []
  );

  return [immediateValue, throttledValue, setValue];
}

export default useThrottle;
