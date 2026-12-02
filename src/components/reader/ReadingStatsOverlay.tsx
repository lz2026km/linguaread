import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';
import { BarChart3 } from 'lucide-react';
import EmojiIcon from '../ui/EmojiIcon';


interface ReadingStatsOverlayProps {
  totalWords: number;
  startTime: number;
  currentWordIndex: number;
  darkMode?: boolean;
}

export const ReadingStatsOverlay: React.FC<ReadingStatsOverlayProps> = ({
  totalWords,
  startTime,
  currentWordIndex,
  darkMode = false,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isExpanded, setIsExpanded] = useState(true);
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => {
    const elapsedSeconds = (currentTime - startTime) / 1000;
    const elapsedMinutes = elapsedSeconds / 60;
    
    const wordsRead = Math.max(0, currentWordIndex);
    const remainingWords = Math.max(0, totalWords - wordsRead);
    
    const wpm = elapsedMinutes > 0 ? Math.round(wordsRead / elapsedMinutes) : 0;
    
    const estimatedMinutesRemaining = wpm > 0 ? remainingWords / wpm : 0;
    const estimatedSecondsRemaining = Math.round(estimatedMinutesRemaining * 60);
    
    const formatTime = (seconds: number): string => {
      if (seconds < 60) return `${seconds}s`;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      if (mins < 60) return `${mins}m ${secs}s`;
      const hours = Math.floor(mins / 60);
      const remainingMins = mins % 60;
      return `${hours}h ${remainingMins}m`;
    };

    const formatElapsed = (seconds: number): string => {
      if (seconds < 60) return `${Math.round(seconds)}s`;
      const mins = Math.floor(seconds / 60);
      const secs = Math.round(seconds % 60);
      return `${mins}m ${secs}s`;
    };

    return {
      wpm,
      timeInSession: formatElapsed(elapsedSeconds),
      wordsRead,
      totalWords,
      estimatedTimeRemaining: formatTime(estimatedSecondsRemaining),
      percentComplete: totalWords > 0 ? Math.round((wordsRead / totalWords) * 100) : 0,
    };
  }, [currentTime, startTime, currentWordIndex, totalWords]);

  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className={`rounded-control shadow-2xl overflow-hidden min-w-[200px] ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}
          >
            {/* Header */}
            <div
              className={`flex items-center justify-between px-4 py-3 cursor-pointer ${
                darkMode ? 'bg-gray-750' : 'bg-gray-50'
              }`}
              onClick={() => setIsExpanded(false)}
            >
              <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                {t('reader.readingStats')}
              </h3>
              <Button variant="ghost"
                onClick={() => setIsExpanded(false)}
                className={`p-1 rounded-md transition-colors ${
                  darkMode ? 'hover:bg-gray-600 text-text-muted' : 'hover:bg-gray-200 text-text-muted'
                }`}
                aria-label={t('reader.collapseStats')}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            </div>

            {/* Progress Bar */}
            <div className={`px-4 pt-3 ${darkMode ? 'bg-gray-750' : 'bg-gray-50'}`}>
              <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.percentComplete}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className={`text-xs mt-1 mb-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                {stats.percentComplete}% {t('reader.complete')}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="px-4 pb-4 grid grid-cols-2 gap-3">
              <StatItem
                label={t('reader.wpm')}
                value={stats.wpm.toString()}
                icon="⚡"
                darkMode={darkMode}
              />
              <StatItem
                label={t('reader.timeInSession')}
                value={stats.timeInSession}
                icon="⏱️"
                darkMode={darkMode}
              />
              <StatItem
                label={t('reader.wordsRead')}
                value={`${stats.wordsRead.toLocaleString()} / ${stats.totalWords.toLocaleString()}`}
                icon="📖"
                darkMode={darkMode}
              />
              <StatItem
                label={t('reader.timeRemaining')}
                value={stats.estimatedTimeRemaining}
                icon="⏳"
                darkMode={darkMode}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed State */}
      {!isExpanded && (
        <motion.button
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={() => setIsExpanded(true)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-lg ${
            darkMode
              ? 'bg-gray-800 border border-gray-700 text-gray-200 hover:bg-gray-750'
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
          aria-label={t('reader.showStats')}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-sm font-medium">{stats.wpm} WPM</span>
        </motion.button>
      )}
    </div>
  );
};

interface StatItemProps {
  label: string;
  value: string;
  icon: string;
  darkMode: boolean;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, icon, darkMode }) => (
  <div className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
    <div className="flex items-center gap-1 mb-1">
      <EmojiIcon emoji={icon} size={14} className="text-sm" />
      <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{label}</span>
    </div>
    <p className={`text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{value}</p>
  </div>
);

export default ReadingStatsOverlay;