import React, { useState, useRef, useCallback, useMemo } from 'react';

interface VirtualizedListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
  onEndReached?: () => void;
  loading?: boolean;
}

function VirtualizedList<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  overscan = 3,
  className = '',
  onEndReached,
  loading = false,
}: VirtualizedListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalHeight = items.length * itemHeight;

  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    items.length - 1,
    Math.floor((scrollTop + containerHeight) / itemHeight) + overscan
  );

  const visibleItems = useMemo(() => {
    return items.slice(startIndex, endIndex + 1).map((item, i) => ({
      item,
      index: startIndex + i,
    }));
  }, [items, startIndex, endIndex]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    setScrollTop(target.scrollTop);

    if (onEndReached) {
      const { scrollHeight, scrollTop: st, clientHeight } = target;
      if (scrollHeight - st - clientHeight < 100) {
        onEndReached();
      }
    }
  }, [onEndReached]);

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {visibleItems.map(({ item, index }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: index * itemHeight,
              left: 0,
              right: 0,
              height: itemHeight,
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
      {loading && (
        <div className="flex items-center justify-center py-4 text-text-muted">
          Loading...
        </div>
      )}
    </div>
  );
}

export default VirtualizedList;

/**
 * Adoption helper: choose virtualization only when the list is long enough for
 * it to pay off. Pages can call this before switching to <VirtualizedList />.
 */
export const VIRTUALIZATION_THRESHOLD = 40;

export function shouldVirtualize(
  itemCount: number,
  itemHeight: number,
  containerHeight: number
): boolean {
  if (itemCount <= VIRTUALIZATION_THRESHOLD || itemHeight <= 0 || containerHeight <= 0) return false;
  return itemCount * itemHeight > containerHeight * 1.5;
}
