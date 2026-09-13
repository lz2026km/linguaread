import { useState, useEffect, useCallback } from 'react';

type VisibilityState = 'visible' | 'hidden' | 'prerender';

export function useVisibilityChange(): {
  visibilityState: VisibilityState;
  isVisible: boolean;
  isHidden: boolean;
} {
  const [visibilityState, setVisibilityState] = useState<VisibilityState>(
    () => (typeof document !== 'undefined' ? document.visibilityState as VisibilityState : 'visible')
  );

  useEffect(() => {
    const handleChange = () => {
      setVisibilityState(document.visibilityState as VisibilityState);
    };

    document.addEventListener('visibilitychange', handleChange);
    return () => document.removeEventListener('visibilitychange', handleChange);
  }, []);

  return {
    visibilityState,
    isVisible: visibilityState === 'visible',
    isHidden: visibilityState === 'hidden',
  };
}

export function usePageFocus(callback: () => void): void {
  useEffect(() => {
    const handleFocus = () => callback();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [callback]);
}

export function usePageBlur(callback: () => void): void {
  useEffect(() => {
    const handleBlur = () => callback();
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [callback]);
}

export default useVisibilityChange;
