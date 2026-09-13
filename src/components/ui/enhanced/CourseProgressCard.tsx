import { motion } from "framer-motion";

interface CourseProgressCardProps {
  title: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  thumbnail?: string;
  onClick?: () => void;
  className?: string;
}

export function CourseProgressCard({
  title,
  progress,
  totalLessons,
  completedLessons,
  thumbnail,
  onClick,
  className = "",
}: CourseProgressCardProps) {
  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 flex items-center gap-4 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="relative w-14 h-14 shrink-0">
        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="20" fill="none" className="stroke-gray-200 dark:stroke-gray-700" strokeWidth="3" />
          <motion.circle
            cx="22"
            cy="22"
            r="20"
            fill="none"
            className="stroke-indigo-500"
            strokeWidth="3"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-gray-800 dark:text-gray-100">{Math.round(progress)}%</span>
        </div>
        {thumbnail && (
          <img src={thumbnail} alt={title} className="absolute inset-0 w-14 h-14 rounded-full object-cover -z-10" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{title}</h4>
        <p className="text-xs text-gray-500 mt-1">
          {completedLessons}/{totalLessons} lessons
        </p>
      </div>
    </motion.div>
  );
}
