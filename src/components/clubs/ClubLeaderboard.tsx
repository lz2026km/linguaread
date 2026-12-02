import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal } from 'lucide-react';
import { useApp } from '../../context/useApp';
import LeagueBadge, { LeagueTier } from '../leagues/LeagueBadge';

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  tier: LeagueTier;
  articlesRead: number;
  rank: number;
}

interface ClubLeaderboardProps {
  entries: LeaderboardEntry[];
}

const ClubLeaderboard: React.FC<ClubLeaderboardProps> = ({ entries }) => {
  const { darkMode } = useApp();

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-3">
        <Trophy className="w-5 h-5 text-yellow-500" />
        <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          俱乐部排行榜
        </h3>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-6">
          <Trophy className={`w-10 h-10 mx-auto mb-2 ${darkMode ? 'text-gray-600' : 'text-gray-600 dark:text-gray-300'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
            暂无排名
          </p>
        </div>
      ) : (
        <div className="space-y-1.5">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-3 p-3 rounded-xl ${
                entry.rank <= 3
                  ? darkMode ? 'bg-yellow-900/10' : 'bg-yellow-50'
                  : darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="w-6 text-center">
                {entry.rank === 1 ? (
                  <Crown className="w-5 h-5 text-yellow-500 mx-auto" />
                ) : entry.rank === 2 ? (
                  <Medal className="w-5 h-5 text-gray-600 dark:text-gray-300 mx-auto" />
                ) : entry.rank === 3 ? (
                  <Medal className="w-5 h-5 text-orange-400 mx-auto" />
                ) : (
                  <span className={`text-sm font-bold ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                    {entry.rank}
                  </span>
                )}
              </div>

              <img
                src={entry.avatar}
                alt={entry.name}
                className="w-8 h-8 rounded-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="%236366f1"/><text x="16" y="22" text-anchor="middle" fill="white" font-size="14">${entry.name[0]}</text></svg>`
                  )}`;
                }}
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={`text-sm font-medium truncate ${
                    darkMode ? 'text-white' : 'text-gray-800'
                  }`}>
                    {entry.name}
                  </span>
                  <LeagueBadge tier={entry.tier} size="sm" animate={false} />
                </div>
                <span className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                  {entry.articlesRead} 篇文章                </span>
              </div>

              <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {entry.xp.toLocaleString()} XP
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClubLeaderboard;

