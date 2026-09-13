import { motion } from "framer-motion";

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar?: string;
  xp: number;
  streak?: number;
}

interface LeaderboardCardProps {
  title?: string;
  entries: LeaderboardEntry[];
  currentUserId?: string;
  className?: string;
}

export function LeaderboardCard({
  title = "Leaderboard",
  entries,
  currentUserId,
  className = "",
}: LeaderboardCardProps) {
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden ${className}`}>
      <div className="p-5 border-b border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{title}</h3>
      </div>

      {top3.length > 0 && (
        <div className="flex items-end justify-center gap-4 p-6 bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-900/20 dark:to-transparent">
          {top3.map((entry, index) => {
            const position = index === 0 ? 1 : index === 1 ? 0 : 2;
            const actualRank = entry.rank;
            const medals = ["🥇", "🥈", "🥉"];
            const heights = ["h-20", "h-16", "h-12"];

            return (
              <motion.div
                key={entry.name}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="text-2xl mb-2">{medals[actualRank - 1]}</span>
                {entry.avatar ? (
                  <img src={entry.avatar} alt={entry.name} className="w-12 h-12 rounded-full object-cover mb-2" />
                ) : (
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold mb-2 ${
                    actualRank === 1 ? "bg-gradient-to-br from-yellow-400 to-yellow-500" :
                    actualRank === 2 ? "bg-gradient-to-br from-gray-300 to-gray-400" :
                    "bg-gradient-to-br from-orange-400 to-orange-500"
                  }`}>
                    {entry.name.charAt(0)}
                  </div>
                )}
                <p className="text-xs font-semibold text-gray-800 dark:text-gray-100 text-center max-w-[60px] truncate">
                  {entry.name}
                </p>
                <p className="text-xs text-gray-500">{entry.xp.toLocaleString()} XP</p>
                <div className={`w-16 ${heights[position]} bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg mt-2`} />
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {rest.map((entry, index) => (
          <motion.div
            key={entry.name}
            className={`flex items-center gap-3 p-3 px-5 ${
              entry.name === currentUserId ? "bg-indigo-50 dark:bg-indigo-900/20" : ""
            }`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (index + 3) * 0.05 }}
          >
            <span className="w-6 text-center text-sm font-bold text-gray-500">{entry.rank}</span>
            {entry.avatar ? (
              <img src={entry.avatar} alt={entry.name} className="w-8 h-8 rounded-full object-cover" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs font-bold">
                {entry.name.charAt(0)}
              </div>
            )}
            <span className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{entry.name}</span>
            <span className="text-sm text-gray-500">{entry.xp.toLocaleString()} XP</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
