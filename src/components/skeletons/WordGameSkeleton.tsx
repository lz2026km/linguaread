import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
  className?: string;
  animate?: boolean;
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '', animate = true }) => {
  return (
    <div
      className={`bg-gray-200 dark:bg-gray-700 rounded ${animate ? 'animate-pulse' : ''} ${className}`}
    />
  );
};

export const WordGameSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <div className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3 max-w-3xl mx-auto">
          <Skeleton className="w-10 h-10 rounded-control" />
          <Skeleton className="w-24 h-6 rounded" />
          <Skeleton className="w-10 h-10 rounded-control" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="grid grid-cols-4 gap-3 w-full max-w-sm mb-8">
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <Skeleton className="aspect-square rounded-control" />
            </motion.div>
          ))}
        </div>

        <Skeleton className="w-48 h-12 rounded-control mb-4" />

        <div className="flex gap-3">
          <Skeleton className="w-20 h-10 rounded-control" />
          <Skeleton className="w-20 h-10 rounded-control" />
          <Skeleton className="w-20 h-10 rounded-control" />
        </div>
      </div>
    </div>
  );
};

export default WordGameSkeleton;
