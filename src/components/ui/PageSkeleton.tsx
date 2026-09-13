import React from 'react';

interface PageSkeletonProps {
  rows?: number;
  hasHeader?: boolean;
}

/** Full page skeleton layout for page-level loading states. */
const PageSkeleton: React.FC<PageSkeletonProps> = ({ rows = 4, hasHeader = true }) => {
  return (
    <div className="space-y-6 p-6">
      {hasHeader && (
        <div className="space-y-3">
          <div className="h-8 w-48 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-72 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      )}
      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="h-10 w-10 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageSkeleton;
