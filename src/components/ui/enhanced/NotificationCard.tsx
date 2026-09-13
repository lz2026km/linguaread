import { motion } from "framer-motion";

interface NotificationCardProps {
  title: string;
  message: string;
  type?: "info" | "success" | "warning" | "error";
  time?: string;
  read?: boolean;
  onClick?: () => void;
  onDismiss?: () => void;
  className?: string;
}

const typeStyles = {
  info: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400", icon: "ℹ️" },
  success: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-600 dark:text-green-400", icon: "✅" },
  warning: { bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-600 dark:text-yellow-400", icon: "⚠️" },
  error: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-600 dark:text-red-400", icon: "❌" },
};

export function NotificationCard({
  title,
  message,
  type = "info",
  time,
  read = false,
  onClick,
  onDismiss,
  className = "",
}: NotificationCardProps) {
  const styles = typeStyles[type];

  return (
    <motion.div
      className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors ${
        read ? "bg-white dark:bg-gray-800" : "bg-indigo-50 dark:bg-indigo-900/10"
      } ${className}`}
      onClick={onClick}
      whileHover={{ x: 4 }}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <div className={`w-8 h-8 rounded-lg ${styles.bg} flex items-center justify-center text-sm shrink-0`}>
        {styles.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h4>
          {!read && (
            <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
          )}
        </div>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{message}</p>
        {time && <p className="text-xs text-gray-400 mt-1">{time}</p>}
      </div>

      {onDismiss && (
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 shrink-0"
          whileTap={{ scale: 0.9 }}
        >
          <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </motion.button>
      )}
    </motion.div>
  );
}
