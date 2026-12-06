import React, { useState, useCallback, useRef, useEffect, useMemo, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { ToastContext, type ToastContextType } from './ToastContextObject';
import type { Toast } from './ToastContextTypes';
import Button from './Button';


export type { Toast, ToastOptions, ToastAction } from './ToastContextTypes';

let toastCounter = 0;
const MAX_VISIBLE = 3;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const removeToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const startTimer = useCallback(
    (id: string, duration: number) => {
      const timer = setTimeout(() => removeToast(id), duration);
      timersRef.current.set(id, timer);
    },
    [removeToast]
  );

  const toast = useCallback(
    (options: Parameters<ToastContextType['toast']>[0]) => {
      const id = options.id || `toast-${++toastCounter}`;
      const duration = options.duration || 3000;
      const now = Date.now();
      const newToast: Toast = {
        ...options,
        id,
        paused: false,
        remaining: duration,
        startTime: now,
      };

      // Id-based dedupe: re-emitting the same id replaces the visible toast
      // and restarts its timer instead of stacking duplicates.
      const existingTimer = timersRef.current.get(id);
      if (existingTimer) {
        clearTimeout(existingTimer);
        timersRef.current.delete(id);
      }

      setToasts((prev) => {
        if (prev.some((t) => t.id === id)) {
          return prev.map((t) => (t.id === id ? newToast : t));
        }
        const updated = [...prev, newToast];
        return updated.length > MAX_VISIBLE ? updated.slice(-MAX_VISIBLE) : updated;
      });
      startTimer(id, duration);
    },
    [startTimer]
  );

  const dismiss = useCallback(
    (id: string) => {
      removeToast(id);
    },
    [removeToast]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const contextValue = useMemo(
    () => ({ toast, dismiss, toasts }),
    [toast, dismiss, toasts]
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        role="region"
        aria-live="polite"
        aria-label="通知"
        className="fixed bottom-20 sm:bottom-4 right-4 z-toast flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

const variantConfig = {
  default: {
    bg: 'surface text-text-primary border border-default',
    text: 'text-text-primary',
    icon: <Info size={18} />,
    progress: 'bg-indigo-500/50',
  },
  info: {
    bg: 'bg-blue-600 dark:bg-blue-500',
    text: 'text-white',
    icon: <Info size={18} />,
    progress: 'bg-white/30',
  },
  success: {
    bg: 'bg-green-600 dark:bg-green-500',
    text: 'text-white',
    icon: <CheckCircle size={18} />,
    progress: 'bg-white/30',
  },
  error: {
    bg: 'bg-red-600 dark:bg-red-500',
    text: 'text-white',
    icon: <XCircle size={18} />,
    progress: 'bg-white/30',
  },
  warning: {
    bg: 'bg-amber-500 dark:bg-amber-400',
    text: 'text-gray-900',
    icon: <AlertTriangle size={18} />,
    progress: 'bg-gray-900/20',
  },
};

interface ToastItemProps {
  toast: Toast;
  onDismiss: (id: string) => void;
}

const ToastItemBase: React.FC<ToastItemProps> = ({
  toast: t,
  onDismiss,
}) => {
  const variant = t.variant || 'default';
  const config = variantConfig[variant];
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const remainingRef = useRef(t.remaining);
  const startTimeRef = useRef(t.startTime);
  const pausedRef = useRef(false);
  const [progressPaused, setProgressPaused] = useState(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startCountdown = useCallback(() => {
    clearTimer();
    startTimeRef.current = Date.now();
    pausedRef.current = false;
    timerRef.current = setTimeout(() => onDismiss(t.id), remainingRef.current);
  }, [clearTimer, onDismiss, t.id]);

  const handleMouseEnter = useCallback(() => {
    pausedRef.current = true;
    setProgressPaused(true);
    clearTimer();
    const elapsed = Date.now() - startTimeRef.current;
    remainingRef.current = Math.max(remainingRef.current - elapsed, 500);
  }, [clearTimer]);

  const handleMouseLeave = useCallback(() => {
    setProgressPaused(false);
    startCountdown();
  }, [startCountdown]);

  useEffect(() => {
    startCountdown();
    return () => clearTimer();
  }, [startCountdown, clearTimer]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-card shadow-e2 ${config.bg} ${config.text}`}
    >
      <div className="flex items-start gap-3 p-3">
        <span className="mt-0.5 shrink-0">{config.icon}</span>
        <div className="flex-1 min-w-0">
          {t.title && <p className="font-semibold text-sm">{t.title}</p>}
          <p className="text-sm">{t.description}</p>
          {t.action && (
            <Button variant="ghost"
              onClick={() => {
                t.action!.onClick();
                onDismiss(t.id);
              }}
              className="mt-1.5 text-xs font-medium underline underline-offset-2 opacity-90 hover:opacity-100"
            >
              {t.action.label}
            </Button>
          )}
        </div>
        <Button variant="ghost"
          onClick={() => onDismiss(t.id)}
          className="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X size={14} />
        </Button>
      </div>
      <div
        className={`absolute bottom-0 left-0 h-1 ${config.progress}`}
        style={{
          width: '100%',
          animation: `toast-progress ${t.duration ?? 3000}ms linear forwards`,
          animationPlayState: progressPaused ? 'paused' : 'running',
        }}
      />
    </motion.div>
  );
};

const ToastItem = memo(ToastItemBase);
ToastItem.displayName = 'ToastItem';

export default ToastProvider;
