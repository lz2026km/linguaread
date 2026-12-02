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

export const TutorProfileSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="relative h-48 bg-gradient-to-br from-indigo-500 to-violet-600">
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-16 relative z-10">
        <div className="flex flex-col items-center">
          <Skeleton className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-900" />
          <Skeleton className="w-32 h-6 mt-4 rounded" />
          <Skeleton className="w-20 h-4 mt-2 rounded" />
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-control p-4 text-center border border-gray-100 dark:border-gray-700">
              <Skeleton className="w-8 h-8 mx-auto mb-2 rounded-full" />
              <Skeleton className="w-16 h-4 mx-auto mb-1" />
              <Skeleton className="w-12 h-3 mx-auto" />
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <Skeleton className="w-full h-32 rounded-card" />
          <Skeleton className="w-full h-20 rounded-card" />
        </div>

        <div className="mt-6 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-control border border-gray-100 dark:border-gray-700">
              <Skeleton className="w-10 h-10 rounded-control" />
              <Skeleton className="flex-1 h-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TutorProfileSkeleton;
