import React from 'react';
import { motion } from 'framer-motion';
import { PartyPopper } from 'lucide-react';

const ReadyStep: React.FC = () => {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="text-6xl mb-6"
      >
      <PartyPopper className="w-12 h-12 mx-auto text-indigo-500" aria-hidden="true" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl font-bold text-gray-800 dark:text-white mb-2"
      >
        You&apos;re all set!
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-text-muted mb-8"
      >
        Welcome to LinguaRead! Let&apos;s begin your English learning journey.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col items-center gap-3 text-sm text-gray-600 dark:text-text-muted"
      >
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center text-xs">✓</span>
          Personalized content ready
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center text-xs">✓</span>
          Study schedule set
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center text-xs">✓</span>
          Ready to learn
        </div>
      </motion.div>
    </div>
  );
};

export default ReadyStep;
