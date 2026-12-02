import React from 'react';

const ChartSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-control p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-20" />
      </div>
      <div className="h-64 flex items-end gap-2 px-2">
        {[40, 65, 45, 80, 55, 70, 60, 50, 75, 85, 45, 60].map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-t"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="flex justify-between mt-2 px-2">
        {['', '', '', '', '', ''].map((_, i) => (
          <div key={i} className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-8" />
        ))}
      </div>
    </div>
  );
};

export default ChartSkeleton;
