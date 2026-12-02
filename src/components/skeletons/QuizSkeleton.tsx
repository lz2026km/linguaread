import React from 'react';

const QuizSkeleton: React.FC = () => {
  return (
    <div className="space-y-4 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-control p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
        <div className="flex items-center justify-between mb-6">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/6" />
        </div>
        <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg mb-6" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-14 bg-gray-200 dark:bg-gray-700 rounded-lg" />
          ))}
        </div>
        <div className="flex justify-between mt-6">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-24" />
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-24" />
        </div>
      </div>
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-control p-4 border border-gray-200 dark:border-gray-700 animate-pulse">
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-3" />
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg mb-2" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
};

export default QuizSkeleton;
