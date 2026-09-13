import { motion } from "framer-motion";

interface UnitCardProps {
  title: string;
  subtitle?: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function UnitCard({
  title,
  subtitle,
  progress,
  totalLessons,
  completedLessons,
  icon,
  onClick,
  className = "",
}: UnitCardProps) {
  const isCompleted = progress === 100;

  return (
    <motion.div
      className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 cursor-pointer overflow-hidden ${className}`}
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                {icon}
              </div>
            )}
            <div>
              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{title}</h3>
              {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
            </div>
          </div>
          {isCompleted && (
            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>{completedLessons}/{totalLessons} lessons</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${isCompleted ? "bg-green-500" : "bg-indigo-500"}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
