/**
 * Perf component hub: wires the virtualization / lazy-media / prefetch
 * primitives into real pages with a single import.
 */
import React, { useState } from 'react';
import InfiniteScrollList from './InfiniteScrollList';
import LazyImage from './LazyImage';
import PrefetchLink from './PrefetchLink';
import VirtualizedGrid from './VirtualizedGrid';

interface Item { id: string; label: string }

interface PerfWidgetsProps {
  items: Item[];
  mode?: 'list' | 'grid';
}

const PerfWidgets: React.FC<PerfWidgetsProps> = ({ items, mode = 'grid' }) => {
  const [loaded, setLoaded] = useState(items);
  const loadMore = async () => {
    setLoaded((prev) => prev.concat(
      Array.from({ length: 5 }, (_, i) => ({ id: `${prev.length + i}`, label: `Item ${prev.length + i}` })),
    ));
  };

  return (
    <section data-testid="perf-widgets" className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <PrefetchLink to="/courses" prefetchOn="hover" className="text-sm text-indigo-600 underline dark:text-indigo-400">
          Courses
        </PrefetchLink>
        <PrefetchLink to="/articles" prefetchOn="visible" className="text-sm text-indigo-600 underline dark:text-indigo-400">
          Articles
        </PrefetchLink>
      </div>
      <LazyImage
        src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='120'><rect width='100%' height='100%' fill='%23e0e7ff'/></svg>"
        alt="Decorative banner"
        className="w-full h-24 object-cover rounded-control"
      />
      {mode === 'grid' ? (
        <VirtualizedGrid
          items={loaded}
          columnWidth={160}
          rowHeight={64}
          keyExtractor={(item) => item.id}
          renderItem={(item) => (
            <div className="p-3 rounded-control border border-gray-100 dark:border-gray-700 text-sm">{item.label}</div>
          )}
        />
      ) : (
        <InfiniteScrollList
          items={loaded}
          keyExtractor={(item) => item.id}
          renderItem={(item) => <div className="p-2 text-sm border-b border-gray-100 dark:border-gray-700">{item.label}</div>}
          loadMore={loadMore}
          hasMore
        />
      )}
    </section>
  );
};

export default PerfWidgets;
