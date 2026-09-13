import { motion } from "framer-motion";

interface AchievementCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  unlockedAt?: string;
  rarity?: "common" | "rare" | "epic" | "legendary";
  className?: string;
}

const rarityColors = {
  common: "from-gray-400 to-gray-500",
  rare: "from-blue-400 to-blue-500",
  epic: "from-purple-400 to-purple-500",
  legendary: "from-yellow-400 to-orange-500",
};

export function AchievementCard({
  title,
  description,
  icon,
  unlocked,
  unlockedAt,
  rarity = "common",
  className = "",
}: AchievementCardProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl p-5 ${
        unlocked
          ? "bg-white dark:bg-gray-800 shadow-xl"
          : "bg-gray-100 dark:bg-gray-800/50 opacity-60"
      } ${className}`}
      whileHover={unlocked ? { y: -4, scale: 1.02 } : undefined}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: unlocked ? 1 : 0.6, scale: 1 }}
    >
      {unlocked && (
        <div className={`absolute inset-0 bg-gradient-to-br ${rarityColors[rarity]} opacity-10`} />
      )}
      <div className="relative z-10 flex items-start gap-4">
        <motion.div
          className={`w-14 h-14 rounded-xl flex items-center justify-center ${
            unlocked
              ? `bg-gradient-to-br ${rarityColors[rarity]} text-white`
              : "bg-gray-300 dark:bg-gray-700 text-gray-500"
          }`}
          animate={unlocked ? { rotate: [0, 5, -5, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          {icon}
        </motion.div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{title}</h3>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{description}</p>
          {unlockedAt && (
            <p className="mt-1 text-xs text-gray-400">Unlocked {unlockedAt}</p>
          )}
        </div>
        {unlocked && (
          <motion.div
            className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
              <path d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
