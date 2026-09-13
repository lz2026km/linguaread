import { motion } from "framer-motion";

interface ChallengeCardProps {
  title: string;
  description: string;
  type: "daily" | "weekly" | "special";
  xpReward: number;
  timeLeft?: string;
  completed?: boolean;
  onAccept?: () => void;
  className?: string;
}

const typeStyles = {
  daily: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400", icon: "📅" },
  weekly: { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-600 dark:text-purple-400", icon: "📆" },
  special: { bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-600 dark:text-yellow-400", icon: "⭐" },
};

export function ChallengeCard({
  title,
  description,
  type,
  xpReward,
  timeLeft,
  completed = false,
  onAccept,
  className = "",
}: ChallengeCardProps) {
  const styles = typeStyles[type];

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden ${className}`}
      whileHover={{ y: -4 }}
    >
      <div className={`px-4 py-2 ${styles.bg}`}>
        <div className="flex items-center gap-2">
          <span>{styles.icon}</span>
          <span className={`text-xs font-semibold uppercase ${styles.text}`}>
            {type} Challenge
          </span>
          {timeLeft && (
            <span className="ml-auto text-xs text-gray-500">{timeLeft}</span>
          )}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-yellow-500">+{xpReward} XP</span>
          {completed ? (
            <span className="px-3 py-1 text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full">
              Completed
            </span>
          ) : (
            <motion.button
              onClick={onAccept}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Accept
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
