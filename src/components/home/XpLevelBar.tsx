import React, { useId, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trophy, Zap } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface XpLevelBarProps {
  xp: number;
  level: number;
  xpToNext: number;
}

const getLevelTitle = (level: number, lang: string): string => {
  if (lang === 'zh-CN') {
    if (level >= 50) return '英语大师';
    if (level >= 40) return '学业精英';
    if (level >= 30) return '阅读达人';
    if (level >= 20) return '进步之星';
    if (level >= 10) return '学习新秀';
    return '初学者';
  }
  if (level >= 50) return 'English Master';
  if (level >= 40) return 'Academic Elite';
  if (level >= 30) return 'Reading Pro';
  if (level >= 20) return 'Rising Star';
  if (level >= 10) return 'Learner';
  return 'Beginner';
};

const getLevelColor = (level: number): { from: string; to: string; text: string } => {
  if (level >= 50) return { from: 'var(--color-warning)', to: 'var(--color-danger)', text: 'from-yellow-400 to-red-500' };
  if (level >= 40) return { from: 'var(--brand-violet)', to: 'var(--chart-pink)', text: 'from-violet-400 to-pink-500' };
  if (level >= 30) return { from: 'var(--brand-indigo)', to: 'var(--brand-violet)', text: 'from-indigo-400 to-violet-500' };
  if (level >= 20) return { from: 'var(--color-success)', to: 'var(--brand-indigo)', text: 'from-green-400 to-indigo-500' };
  if (level >= 10) return { from: 'var(--chart-cyan)', to: 'var(--color-success)', text: 'from-cyan-400 to-green-500' };
  return { from: 'var(--chart-axis)', to: 'var(--chart-axis)', text: 'from-slate-400 to-slate-500' };
};

const XpLevelBar: React.FC<XpLevelBarProps> = ({ xp, level, xpToNext }) => {
  const { i18n } = useTranslation();
  const { darkMode } = useApp();
  const lang = i18n.language;

  const safeXpToNext = Math.max(xpToNext, 1);
  const progress = Math.min(xp / safeXpToNext, 1);
  const percentage = Math.round(progress * 100);
  const remaining = Math.max(safeXpToNext - xp, 0);

  const levelTitle = useMemo(() => getLevelTitle(level, lang), [level, lang]);
  const levelColor = useMemo(() => getLevelColor(level), [level]);
  const progressId = useId();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`p-4 rounded-card ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      } shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${levelColor.text} flex items-center justify-center`}>
            <Trophy className="w-4 h-4 text-white" />
          </div>
          <div>
            <p id={`${progressId}-label`} className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {lang === 'zh-CN' ? '等级' : 'Level'} {level}
            </p>
            <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {levelTitle}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {xp.toLocaleString()}
          </span>
          <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            XP
          </span>
        </div>
      </div>

      <div className="relative">
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
          aria-labelledby={`${progressId}-label`}
          className={`h-2.5 rounded-full overflow-hidden ${
            darkMode ? 'bg-gray-700' : 'bg-gray-100'
          }`}
        >
          <motion.div
            className="h-full rounded-full relative overflow-hidden"
            initial={{ width: '0%' }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, ${levelColor.from}, ${levelColor.to})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-[shimmer_2s_ease-in-out_infinite]" />
          </motion.div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          {xp.toLocaleString()} / {xpToNext.toLocaleString()} XP
        </span>
        <span className={`text-xs font-medium ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          {remaining.toLocaleString()} XP {lang === 'zh-CN' ? '到下一级' : 'to next level'}
        </span>
      </div>
    </motion.div>
  );
};

export default XpLevelBar;

