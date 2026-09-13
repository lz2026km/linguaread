import { motion } from "framer-motion";

interface ListeningCardProps {
  title: string;
  description?: string;
  duration?: string;
  level?: "beginner" | "intermediate" | "advanced";
  completed?: boolean;
  onClick?: () => void;
  className?: string;
}

const levelColors = {
  beginner: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function ListeningCard({
  title,
  description,
  duration,
  level,
  completed = false,
  onClick,
  className = "",
}: ListeningCardProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
          <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">{title}</h3>
            {completed && (
              <svg className="w-4 h-4 text-green-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          {description && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-2">{description}</p>
          )}
          <div className="mt-2 flex items-center gap-2">
            {level && (
              <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${levelColors[level]}`}>
                {level}
              </span>
            )}
            {duration && (
              <span className="text-xs text-gray-400">{duration}</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
