import { useState, useEffect, useCallback } from 'react';

type ConnectionType = 'bluetooth' | 'cellular' | 'ethernet' | 'none' | 'wifi' | 'wimax' | 'other' | 'unknown';
type EffectiveType = 'slow-2g' | '2g' | '3g' | '4g';

interface NetworkState {
  isOnline: boolean;
  isOffline: boolean;
  connectionType: ConnectionType;
  effectiveType: EffectiveType;
  downlink: number;
  downlinkMax: number;
  rtt: number;
  saveData: boolean;
}

interface NetworkConnectionLike {
  type?: string;
  effectiveType?: string;
  downlink?: number;
  downlinkMax?: number;
  rtt?: number;
  saveData?: boolean;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

function getConnectionInfo(): Partial<NetworkState> {
  if (typeof navigator === 'undefined' || !('connection' in navigator)) {
    return {};
  }

  const conn = (navigator as Navigator & { connection?: NetworkConnectionLike }).connection;
  if (!conn) return {};

  return {
    connectionType: conn.type as ConnectionType,
    effectiveType: conn.effectiveType as EffectiveType,
    downlink: conn.downlink ?? 0,
    downlinkMax: conn.downlinkMax ?? 0,
    rtt: conn.rtt ?? 0,
    saveData: conn.saveData ?? false,
  };
}

export function useNetworkState(): NetworkState {
  const [state, setState] = useState<NetworkState>(() => ({
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    isOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
    connectionType: 'unknown',
    effectiveType: '4g',
    downlink: 0,
    downlinkMax: 0,
    rtt: 0,
    saveData: false,
    ...getConnectionInfo(),
  }));

  const updateConnection = useCallback(() => {
    const info = getConnectionInfo();
    setState((prev) => ({
      ...prev,
      ...info,
    }));
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setState((prev) => ({
        ...prev,
        isOnline: true,
        isOffline: false,
        ...getConnectionInfo(),
      }));
    };

    const handleOffline = () => {
      setState((prev) => ({
        ...prev,
        isOnline: false,
        isOffline: true,
        connectionType: 'none',
        effectiveType: 'slow-2g',
        downlink: 0,
        rtt: 0,
      }));
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const conn = (navigator as Navigator & { connection?: NetworkConnectionLike }).connection;
    if (conn) {
      conn.addEventListener('change', updateConnection);
    }

    updateConnection();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (conn) {
        conn.removeEventListener('change', updateConnection);
      }
    };
  }, [updateConnection]);

  return state;
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export default useNetworkState;
