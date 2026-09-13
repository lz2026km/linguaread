import React from 'react';
import Skeleton from '../Skeleton';

const ArticleCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Skeleton className="w-8 h-8 rounded-lg" variant="rectangular" />
            <Skeleton className="w-12 h-5 rounded-full" />
          </div>
        </div>

        <Skeleton className="h-5 w-3/4 mb-2" />
        <Skeleton className="h-4 w-1/2 mb-3" />
        <Skeleton className="h-3 w-1/3 mb-4" />

        <div className="flex items-center space-x-4">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>

      <div className="px-4 sm:px-5 py-2 sm:py-3 bg-gray-50 flex items-center justify-between">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-4 w-4 rounded" />
      </div>
    </div>
  );
};

export default ArticleCardSkeleton;
