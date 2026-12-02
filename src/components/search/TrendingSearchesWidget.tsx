import Button from '../ui/Button';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Search } from 'lucide-react';
import { getTrendingSearches, getTrendDirection } from '../../services/search/trendingSearches';

interface TrendingSearchesWidgetProps {
  onSearchSelect: (query: string) => void;
  isZh?: boolean;
  maxItems?: number;
}

const TrendingSearchesWidget: React.FC<TrendingSearchesWidgetProps> = ({
  onSearchSelect,
  isZh = false,
  maxItems = 10,
}) => {
  const [trending, setTrending] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const searches = getTrendingSearches();
    setTrending(searches.slice(0, maxItems));
  }, [maxItems]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const checkScroll = () => {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    };

    checkScroll();
    el.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [trending]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'left' ? -200 : 200;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const getTrendIcon = (query: string) => {
    const direction = getTrendDirection(query);
    switch (direction) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-red-400" />;
      default:
        return <Minus className="h-3 w-3 text-gray-600 dark:text-gray-300" />;
    }
  };

  if (trending.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-2 px-1">
        <TrendingUp className="h-4 w-4 text-orange-500" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {isZh ? '热门搜索' : 'Trending'}
        </span>
      </div>

      <div className="relative group">
        {canScrollLeft && (
          <Button variant="ghost" size="sm"
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-white dark:bg-gray-800 shadow-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <svg className="h-3 w-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
        )}

        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide pb-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trending.map((query, index) => (
            <motion.button
              key={query}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSearchSelect(query)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-700/60 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap transition-colors flex-shrink-0"
            >
              <Search className="h-3 w-3 text-gray-600 dark:text-gray-300" />
              <span className="truncate max-w-[120px]">{query}</span>
              {getTrendIcon(query)}
            </motion.button>
          ))}
        </div>

        {canScrollRight && (
          <Button variant="ghost" size="sm"
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-white dark:bg-gray-800 shadow-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <svg className="h-3 w-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        )}
      </div>
    </div>
  );
};

export default TrendingSearchesWidget;
