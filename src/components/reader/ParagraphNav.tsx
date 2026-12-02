import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import Button from '../ui/Button';


interface ParagraphNavProps {
  totalParagraphs: number;
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export const ParagraphNav: React.FC<ParagraphNavProps> = ({
  totalParagraphs,
  currentIndex,
  onNavigate,
}) => {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [showShortcuts, setShowShortcuts] = useState(false);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          onNavigate(Math.max(0, currentIndex - 1));
          break;
        case 'ArrowRight':
          event.preventDefault();
          onNavigate(Math.min(totalParagraphs - 1, currentIndex + 1));
          break;
        case 'PageUp':
          event.preventDefault();
          onNavigate(Math.max(0, currentIndex - 5));
          break;
        case 'PageDown':
          event.preventDefault();
          onNavigate(Math.min(totalParagraphs - 1, currentIndex + 5));
          break;
        case 'Home':
          event.preventDefault();
          onNavigate(0);
          break;
        case 'End':
          event.preventDefault();
          onNavigate(totalParagraphs - 1);
          break;
      }
    },
    [currentIndex, totalParagraphs, onNavigate]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const progressPercentage = totalParagraphs > 0
    ? ((currentIndex + 1) / totalParagraphs) * 100
    : 0;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Navigation Bar */}
      <div className="flex items-center gap-4 p-3 bg-white dark:bg-gray-800 rounded-control shadow-lg border border-gray-200 dark:border-gray-700">
        {/* Previous Button */}
        <Button variant="ghost"
          onClick={() => onNavigate(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={t('reader.previousParagraph')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Button>

        {/* Progress and Counter */}
        <div className="flex flex-col items-center min-w-[120px]">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {currentIndex + 1}
            </span>
            <span className="text-sm text-text-muted">/</span>
            <span className="text-sm text-text-muted">{totalParagraphs}</span>
          </div>
          <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-500 rounded-full"
              initial={prefersReducedMotion ? false : { width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            />
          </div>
        </div>

        {/* Next Button */}
        <Button variant="ghost"
          onClick={() => onNavigate(Math.min(totalParagraphs - 1, currentIndex + 1))}
          disabled={currentIndex === totalParagraphs - 1}
          className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={t('reader.nextParagraph')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Button>

        <div className="w-px h-6 bg-gray-200 dark:bg-gray-600" />

        {/* Shortcuts Help */}
        <Button variant="ghost"
          onClick={() => setShowShortcuts(!showShortcuts)}
          className="p-2 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={t('reader.keyboardShortcuts')}
        >
          <svg className="w-5 h-5 text-gray-600 dark:text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </Button>
      </div>

      {/* Keyboard Shortcuts Overlay */}
      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="p-4 bg-white dark:bg-gray-800 rounded-control shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
              {t('reader.keyboardShortcuts')}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <ShortcutItem key_="←" action={t('reader.previousParagraph')} />
              <ShortcutItem key_="→" action={t('reader.nextParagraph')} />
              <ShortcutItem key_="Page Up" action={t('reader.jumpBack5')} />
              <ShortcutItem key_="Page Down" action={t('reader.jumpForward5')} />
              <ShortcutItem key_="Home" action={t('reader.goToStart')} />
              <ShortcutItem key_="End" action={t('reader.goToEnd')} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface ShortcutItemProps {
  key_: string;
  action: string;
}

const ShortcutItem: React.FC<ShortcutItemProps> = ({ key_, action }) => (
  <div className="flex items-center gap-2">
    <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs font-mono text-gray-600 dark:text-text-muted border border-gray-200 dark:border-gray-600">
      {key_}
    </kbd>
    <span className="text-gray-600 dark:text-text-muted">{action}</span>
  </div>
);

export default ParagraphNav;