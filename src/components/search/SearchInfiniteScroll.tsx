import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface SearchInfiniteScrollProps {
  items: React.ReactNode[];
  loadMore: () => Promise<void>;
  hasMore: boolean;
  loading: boolean;
  threshold?: number;
}

const SearchInfiniteScroll: React.FC<SearchInfiniteScrollProps> = ({
  items,
  loadMore,
  hasMore,
  loading,
  threshold = 300,
}) => {
  const { darkMode } = useApp();
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { rootMargin: `${threshold}px` }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loading, loadMore, threshold]);

  return (
    <div>
      {items.map((item, index) => (
        <div key={index} className="mb-3">
          {item}
        </div>
      ))}

      <div ref={sentinelRef} className="h-1" />

      {loading && (
        <div className="flex justify-center py-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Loader2 className={`w-6 h-6 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
          </motion.div>
        </div>
      )}

      {!hasMore && items.length > 0 && (
        <p className={`text-center text-sm py-4 ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
          No more results
        </p>
      )}
    </div>
  );
};

export default SearchInfiniteScroll;

