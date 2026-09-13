import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useState, type ReactNode } from "react";
import {
  NotificationContext,
  type NotificationVariant,
  type NotificationItem,
} from './NotificationContextObject';

export type { NotificationVariant, NotificationItem } from './NotificationContextObject';

const variantStyles: Record<NotificationVariant, { bg: string; icon: ReactNode; border: string }> = {
  default: {
    bg: "bg-white dark:bg-gray-800",
    icon: "🔔",
    border: "border-gray-200 dark:border-gray-700",
  },
  success: {
    bg: "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30",
    icon: "✓",
    border: "border-green-200 dark:border-green-800",
  },
  error: {
    bg: "bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/30 dark:to-rose-900/30",
    icon: "✕",
    border: "border-red-200 dark:border-red-800",
  },
  warning: {
    bg: "bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30",
    icon: "⚠",
    border: "border-yellow-200 dark:border-yellow-800",
  },
  info: {
    bg: "bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30",
    icon: "ℹ",
    border: "border-blue-200 dark:border-blue-800",
  },
};

interface NotificationProviderProps {
  children: ReactNode;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center";
}

export function NotificationProvider({
  children,
  position = "top-right",
}: NotificationProviderProps) {
  const [items, setItems] = useState<NotificationItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const show = useCallback(
    (notification: Omit<NotificationItem, "id">) => {
      const id = Math.random().toString(36).slice(2);
      const item: NotificationItem = { id, duration: 4000, ...notification };
      setItems((prev) => [...prev, item]);
      if (item.duration && item.duration > 0) {
        setTimeout(() => dismiss(id), item.duration);
      }
    },
    [dismiss]
  );

  const positionClass = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  }[position];

  return (
    <NotificationContext.Provider value={{ show, dismiss }}>
      {children}
      <div className={`fixed z-[100] ${positionClass} flex flex-col gap-3 pointer-events-none`}>
        <AnimatePresence>
          {items.map((item) => {
            const style = variantStyles[item.variant || "default"];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`pointer-events-auto flex items-start gap-3 min-w-[300px] max-w-md p-4 rounded-xl shadow-2xl border ${style.bg} ${style.border}`}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/50 dark:bg-black/20 flex items-center justify-center text-base">
                  {item.icon || style.icon}
                </div>
                <div className="flex-1 min-w-0">
                  {item.title && (
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      {item.title}
                    </p>
                  )}
                  <p className="text-sm text-gray-700 dark:text-gray-200 mt-0.5">
                    {item.message}
                  </p>
                </div>
                <button
                  onClick={() => dismiss(item.id)}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-700 dark:hover:text-gray-100"
                  aria-label="Dismiss"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
}

interface NotificationProps extends NotificationItem {
  onDismiss?: () => void;
  className?: string;
}

export function Notification({
  title,
  message,
  variant = "default",
  icon,
  onDismiss,
  className = "",
}: NotificationProps) {
  const style = variantStyles[variant];

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={`flex items-start gap-3 min-w-[300px] max-w-md p-4 rounded-xl shadow-lg border ${style.bg} ${style.border} ${className}`}
    >
      <div className="flex-shrink-0 text-xl">{icon || style.icon}</div>
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold text-gray-900 dark:text-white text-sm">{title}</p>}
        <p className="text-sm text-gray-700 dark:text-gray-200 mt-0.5">{message}</p>
      </div>
      {onDismiss && (
        <button onClick={onDismiss} className="text-gray-400 hover:text-gray-700">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </motion.div>
  );
}

export default Notification;
