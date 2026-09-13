import { motion } from "framer-motion";

interface ReadingPassageCardProps {
  title: string;
  excerpt: string;
  wordCount?: number;
  readingTime?: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
  completed?: boolean;
  onClick?: () => void;
  className?: string;
}

const difficultyColors = {
  beginner: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function ReadingPassageCard({
  title,
  excerpt,
  wordCount,
  readingTime,
  difficulty,
  completed = false,
  onClick,
  className = "",
}: ReadingPassageCardProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{title}</h3>
        {completed && (
          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">{excerpt}</p>

      <div className="flex items-center gap-3">
        {difficulty && (
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>
        )}
        {wordCount && (
          <span className="text-xs text-gray-400">{wordCount.toLocaleString()} words</span>
        )}
        {readingTime && (
          <span className="text-xs text-gray-400">{readingTime}</span>
        )}
      </div>
    </motion.div>
  );
}
