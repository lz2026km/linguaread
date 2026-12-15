import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Target, RotateCcw, X, PartyPopper } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ReviewSessionProps {
  cardsReviewed: number;
  accuracy: number;
  avgRating: string;
  totalTime: number;
  onContinue: () => void;
  onStop: () => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

function getMessageKey(accuracy: number): string {
  if (accuracy >= 90) return 'flashcardUi.msgOutstanding';
  if (accuracy >= 70) return 'flashcardUi.msgGreat';
  if (accuracy >= 50) return 'flashcardUi.msgGood';
  return 'flashcardUi.msgKeep';
}

const ReviewSession: React.FC<ReviewSessionProps> = ({
  cardsReviewed,
  accuracy,
  avgRating,
  totalTime,
  onContinue,
  onStop,
}) => {
  const { t } = useTranslation();
  const [animatedAccuracy, setAnimatedAccuracy] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedAccuracy(Math.round(eased * accuracy));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [accuracy]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-card shadow-lg p-6 mb-6"
    >
      <div className="text-center mb-6">
        <PartyPopper className="w-14 h-14 mx-auto mb-3 text-indigo-500" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          {t('flashcardUi.sessionComplete', 'Session Complete!')}
        </h2>
        <p className="text-text-muted mt-1">
          {t(getMessageKey(accuracy))}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-control">
          <Target className="mx-auto text-indigo-600 mb-1" size={20} />
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{cardsReviewed}</p>
          <p className="text-xs text-text-muted">{t('flashcardUi.cards', 'Cards')}</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-control">
          <Trophy className="mx-auto text-green-600 mb-1" size={20} />
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{animatedAccuracy}%</p>
          <p className="text-xs text-text-muted">{t('flashcardUi.accuracy', 'Accuracy')}</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-control">
          <Clock className="mx-auto text-indigo-600 mb-1" size={20} />
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{formatTime(totalTime)}</p>
          <p className="text-xs text-text-muted">{t('flashcardUi.time', 'Time')}</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-control">
          <p className="text-2xl font-bold text-indigo-600">{avgRating}</p>
          <p className="text-xs text-text-muted">{t('flashcardUi.avgRating', 'Avg Rating')}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <motion.button
          onClick={onContinue}
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-control font-medium hover:bg-indigo-700 transition-colors"
          whileTap={{ scale: 0.97 }}
        >
          <RotateCcw size={18} /> {t('flashcardUi.continue', 'Continue')}
        </motion.button>
        <motion.button
          onClick={onStop}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted py-3 rounded-control font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          whileTap={{ scale: 0.97 }}
        >
          <X size={18} /> {t('flashcardUi.stop', 'Stop')}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ReviewSession;
