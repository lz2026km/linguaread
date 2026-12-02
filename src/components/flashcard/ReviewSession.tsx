import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Target, RotateCcw, X } from 'lucide-react';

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

function getMessage(accuracy: number): string {
  if (accuracy >= 90) return 'Outstanding performance!';
  if (accuracy >= 70) return 'Great job! Keep it up!';
  if (accuracy >= 50) return 'Good effort! Practice makes perfect.';
  return 'Keep practicing, you\'re improving!';
}

const ReviewSession: React.FC<ReviewSessionProps> = ({
  cardsReviewed,
  accuracy,
  avgRating,
  totalTime,
  onContinue,
  onStop,
}) => {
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
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6"
    >
      <div className="text-center mb-6">
        <div className="text-5xl mb-3">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Session Complete!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {getMessage(accuracy)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <Target className="mx-auto text-indigo-600 mb-1" size={20} />
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{cardsReviewed}</p>
          <p className="text-xs text-gray-500">Cards</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <Trophy className="mx-auto text-green-600 mb-1" size={20} />
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{animatedAccuracy}%</p>
          <p className="text-xs text-gray-500">Accuracy</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <Clock className="mx-auto text-indigo-600 mb-1" size={20} />
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{formatTime(totalTime)}</p>
          <p className="text-xs text-gray-500">Time</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <p className="text-2xl font-bold text-indigo-600">{avgRating}</p>
          <p className="text-xs text-gray-500">Avg Rating</p>
        </div>
      </div>

      <div className="flex gap-3">
        <motion.button
          onClick={onContinue}
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
          whileTap={{ scale: 0.97 }}
        >
          <RotateCcw size={18} /> Continue
        </motion.button>
        <motion.button
          onClick={onStop}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          whileTap={{ scale: 0.97 }}
        >
          <X size={18} /> Stop
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ReviewSession;
