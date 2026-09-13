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

export const ArticleReaderSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="sticky top-0 z-40 border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3 max-w-3xl mx-auto">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <div className="flex items-center gap-2">
            <Skeleton className="w-8 h-8 rounded-lg" />
            <Skeleton className="w-8 h-8 rounded-lg" />
            <Skeleton className="w-8 h-8 rounded-lg" />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <Skeleton className="w-20 h-6 rounded-full mb-4" />
        <Skeleton className="w-full h-8 mb-2" />
        <Skeleton className="w-3/4 h-8 mb-4" />

        <div className="flex items-center gap-4 mb-6">
          <Skeleton className="w-8 h-8 rounded-full" />
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-16 h-4" />
          <Skeleton className="w-12 h-4" />
        </div>

        <Skeleton className="w-full h-48 sm:h-64 rounded-2xl mb-8" />

        <div className="space-y-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton
              key={i}
              className={`h-4 ${i % 3 === 0 ? 'w-full' : i % 3 === 1 ? 'w-5/6' : 'w-4/6'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ExamRunnerSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3 max-w-3xl mx-auto">
          <Skeleton className="w-10 h-10 rounded-xl" />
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

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <Skeleton className="w-full h-6 mb-4" />
          <Skeleton className="w-3/4 h-6 mb-6" />

          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
                <Skeleton className="w-6 h-6 rounded-full" />
                <Skeleton className="flex-1 h-4" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <Skeleton className="w-24 h-10 rounded-xl" />
          <Skeleton className="w-24 h-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export const TutorProfileSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="relative h-48 bg-gradient-to-br from-indigo-500 to-purple-600">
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
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center border border-gray-100 dark:border-gray-700">
              <Skeleton className="w-8 h-8 mx-auto mb-2 rounded-full" />
              <Skeleton className="w-16 h-4 mx-auto mb-1" />
              <Skeleton className="w-12 h-3 mx-auto" />
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <Skeleton className="w-full h-32 rounded-2xl" />
          <Skeleton className="w-full h-20 rounded-2xl" />
        </div>

        <div className="mt-6 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <Skeleton className="flex-1 h-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const WordGameSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <div className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3 max-w-3xl mx-auto">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <Skeleton className="w-24 h-6 rounded" />
          <Skeleton className="w-10 h-10 rounded-xl" />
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
              <Skeleton className="aspect-square rounded-xl" />
            </motion.div>
          ))}
        </div>

        <Skeleton className="w-48 h-12 rounded-xl mb-4" />

        <div className="flex gap-3">
          <Skeleton className="w-20 h-10 rounded-xl" />
          <Skeleton className="w-20 h-10 rounded-xl" />
          <Skeleton className="w-20 h-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export const SettingsSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg">
        <div className="flex items-center gap-3 px-4 py-3 max-w-3xl mx-auto">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <Skeleton className="w-24 h-6 rounded" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-4">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-20 h-10 rounded-full flex-shrink-0" />
          ))}
        </div>

        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-xl" />
                  <div>
                    <Skeleton className="w-24 h-4 mb-2" />
                    <Skeleton className="w-16 h-3" />
                  </div>
                </div>
                <Skeleton className="w-11 h-6 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
