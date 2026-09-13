import { useState, useCallback } from 'react';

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

export function useShare(): ShareResult {
  const [isShared, setIsShared] = useState(false);

  const isSupported = typeof navigator !== 'undefined' && 'share' in navigator;

  const canShare = useCallback(
    (data?: ShareData): boolean => {
      if (!isSupported) return false;
      if (!data) return true;
      return navigator.canShare!(data);
    },
    [isSupported]
  );

  const share = useCallback(
    async (data: ShareData): Promise<boolean> => {
      if (!isSupported) return false;

      try {
        await navigator.share(data);
        setIsShared(true);
        setTimeout(() => setIsShared(false), 2000);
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

  return { isSupported, isShared, share, canShare };
}

export default useShare;
