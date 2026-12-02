import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface XpToastProps {
  amount: number;
  source: string;
  show: boolean;
  onComplete: () => void;
}

const SOURCE_LABELS: Record<string, string> = {
  readArticle: 'Read Article',
  completeQuiz: 'Complete Quiz',
  addWord: 'Add Word',
  checkIn: 'Daily Check-in',
  perfectQuiz: 'Perfect Quiz',
  streakBonus: 'Streak Bonus',
  studyMinute: 'Study Time',
};

export default function XpToast({ amount, source, show, onComplete }: XpToastProps) {
  const label = SOURCE_LABELS[source] ?? source;

  const handleDismiss = useCallback(() => {
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (show) {
      const timer = setTimeout(handleDismiss, 2000);
      return () => clearTimeout(timer);
    }
  }, [show, handleDismiss]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed top-4 right-4 z-50"
        >
          <div
            onClick={handleDismiss}
            className="flex items-center gap-3 rounded-control bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 shadow-lg shadow-amber-500/30 cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
              <span className="text-sm font-bold text-white">+{amount}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">+{amount} XP</span>
              <span className="text-xs text-white">{label}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
