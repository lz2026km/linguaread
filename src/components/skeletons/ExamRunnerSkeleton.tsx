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

export const ExamRunnerSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3 max-w-3xl mx-auto">
          <Skeleton className="w-10 h-10 rounded-control" />
          <Skeleton className="w-32 h-6 rounded" />
          <Skeleton className="w-20 h-8 rounded-lg" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-16 h-4" />
        </div>

        <Skeleton className="h-2 rounded-full mb-6" />

        <div className="bg-white dark:bg-gray-800 rounded-card p-6 shadow-e1 border border-gray-100 dark:border-gray-700">
          <Skeleton className="w-full h-6 mb-4" />
          <Skeleton className="w-3/4 h-6 mb-6" />

          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-control border border-gray-200 dark:border-gray-700">
                <Skeleton className="w-6 h-6 rounded-full" />
                <Skeleton className="flex-1 h-4" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <Skeleton className="w-24 h-10 rounded-control" />
          <Skeleton className="w-24 h-10 rounded-control" />
        </div>
      </div>
    </div>
  );
};

export default ExamRunnerSkeleton;
