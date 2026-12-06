import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { safeGet } from '../utils/storage';
import Button from './ui/Button';


function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [wasOffline, setWasOffline] = useState(false);
  const reconnectedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (!navigator.onLine) return;
      setWasOffline(true);
      if (reconnectedTimerRef.current) clearTimeout(reconnectedTimerRef.current);
      reconnectedTimerRef.current = setTimeout(() => {
        reconnectedTimerRef.current = null;
        setWasOffline(false);
      }, 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setWasOffline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (reconnectedTimerRef.current) clearTimeout(reconnectedTimerRef.current);
    };
  }, []);

  return { isOnline, wasOffline };
}

function useQueueCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const queue = safeGet<unknown[]>('offline-queue', []);
    setCount(Array.isArray(queue) ? queue.length : 0);

    const interval = setInterval(() => {
      const queue = safeGet<unknown[]>('offline-queue', []);
      setCount(Array.isArray(queue) ? queue.length : 0);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return count;
}

export default function OfflineBanner() {
  const { t } = useTranslation();
  const { isOnline, wasOffline } = useOnlineStatus();
  const queueCount = useQueueCount();
  const [dismissed, setDismissed] = useState(false);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (isOnline && !dismissed) {
      const timer = setTimeout(() => setDismissed(false), 3000);
      return () => clearTimeout(timer);
    }
    if (!isOnline) {
      setDismissed(false);
    }
  }, [isOnline, dismissed]);

  return (
    <>
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-16 left-0 right-0 z-50 px-4 pb-2"
          >
            <div className="mx-auto max-w-lg">
              <div className="flex items-center gap-3 px-4 py-3 rounded-control bg-amber-500 text-white shadow-lg shadow-amber-500/30">
                <WifiOff className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{t('offline.banner')}</p>
                  {queueCount > 0 && (
                    <p className="text-xs opacity-90 mt-0.5">
                      {queueCount} {t('offline.queued')}
                    </p>
                  )}
                </div>
                <Button variant="ghost"
                  onClick={handleDismiss}
                  aria-label="关闭离线提示"
                  className="flex-shrink-0 p-1 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOnline && wasOffline && !dismissed && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-16 left-0 right-0 z-50 px-4 pb-2"
          >
            <div className="mx-auto max-w-lg">
              <div className="flex items-center gap-3 px-4 py-3 rounded-control bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
                <RefreshCw className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{t('offline.sync')}</p>
                  {queueCount > 0 && (
                    <p className="text-xs opacity-90 mt-0.5">
                      {t('offline.reconnecting')}
                    </p>
                  )}
                </div>
                <Button variant="outline"
                  onClick={handleDismiss}
                  aria-label="关闭恢复在线提示"
                  className="flex-shrink-0 p-1 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <span aria-hidden="true">×</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
