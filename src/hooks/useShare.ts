import { useState, useCallback, useEffect, useRef } from 'react';

interface ShareData {
  title?: string;
  text?: string;
  url?: string;
  files?: File[];
}

interface ShareResult {
  isSupported: boolean;
  isShared: boolean;
  share: (data: ShareData) => Promise<boolean>;
  canShare: (data?: ShareData) => boolean;
}

const RESET_DELAY_MS = 2000;

export function useShare(): ShareResult {
  const [isShared, setIsShared] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isSupported = typeof navigator !== 'undefined' && 'share' in navigator;

  // `canShare` is a separate, optional capability: some engines expose
  // `navigator.share` without it.
  const canShare = useCallback(
    (data?: ShareData): boolean => {
      if (!isSupported) return false;
      if (!data || typeof navigator.canShare !== 'function') return true;
      return navigator.canShare(data);
    },
    [isSupported]
  );

  const share = useCallback(
    async (data: ShareData): Promise<boolean> => {
      if (!isSupported) return false;

      try {
        await navigator.share(data);
        setIsShared(true);
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
        resetTimerRef.current = setTimeout(() => {
          resetTimerRef.current = null;
          setIsShared(false);
        }, RESET_DELAY_MS);
        return true;
      } catch (error) {
        if ((error as Error).name === 'AbortError') {
          return false;
        }
        console.error('Share failed:', error);
        return false;
      }
    },
    [isSupported]
  );

  // Never leave a pending state reset behind after the consumer unmounts.
  useEffect(() => () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
  }, []);

  return { isSupported, isShared, share, canShare };
}

export default useShare;
