import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface VirtualizedGridProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  columnWidth?: number;
  rowHeight?: number;
  gap?: number;
  overscan?: number;
  className?: string;
  emptyMessage?: string;
  onEndReached?: () => void;
}

export default function VirtualizedGrid<T>({
  items,
  renderItem,
  keyExtractor,
  columnWidth = 320,
  rowHeight = 200,
  gap = 16,
  overscan = 3,
  className = '',
  emptyMessage = 'No items to display',
  onEndReached,
}: VirtualizedGridProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(600);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerHeight(entry.contentRect.height);
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      setScrollTop(containerRef.current.scrollTop);
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const columns = useMemo(() => {
    const availableWidth = containerRef.current?.clientWidth || 800;
    return Math.max(1, Math.floor((availableWidth + gap) / (columnWidth + gap)));
  }, [columnWidth, gap]);

  const totalRows = Math.ceil(items.length / columns);
  const totalHeight = totalRows * (rowHeight + gap);

  const startRow = Math.max(0, Math.floor(scrollTop / (rowHeight + gap)) - overscan);
  const endRow = Math.min(
    totalRows,
    Math.ceil((scrollTop + containerHeight) / (rowHeight + gap)) + overscan
  );

  const visibleItems = useMemo(() => {
    const result: { item: T; index: number; style: React.CSSProperties }[] = [];
    for (let row = startRow; row < endRow; row++) {
      for (let col = 0; col < columns; col++) {
        const index = row * columns + col;
        if (index >= items.length) break;
        result.push({
          item: items[index],
          index,
          style: {
            position: 'absolute',
            left: col * (columnWidth + gap),
            top: row * (rowHeight + gap),
            width: columnWidth,
            height: rowHeight,
          },
        });
      }
    }
    return result;
  }, [items, startRow, endRow, columns, columnWidth, rowHeight, gap]);

  useEffect(() => {
    if (!onEndReached) return;
    const threshold = totalHeight - containerHeight - 200;
    if (scrollTop >= threshold && items.length > 0) {
      onEndReached();
    }
  }, [scrollTop, containerHeight, totalHeight, items.length, onEndReached]);

  if (items.length === 0) {
    return (
      <div className={`flex items-center justify-center py-16 text-text-muted ${className}`}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: '100%' }}
    >
      <div style={{ position: 'relative', height: totalHeight, width: '100%' }}>
        {visibleItems.map(({ item, index, style }) => (
          <motion.div
            key={keyExtractor(item, index)}
            style={style}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {renderItem(item, index)}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
