import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Flame, BookOpen, GraduationCap, Clock } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface HeroBannerProps {
  streak: number;
  articlesRead: number;
  wordsLearned: number;
  studyMinutes: number;
}

const getGreeting = (lang: string): string => {
  const hour = new Date().getHours();
  if (lang === 'zh-CN') {
    if (hour < 12) return '早上好';
    if (hour < 18) return '下午好';
    return '晚上好';
  }
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

const getFormattedDate = (lang: string): string => {
  const now = new Date();
  if (lang === 'zh-CN') {
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 星期${weekdays[now.getDay()]}`;
  }
  return now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const HeroBanner: React.FC<HeroBannerProps> = ({
  streak,
  articlesRead,
  wordsLearned,
  studyMinutes,
}) => {
  const { t, i18n } = useTranslation();
  const { darkMode } = useApp();
  const lang = i18n.language;

  const greeting = useMemo(() => getGreeting(lang), [lang]);
  const formattedDate = useMemo(() => getFormattedDate(lang), [lang]);

  const stats = useMemo(() => [
    { icon: BookOpen, value: articlesRead, label: t('home.articlesRead') },
    { icon: GraduationCap, value: wordsLearned, label: t('home.wordsLearned') },
    { icon: Clock, value: `${studyMinutes}m`, label: t('home.readingTime') },
  ], [articlesRead, wordsLearned, studyMinutes, t]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl p-5 sm:p-6"
    >
      <div
        className={`absolute inset-0 ${
          darkMode
            ? 'bg-gradient-to-br from-indigo-900 via-violet-900 to-slate-900'
            : 'bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500'
        }`}
      />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute right-1/4 top-1/3 w-20 h-20 bg-white/5 rounded-full blur-lg" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              {greeting}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-white/70 text-sm mt-1"
            >
              {formattedDate}
            </motion.p>
          </div>

          {streak > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 self-start"
            >
              <Flame className="w-4 h-4 text-orange-300" />
              <span className="text-white font-semibold text-sm">
                {streak} {t('home.streak')}
              </span>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="grid grid-cols-3 gap-3"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + idx * 0.1, duration: 0.3 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 text-center"
            >
              <stat.icon className="w-4 h-4 text-white/70 mx-auto mb-1" />
              <div className="text-white font-bold text-lg leading-tight">{stat.value}</div>
              <div className="text-white/60 text-xs mt-0.5 truncate">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroBanner;

