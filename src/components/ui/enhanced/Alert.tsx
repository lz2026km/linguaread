import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface AlertProps {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  children?: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

const variantConfig = {
  info: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800",
    text: "text-blue-900 dark:text-blue-100",
    icon: "ℹ",
  },
  success: {
    bg: "bg-green-50 dark:bg-green-900/20",
    border: "border-green-200 dark:border-green-800",
    text: "text-green-900 dark:text-green-100",
    icon: "✓",
  },
  warning: {
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
    border: "border-yellow-200 dark:border-yellow-800",
    text: "text-yellow-900 dark:text-yellow-100",
    icon: "⚠",
  },
  error: {
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-200 dark:border-red-800",
    text: "text-red-900 dark:text-red-100",
    icon: "✕",
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  dismissible = false,
  onDismiss,
  icon,
  action,
  className = "",
}: AlertProps) {
  const config = variantConfig[variant];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10, height: 0, marginBottom: 0 }}
        transition={{ duration: 0.2 }}
        className={`flex items-start gap-4 p-4 rounded-xl border ${config.bg} ${config.border} ${className}`}
        role="alert"
      >
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full bg-white dark:bg-black/20 flex items-center justify-center text-base font-bold ${config.text}`}
        >
          {icon || config.icon}
        </div>

        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={`font-semibold ${config.text}`}>{title}</h4>
          )}
          {children && (
            <div className={`mt-1 text-sm ${config.text} opacity-90`}>
              {children}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {action}
          {dismissible && (
            <button
              onClick={onDismiss}
              className={`flex-shrink-0 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 ${config.text}`}
              aria-label="Dismiss"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

interface AlertBannerProps {
  message: string;
  action?: { label: string; onClick: () => void };
  dismissible?: boolean;
  onDismiss?: () => void;
  variant?: "info" | "success" | "warning" | "error";
}

export function AlertBanner({
  message,
  action,
  dismissible = true,
  onDismiss,
  variant = "info",
}: AlertBannerProps) {
  const config = variantConfig[variant];

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      className={`${config.bg} border-b ${config.border}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">
        <span className={`flex-shrink-0 text-lg ${config.text}`}>
          {config.icon}
        </span>
        <p className={`flex-1 text-sm ${config.text}`}>{message}</p>
        {action && (
          <button
            onClick={action.onClick}
            className={`text-sm font-semibold underline ${config.text} hover:opacity-80`}
          >
            {action.label}
          </button>
        )}
        {dismissible && onDismiss && (
          <button
            onClick={onDismiss}
            className={`flex-shrink-0 ${config.text}`}
            aria-label="Dismiss"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default Alert;
