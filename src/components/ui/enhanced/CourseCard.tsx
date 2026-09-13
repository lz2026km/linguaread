import { motion } from "framer-motion";

interface CourseCardProps {
  title: string;
  description?: string;
  thumbnail?: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  difficulty?: "beginner" | "intermediate" | "advanced";
  onClick?: () => void;
  className?: string;
}

const difficultyColors = {
  beginner: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function CourseCard({
  title,
  description,
  thumbnail,
  progress,
  totalLessons,
  completedLessons,
  difficulty,
  onClick,
  className = "",
}: CourseCardProps) {
  const isCompleted = progress === 100;

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative h-32 bg-gray-200 dark:bg-gray-700">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-500" />
        )}
        {difficulty && (
          <span className={`absolute top-2 left-2 px-2 py-0.5 text-xs font-semibold rounded-full ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>
        )}
        {isCompleted && (
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 line-clamp-1">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-gray-500 line-clamp-2">{description}</p>
        )}

        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>{completedLessons}/{totalLessons} lessons</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${isCompleted ? "bg-green-500" : "bg-indigo-500"}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
