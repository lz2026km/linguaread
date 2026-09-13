import { motion } from "framer-motion";

interface StreakDisplayProps {
  streak: number;
  maxStreak?: number;
  showFire?: boolean;
  className?: string;
}

export function StreakDisplay({
  streak,
  maxStreak,
  showFire = true,
  className = "",
}: StreakDisplayProps) {
  return (
    <motion.div
      className={`flex items-center gap-3 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      {showFire && (
        <motion.div
          className="text-4xl"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          🔥
        </motion.div>
      )}
      <div>
        <div className="flex items-baseline gap-2">
          <motion.span
            className="text-3xl font-bold text-gray-800 dark:text-gray-100"
            key={streak}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {streak}
          </motion.span>
          <span className="text-sm text-gray-500">day streak</span>
        </div>
        {maxStreak && (
          <p className="text-xs text-gray-400">Best: {maxStreak} days</p>
        )}
      </div>
    </motion.div>
  );
}
