import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useApp } from '../../context/useApp';
import LeagueBadge, { LeagueTier } from './LeagueBadge';

interface LeagueEntry {
  userId: string;
  name: string;
  avatar: string;
  xp: number;
  tier: LeagueTier;
  rank: number;
  change: number;
}

interface LeagueTableProps {
  entries: LeagueEntry[];
  currentUserId?: string;
  showHeader?: boolean;
}

const LeagueTable: React.FC<LeagueTableProps> = ({
  entries,
  currentUserId,
  showHeader = true,
}) => {
  const { darkMode } = useApp();

  const getRankChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-3 h-3 text-green-500" />;
    if (change < 0) return <TrendingDown className="w-3 h-3 text-red-500" />;
    return <Minus className="w-3 h-3 text-text-muted" />;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className={`rounded-card border overflow-hidden ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
    }`}>
      {showHeader && (
        <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
<h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              本周赛事排名
            </h3>
          </div>
<p className={`text-xs mt-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            每周一重置 · 前3名晋级 · 后3名降级
          </p>
        </div>
      )}

      <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
        {entries.length === 0 ? (
          <div className="p-8 text-center">
            <Trophy className={`w-12 h-12 mx-auto mb-2 ${darkMode ? 'text-gray-600' : 'text-text-muted'}`} />
            <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              暂无排名数据
            </p>
          </div>
        ) : (
          entries.map((entry, index) => {
            const isCurrentUser = entry.userId === currentUserId;
            const isTop3 = entry.rank <= 3;

            return (
              <motion.div
                key={entry.userId}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                  isCurrentUser
                    ? darkMode
                      ? 'bg-indigo-500/10'
                      : 'bg-indigo-50'
                    : ''
                } ${isTop3 ? 'bg-gradient-to-r from-yellow-50/50 to-transparent dark:from-yellow-900/10' : ''}`}
              >
                <div className={`w-8 text-center font-bold text-sm ${
                  isTop3 ? 'text-yellow-500' : darkMode ? 'text-text-muted' : 'text-text-muted'
                }`}>
                  {getRankBadge(entry.rank)}
                </div>

                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={entry.avatar}
                    alt={entry.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                        `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%236366f1"/><text x="20" y="26" text-anchor="middle" fill="white" font-size="18">${entry.name[0]}</text></svg>`
                      )}`;
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium truncate ${
                      isCurrentUser ? 'text-indigo-500' : darkMode ? 'text-white' : 'text-gray-800'
                    }`}>
                      {entry.name}
                      {isCurrentUser && <span className="text-xs ml-1">(我)</span>}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <LeagueBadge tier={entry.tier} size="sm" animate={false} />
                    <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {entry.xp.toLocaleString()} XP
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {getRankChangeIcon(entry.change)}
                  <span className={`text-xs font-medium ${
                    entry.change > 0 ? 'text-green-500' : entry.change < 0 ? 'text-red-500' : 'text-text-muted'
                  }`}>
                    {entry.change > 0 ? `+${entry.change}` : entry.change === 0 ? '-' : entry.change}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default LeagueTable;

