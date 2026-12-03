import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Flame, Star, Trophy, Target, Zap, Calendar } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface StatsData {
  totalWords: number;
  articlesRead: number;
  quizzesCompleted: number;
  currentStreak: number;
  longestStreak: number;
  totalXp: number;
  level: number;
  studyMinutes: number;
}

interface ProfileStatsProps {
  stats: StatsData;
}

const ProfileStats: React.FC<ProfileStatsProps> = ({ stats }) => {
  const { darkMode } = useApp();

  const statItems = [
    { icon: BookOpen, label: '已读文章', value: stats.articlesRead, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { icon: Zap, label: '已学单词', value: stats.totalWords, color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-900/20' },
    { icon: Target, label: '完成测试', value: stats.quizzesCompleted, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
    { icon: Flame, label: '当前连续', value: `${stats.currentStreak}天`, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
    { icon: Trophy, label: '最长连续', value: `${stats.longestStreak}天`, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { icon: Star, label: '总经验值', value: stats.totalXp.toLocaleString(), color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { icon: Calendar, label: '学习时长', value: `${Math.floor(stats.studyMinutes / 60)}h`, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-900/20' },
    { icon: Star, label: '等级', value: `Lv.${stats.level}`, color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
  ];

  const xpToNext = (stats.level * 1000) - (stats.totalXp % 1000);
  const xpProgress = ((1000 - xpToNext) / 1000) * 100;

  return (
    <div className="space-y-4">
      <div className={`rounded-card p-4 border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-sm font-medium ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
            等级 {stats.level}
          </span>
          <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
            距下一级还需 {xpToNext} XP
          </span>
        </div>
        <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl p-3 text-center border ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
              }`}
            >
              <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${item.bg}`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {item.value}
              </div>
              <div className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                {item.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProfileStats;

