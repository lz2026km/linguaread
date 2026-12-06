import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import VirtualizedList from './VirtualizedList';

interface VirtualGridProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  /** Smallest card width before the grid drops to fewer columns. */
  minColumnWidth?: number;
  /** Height of one row (card height + gap), or a function for expanding rows. */
  rowHeight: number | ((rowIndex: number, row: T[]) => number);
  gap?: number;
  /** Height of the scroll viewport; defaults to a viewport-derived value. */
  containerHeight?: number;
  overscan?: number;
  getKey?: (item: T, index: number) => React.Key;
  /** Scrolls the item at this index into view when it changes (deep links). */
  scrollToIndex?: number;
  className?: string;
  rowClassName?: string;
}

/**
 * Responsive, row-based virtual grid built on VirtualizedList. Only the rows
 * inside (plus overscan) the scroll viewport are mounted, so 1,000+ item pages
 * stay responsive while keeping the multi-column card layout.
 */
function VirtualGrid<T>({
  items,
  renderItem,
  minColumnWidth = 280,
  rowHeight,
  gap = 12,
  containerHeight,
  overscan = 2,
  getKey,
  scrollToIndex,
  className = '',
  rowClassName = '',
}: VirtualGridProps<T>) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;
    const update = () => setWidth(node.clientWidth);
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const columns = Math.max(1, Math.floor((width + gap) / (minColumnWidth + gap)) || 1);

  const rows = useMemo(() => {
    const result: T[][] = [];
    for (let i = 0; i < items.length; i += columns) {
      result.push(items.slice(i, i + columns));
    }
    return result;
  }, [items, columns]);

  const rowHeightFor = useCallback(
    (index: number) =>
      typeof rowHeight === 'function' ? rowHeight(index, rows[index] ?? []) : rowHeight,
    [rowHeight, rows]
  );

  const viewportHeight =
    containerHeight ??
    (typeof window === 'undefined' ? 640 : Math.max(360, Math.min(window.innerHeight - 260, 900)));

  return (
    <div ref={wrapperRef} className={className}>
      <VirtualizedList
        items={rows}
        itemHeight={rowHeightFor}
        containerHeight={viewportHeight}
        overscan={overscan}
        scrollToIndex={scrollToIndex == null ? undefined : Math.floor(scrollToIndex / columns)}
        getKey={getKey ? (row, index) => getKey(row[0], index * columns) : undefined}
        renderItem={(row, rowIndex) => (
          <div
            className={rowClassName}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap,
              paddingBottom: gap,
              height: '100%',
            }}
          >
            {row.map((item, columnIndex) => {
              const index = rowIndex * columns + columnIndex;
              return (
                <React.Fragment key={getKey ? getKey(item, index) : index}>
                  {renderItem(item, index)}
                </React.Fragment>
              );
            })}
          </div>
        )}
      />
    </div>
  );
}

export default VirtualGrid;
