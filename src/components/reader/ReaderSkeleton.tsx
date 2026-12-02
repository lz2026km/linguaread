import React from 'react';
import Skeleton from '../skeletons/Skeleton';

interface ReaderSkeletonProps {
  darkMode?: boolean;
}

/** Content-shaped loading placeholder for the article reader. */
const ReaderSkeleton: React.FC<ReaderSkeletonProps> = ({ darkMode = false }) => {
  const bar = darkMode ? '!bg-gray-700' : '';
  return (
    <div
      className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
      role="status"
      aria-label="正在加载文章"
    >
      <div className={`h-14 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <Skeleton className={`h-5 w-32 m-4 ${bar}`} />
      </div>
      <div className="mx-auto max-w-3xl px-4 pt-24 pb-10">
        <div className="relative">
          <span className="sr-only">正在加载文章...</span>
        </div>
        <Skeleton className={`mx-auto h-7 w-2/3 ${bar}`} />
        <Skeleton className={`mx-auto mt-3 h-4 w-1/3 ${bar}`} />
        <div aria-hidden="true" className="mt-10 space-y-4">
          <Skeleton className={`h-4 w-full ${bar}`} />
          <Skeleton className={`h-4 w-11/12 ${bar}`} />
          <Skeleton className={`h-4 w-4/5 ${bar}`} />
          <Skeleton className={`h-4 w-full ${bar}`} />
          <Skeleton className={`h-4 w-3/4 ${bar}`} />
          <div className="py-3" />
          <Skeleton className={`h-4 w-full ${bar}`} />
          <Skeleton className={`h-4 w-5/6 ${bar}`} />
          <Skeleton className={`h-4 w-2/3 ${bar}`} />
        </div>
      </div>
    </div>
  );
};

export default ReaderSkeleton;
