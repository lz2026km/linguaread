import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/useApp';
import { BookOpen } from 'lucide-react';

interface LoadingSequenceProps {
  isLoading: boolean;
  onComplete?: () => void;
  duration?: number;
  className?: string;
}

const LoadingSequence: React.FC<LoadingSequenceProps> = ({
  isLoading,
  onComplete,
  duration = 2000,
  className = '',
}) => {
  const { darkMode } = useApp();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'complete'>('loading');

  useEffect(() => {
    if (!isLoading) {
      setPhase('complete');
      onComplete?.();
      return;
    }

    setPhase('loading');
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.random() * 15 + 5;
        return Math.min(prev + increment, 100);
      });
    }, duration / 10);

    return () => clearInterval(interval);
  }, [isLoading, duration, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${
            darkMode ? 'bg-gray-900' : 'bg-white'
          } ${className}`}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16"
              >
                <div className="w-full h-full rounded-full border-4 border-indigo-500/20 border-t-indigo-500" />
              </motion.div>

              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-2xl"
                >
        <BookOpen className="w-10 h-10 mx-auto text-indigo-500" aria-hidden="true" />
                </motion.span>
              </div>
            </div>

            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={`text-2xl font-bold mb-2 ${
                darkMode ? 'text-white' : 'text-gray-800'
              }`}
            >
              LinguaRead
            </motion.h1>

            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={`text-sm mb-6 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}
            >
              让阅读成为习惯            </motion.p>

            <div className="w-48">
              <div className={`h-1.5 rounded-full overflow-hidden ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`text-xs text-center mt-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}
              >
                {progress < 100 ? '加载中..' : '准备完成'}
              </motion.p>
            </div>
          </motion.div>

          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-indigo-500/30 rounded-full"
              initial={{
                x: Math.random() * 400 - 200,
                y: Math.random() * 400 - 200,
                scale: 0,
              }}
              animate={{
                x: Math.random() * 400 - 200,
                y: Math.random() * 400 - 200,
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingSequence;

