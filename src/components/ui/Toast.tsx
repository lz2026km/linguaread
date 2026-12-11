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

  const clearTimer = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const removeToast = useCallback((id: string) => {
    clearTimer(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, [clearTimer]);

  const startTimer = useCallback(
    (id: string, duration: number) => {
      if (!Number.isFinite(duration) || duration <= 0) return; // persistent toast
      const timer = setTimeout(() => removeToast(id), duration);
      timersRef.current.set(id, timer);
    },
    [removeToast]
  );

  const toast = useCallback(
    (options: Parameters<ToastContextType['toast']>[0]) => {
      const id = options.id || `toast-${++toastCounter}`;
      // `??` so an explicit 0/Infinity means "persistent" instead of falling
      // back to the 3s default.
      const duration = options.duration ?? 3000;
      const now = Date.now();
      const newToast: Toast = {
        ...options,
        id,
        paused: false,
        remaining: Number.isFinite(duration) ? Math.max(duration, 0) : 0,
        startTime: now,
      };

      // Id-based dedupe: re-emitting the same id replaces the visible toast
      // and restarts its timer instead of stacking duplicates.
      clearTimer(id);

      setToasts((prev) => {
        const updated = prev.some((t) => t.id === id)
          ? prev.map((t) => (t.id === id ? newToast : t))
          : [...prev, newToast];
        if (updated.length <= MAX_VISIBLE) return updated;
        const kept = updated.slice(-MAX_VISIBLE);
        const keptIds = new Set(kept.map((t) => t.id));
        updated.forEach((t) => {
          if (!keptIds.has(t.id)) clearTimer(t.id);
        });
        return kept;
      });
      startTimer(id, duration);
    },
    [clearTimer, startTimer]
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
      timers.clear();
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
        aria-atomic="false"
        aria-relevant="additions"
        aria-label="通知"
        className="pointer-events-none fixed bottom-20 right-4 z-toast flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 sm:bottom-4"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            // startTime in the key remounts the item when the same id is
            // re-emitted, so its countdown refs reset with the new duration.
            <ToastItem key={`${t.id}-${t.startTime}`} toast={t} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

const variantConfig = {
  default: {
    bg: 'surface bg-gradient-to-br from-white to-indigo-50/70 text-text-primary border border-subtle dark:from-gray-800 dark:to-indigo-950/40',
    icon: <Info size={18} aria-hidden="true" />,
    progress: 'bg-gradient-to-r from-indigo-500 to-violet-500',
  },
  info: {
    bg: 'bg-blue-600 text-white',
    icon: <Info size={18} aria-hidden="true" />,
    progress: 'bg-white/40',
  },
  success: {
    bg: 'bg-green-700 text-white',
    icon: <CheckCircle size={18} aria-hidden="true" />,
    progress: 'bg-white/40',
  },
  error: {
    bg: 'bg-red-600 text-white',
    icon: <XCircle size={18} aria-hidden="true" />,
    progress: 'bg-white/40',
  },
  warning: {
    bg: 'bg-amber-400 text-gray-900',
    icon: <AlertTriangle size={18} aria-hidden="true" />,
    progress: 'bg-gray-900/30',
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

  const hasTimer = Number.isFinite(remainingRef.current) && remainingRef.current > 0;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startCountdown = useCallback(() => {
    clearTimer();
    if (!hasTimer) return;
    startTimeRef.current = Date.now();
    pausedRef.current = false;
    timerRef.current = setTimeout(() => onDismiss(t.id), remainingRef.current);
  }, [clearTimer, hasTimer, onDismiss, t.id]);

  const pause = useCallback(() => {
    if (!hasTimer || pausedRef.current) return;
    pausedRef.current = true;
    setProgressPaused(true);
    clearTimer();
    const elapsed = Date.now() - startTimeRef.current;
    remainingRef.current = Math.max(remainingRef.current - elapsed, 300);
  }, [clearTimer, hasTimer]);

  const resume = useCallback(() => {
    if (!hasTimer || !pausedRef.current) return;
    setProgressPaused(false);
    startCountdown();
  }, [hasTimer, startCountdown]);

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
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      className={`pointer-events-auto relative overflow-hidden rounded-card shadow-e3 ring-1 ring-black/5 backdrop-blur dark:ring-white/10 ${config.bg}`}
    >
      <div className="flex items-start gap-3 p-3">
        <span className="mt-0.5 shrink-0">{config.icon}</span>
        <div className="min-w-0 flex-1">
          {t.title && <p className="text-sm font-semibold">{t.title}</p>}
          <p className="text-sm">{t.description}</p>
          {t.action && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                t.action!.onClick();
                onDismiss(t.id);
              }}
              className="mt-1.5 h-auto px-0 py-1 text-xs font-medium text-current underline underline-offset-2 hover:bg-black/10 hover:text-current dark:hover:bg-white/10"
            >
              {t.action.label}
            </Button>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDismiss(t.id)}
          aria-label="关闭通知"
          className="-m-1 h-11 w-11 shrink-0 rounded-lg p-0 text-current opacity-70 hover:bg-black/10 hover:text-current hover:opacity-100 dark:hover:bg-white/10"
        >
          <X size={14} aria-hidden="true" />
        </Button>
      </div>
      {hasTimer && (
        <div
          className={`absolute bottom-0 left-0 h-1 ${config.progress}`}
          aria-hidden="true"
          style={{
            width: '100%',
            // Fixed duration: pausing only flips animationPlayState, so the
            // bar resumes where it stopped instead of restarting.
            animation: `toast-progress ${t.remaining}ms linear forwards`,
            animationPlayState: progressPaused ? 'paused' : 'running',
          }}
        />
      )}
    </motion.div>
  );
};

const ToastItem = memo(ToastItemBase);
ToastItem.displayName = 'ToastItem';

export default ToastProvider;
