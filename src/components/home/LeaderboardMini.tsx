import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, ChevronRight, Medal } from 'lucide-react';
import { useApp } from '../../context/useApp';
import Button from '../ui/Button';


interface LeaderboardUser {
  rank: number;
  name: string;
  score: number;
  avatar?: string;
}

interface LeaderboardMiniProps {
  users: LeaderboardUser[];
}

const RANK_STYLES: Record<number, { bg: string; border: string; icon: string }> = {
  1: {
    bg: 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20',
    border: 'border-yellow-200 dark:border-yellow-700/50',
    icon: '🥇',
  },
  2: {
    bg: 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50',
    border: 'border-gray-200 dark:border-gray-600/50',
    icon: '🥈',
  },
  3: {
    bg: 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20',
    border: 'border-orange-200 dark:border-orange-700/50',
    icon: '🥉',
  },
};

const getAvatarColor = (name: string): string => {
  const colors = [
    'from-indigo-400 to-indigo-500',
    'from-green-400 to-emerald-500',
    'from-violet-400 to-pink-500',
    'from-cyan-400 to-indigo-500',
    'from-amber-400 to-orange-500',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

const LeaderboardMini: React.FC<LeaderboardMiniProps> = ({ users }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const lang = i18n.language;

  const handleViewAll = () => {
    navigate('/stats');
  };

  if (!users || users.length === 0) {
    return null;
  }

  const displayUsers = users.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className={`rounded-card overflow-hidden border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      } shadow-e1`}
    >
      <div className={`px-4 py-3 flex items-center justify-between border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-100'
      }`}>
        <div className="flex items-center gap-2">
          <Trophy className={`w-4 h-4 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
          <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {lang === 'zh-CN' ? '排行榜' : 'Leaderboard'}
          </h3>
        </div>
        <Button variant="ghost"
          onClick={handleViewAll}
          className={`flex items-center gap-0.5 text-xs font-medium transition-colors ${
            darkMode
              ? 'text-indigo-400 hover:text-indigo-300'
              : 'text-indigo-600 hover:text-indigo-700'
          }`}
        >
          {lang === 'zh-CN' ? '查看全部' : 'View All'}
          <ChevronRight className="w-3.5 h-3.5" />
        </Button>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
        {displayUsers.map((user, idx) => {
          const rankStyle = RANK_STYLES[user.rank];
          const isTop3 = user.rank <= 3;

          return (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + idx * 0.05 }}
              className={`flex items-center gap-3 px-4 py-2.5 transition-colors ${
                rankStyle
                  ? rankStyle.bg
                  : darkMode
                    ? 'hover:bg-gray-750'
                    : 'hover:bg-gray-50'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                isTop3 ? '' : darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-100 text-gray-600'
              }`}>
                {isTop3 ? (
                  <span className="text-base">{rankStyle?.icon}</span>
                ) : (
                  user.rank
                )}
              </div>

              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(user.name)} flex items-center justify-center flex-shrink-0`}>
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-white text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${
                  darkMode ? 'text-gray-100' : 'text-gray-800'
                }`}>
                  {user.name}
                </p>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <Medal className={`w-3.5 h-3.5 ${isTop3 ? 'text-amber-500' : darkMode ? 'text-text-muted' : 'text-text-muted'}`} />
                <span className={`text-sm font-bold ${
                  isTop3
                    ? 'text-amber-600 dark:text-amber-400'
                    : darkMode ? 'text-text-muted' : 'text-gray-600'
                }`}>
                  {user.score.toLocaleString()}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default LeaderboardMini;

