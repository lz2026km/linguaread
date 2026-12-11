import { useEffect, useRef, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useNetworkState } from '../../hooks/useNetworkState';

/**
 * Small, honest companion to the global offline banner. It uses the app's
 * existing network-state service and adds the PWA-specific detail the banner
 * does not carry: which local features keep working and how queued data is
 * replayed. It stays out of the way (top-left, below the header).
 */
export default function NetworkStatusPill() {
  const { isOnline, saveData } = useNetworkState();
  const [showReconnected, setShowReconnected] = useState(false);
  const previousOnline = useRef(isOnline);

  useEffect(() => {
    if (isOnline && !previousOnline.current) {
      setShowReconnected(true);
      const timer = setTimeout(() => setShowReconnected(false), 3000);
      previousOnline.current = isOnline;
      return () => clearTimeout(timer);
    }
    previousOnline.current = isOnline;
    return undefined;
  }, [isOnline]);

  if (!isOnline) {
    return (
      <div
        role="status"
        aria-label="离线状态提示"
        className="fixed left-3 top-20 z-[54] flex max-w-[min(20rem,calc(100vw-1.5rem))] items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-amber-800 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/80 dark:text-amber-200 sm:top-24"
      >
        <WifiOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div className="min-w-0 text-xs leading-4">
          <p className="font-semibold">离线中 · 本地功能仍可用</p>
          <p className="mt-0.5 opacity-90">
            已缓存内容与本地学习引擎可继续使用；联网后自动补传本机进度。
          </p>
        </div>
      </div>
    );
  }

  if (!showReconnected) return null;

  return (
    <div
      role="status"
      aria-label="恢复在线状态提示"
      className="fixed left-3 top-20 z-[54] flex max-w-[min(20rem,calc(100vw-1.5rem))] items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800 shadow-sm dark:border-emerald-900/60 dark:bg-emerald-950/80 dark:text-emerald-200 sm:top-24"
    >
      <Wifi className="h-4 w-4 shrink-0" aria-hidden="true" />
      <p className="text-xs leading-4">
        <span className="font-semibold">已恢复在线</span>
        <span className="ml-1 opacity-90">
          {saveData ? '省流量模式已开启；本机进度仍会在联网时补传。' : '本机队列中的进度将自动补传。'}
        </span>
      </p>
    </div>
  );
}
