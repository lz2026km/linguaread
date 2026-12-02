import React from 'react';

const TutorSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-control p-5 border border-gray-200 dark:border-gray-700 animate-pulse">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-14 w-14 bg-gray-200 dark:bg-gray-700 rounded-full" />
            <div className="flex-1">
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5" />
          </div>
          <div className="flex gap-2 mb-4">
            {[1, 2, 3].map(j => (
              <div key={j} className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-16" />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-20" />
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-24" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default TutorSkeleton;
