import { motion } from "framer-motion";

interface LessonCardProps {
  title: string;
  subtitle?: string;
  duration?: string;
  completed: boolean;
  current?: boolean;
  locked?: boolean;
  onClick?: () => void;
  className?: string;
}

export function LessonCard({
  title,
  subtitle,
  duration,
  completed,
  current = false,
  locked = false,
  onClick,
  className = "",
}: LessonCardProps) {
  return (
    <motion.div
      className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${
        current
          ? "bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800"
          : locked
            ? "opacity-50 cursor-not-allowed"
            : "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/80 cursor-pointer"
      } ${className}`}
      onClick={!locked ? onClick : undefined}
      whileHover={!locked ? { x: 4 } : undefined}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: locked ? 0.5 : 1, y: 0 }}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          completed
            ? "bg-green-500 text-white"
            : current
              ? "bg-indigo-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-500"
        }`}
      >
        {completed ? (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : locked ? (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0110 0v4" />
          </svg>
        ) : (
          <span className="text-sm font-bold">{title.charAt(0)}</span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h4>
        {subtitle && (
          <p className="text-xs text-gray-500 truncate">{subtitle}</p>
        )}
      </div>

      {duration && (
        <span className="text-xs text-gray-400">{duration}</span>
      )}

      {current && (
        <motion.div
          className="w-2 h-2 rounded-full bg-indigo-500"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}
