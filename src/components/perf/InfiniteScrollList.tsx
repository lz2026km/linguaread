import React, { useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface InfiniteScrollListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T, index: number) => string;
  loadMore?: () => Promise<void> | void;
  hasMore?: boolean;
  loading?: boolean;
  threshold?: number;
  className?: string;
  loadingComponent?: ReactNode;
  emptyComponent?: ReactNode;
  endComponent?: ReactNode;
}

export default function InfiniteScrollList<T>({
  items,
  renderItem,
  keyExtractor,
  loadMore,
  hasMore = true,
  loading = false,
  threshold = 200,
  className = '',
  loadingComponent,
  emptyComponent,
  endComponent,
}: InfiniteScrollListProps<T>) {
  const { t } = useTranslation();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleLoadMore = useCallback(async () => {
    if (!loadMore || !hasMore || isLoadingMore || loading) return;
    setIsLoadingMore(true);
    try {
      await loadMore();
    } finally {
      setIsLoadingMore(false);
    }
  }, [loadMore, hasMore, isLoadingMore, loading]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          handleLoadMore();
        }
      },
      { rootMargin: `${threshold}px` }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleLoadMore, threshold]);

  if (items.length === 0 && !loading) {
    return (
      <div className={`flex items-center justify-center py-16 text-text-muted ${className}`}>
        {emptyComponent || <p>{t('miscUi.noItems', 'No items to display')}</p>}
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={keyExtractor(item, index)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
          >
            {renderItem(item, index)}
          </motion.div>
        ))}
      </div>

      <div ref={sentinelRef} className="h-1" />

      {(loading || isLoadingMore) && (
        <div className="flex items-center justify-center py-8">
          {loadingComponent || (
            <div className="flex items-center gap-2 text-text-muted">
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">{t('miscUi.loadingMore', 'Loading more...')}</span>
            </div>
          )}
        </div>
      )}

      {!hasMore && items.length > 0 && (
        <div className="text-center py-8">
          {endComponent || (
            <p className="text-text-muted text-sm">{t('miscUi.reachedEnd', "You've reached the end")}</p>
          )}
        </div>
      )}
    </div>
  );
}
