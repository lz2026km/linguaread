import { motion } from "framer-motion";

interface LeaderboardRowProps {
  rank: number;
  name: string;
  avatar?: string;
  xp: number;
  streak?: number;
  isCurrentUser?: boolean;
  className?: string;
}

export function LeaderboardRow({
  rank,
  name,
  avatar,
  xp,
  streak,
  isCurrentUser = false,
  className = "",
}: LeaderboardRowProps) {
  const medalColors: Record<number, string> = {
    1: "from-yellow-400 to-yellow-500",
    2: "from-gray-300 to-gray-400",
    3: "from-orange-400 to-orange-500",
  };

  const medalIcons: Record<number, string> = {
    1: "🥇",
    2: "🥈",
    3: "🥉",
  };

  const isTop3 = rank <= 3;

  return (
    <motion.div
      className={`flex items-center gap-4 p-3 rounded-xl ${
        isCurrentUser
          ? "bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800"
          : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
      } ${className}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.05 }}
      whileHover={{ x: 4 }}
    >
      <div className="w-8 text-center">
        {isTop3 ? (
          <motion.span
            className="text-2xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          >
            {medalIcons[rank]}
          </motion.span>
        ) : (
          <span className="text-sm font-bold text-gray-500">{rank}</span>
        )}
      </div>

      {avatar ? (
        <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
      ) : (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
          isTop3 ? `bg-gradient-to-br ${medalColors[rank]}` : "bg-gray-400"
        }`}>
          {name.charAt(0)}
        </div>
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
          {name} {isCurrentUser && <span className="text-xs text-indigo-500">(You)</span>}
        </p>
      </div>

      <div className="text-right">
        <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{xp.toLocaleString()} XP</p>
        {streak && (
          <p className="text-xs text-gray-500">🔥 {streak} days</p>
        )}
      </div>
    </motion.div>
  );
}
