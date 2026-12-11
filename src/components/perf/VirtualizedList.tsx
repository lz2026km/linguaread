import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';

interface VirtualizedListProps<T> {
  items: T[];
  /** Fixed row height, or a function when rows can grow (e.g. expanded cards). */
  itemHeight: number | ((index: number) => number);
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
  onEndReached?: () => void;
  loading?: boolean;
  /** Stable identity for a row; defaults to the index for static lists. */
  getKey?: (item: T, index: number) => React.Key;
  /** Scrolls the row at this index into view when it changes. */
  scrollToIndex?: number;
}

/** First index whose offset range ends after `target` (binary search). */
function findIndexAtOffset(offsets: number[], target: number): number {
  let low = 0;
  let high = offsets.length - 2;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (offsets[mid + 1] <= target) low = mid + 1;
    else high = mid;
  }
  return low;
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
  getKey,
  scrollToIndex,
}: VirtualizedListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const offsets = useMemo(() => {
    const result = new Array<number>(items.length + 1);
    result[0] = 0;
    for (let i = 0; i < items.length; i++) {
      const height = typeof itemHeight === 'function' ? itemHeight(i) : itemHeight;
      result[i + 1] = result[i] + Math.max(0, height);
    }
    return result;
  }, [items.length, itemHeight]);

  const totalHeight = offsets[items.length] ?? 0;

  const startIndex = Math.max(0, findIndexAtOffset(offsets, scrollTop) - overscan);
  const endIndex = Math.min(
    items.length - 1,
    findIndexAtOffset(offsets, scrollTop + containerHeight) + overscan
  );

  const visibleItems = useMemo(() => {
    return items.slice(startIndex, endIndex + 1).map((item, i) => ({
      item,
      index: startIndex + i,
    }));
  }, [items, startIndex, endIndex]);

  // Keep deep links working: bring a requested row into view when it changes.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || scrollToIndex == null || items.length === 0) return;
    const index = Math.max(0, Math.min(scrollToIndex, items.length - 1));
    const top = offsets[index];
    if (top === undefined) return;
    // Already visible (e.g. re-run after a row was measured/expanded): don't jump.
    if (top >= container.scrollTop && top < container.scrollTop + container.clientHeight) return;
    container.scrollTop = Math.max(0, top - 8);
  }, [scrollToIndex, offsets, items.length]);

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
            key={getKey ? getKey(item, index) : index}
            style={{
              position: 'absolute',
              top: offsets[index],
              left: 0,
              right: 0,
              height: offsets[index + 1] - offsets[index],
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

// eslint-disable-next-line react-refresh/only-export-components -- Pure helper kept here for compatibility: six pages and one test import it from this path, so moving it would break call sites outside this workstream; HMR of the component is unaffected.
export function shouldVirtualize(
  itemCount: number,
  itemHeight: number,
  containerHeight: number
): boolean {
  if (itemCount <= VIRTUALIZATION_THRESHOLD || itemHeight <= 0 || containerHeight <= 0) return false;
  return itemCount * itemHeight > containerHeight * 1.5;
}
