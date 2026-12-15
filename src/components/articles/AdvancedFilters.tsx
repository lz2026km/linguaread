import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Grid3X3, List, LayoutList, SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Article, Level, CATEGORIES } from '../../types';
import Chip from '../ui/Chip';
import { safeGet, safeSet } from '../../utils/storage';
import Button from '../ui/Button';


interface FilterState {
  levels: Level[];
  categories: string[];
  authors: string[];
  readingTimeRange: [number, number];
  difficultyRange: [number, number];
  readStatus: 'all' | 'read' | 'unread';
  sort: 'newest' | 'oldest' | 'popular' | 'readingTime' | 'difficulty';
  viewMode: 'grid' | 'list' | 'compact';
}

interface AdvancedFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  articles: Article[];
  selectedIds?: string[];
  onSelectAll?: () => void;
  onDeselectAll?: () => void;
}

const STORAGE_KEY = 'linguaread-filters';

const defaultFilters: FilterState = {
  levels: [],
  categories: [],
  authors: [],
  readingTimeRange: [0, 120],
  difficultyRange: [0, 4],
  readStatus: 'all',
  sort: 'newest',
  viewMode: 'grid',
};

const sortOptions = [
  { value: 'newest', labelKey: 'filters.sortNewest' },
  { value: 'oldest', labelKey: 'filters.sortOldest' },
  { value: 'popular', labelKey: 'filters.sortPopular' },
  { value: 'readingTime', labelKey: 'filters.sortReadingTime' },
  { value: 'difficulty', labelKey: 'filters.sortDifficulty' },
];

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
  filters,
  onFiltersChange,
  articles,
}) => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  const authors = useMemo(() => {
    const set = new Set(articles.map((a) => a.author));
    return Array.from(set).sort();
  }, [articles]);

  const loadFilters = useCallback((): FilterState => {
    const saved = safeGet<Partial<FilterState>>(STORAGE_KEY, {});
    return { ...defaultFilters, ...saved };
  }, []);

  useEffect(() => {
    const saved = loadFilters();
    onFiltersChange(saved);
    // Reviewed: intentionally mount-only. Including onFiltersChange/loadFilters
    // would re-apply persisted filters on every parent render and can loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    safeSet(STORAGE_KEY, filters);
  }, [filters]);

  const updateFilters = useCallback(
    (patch: Partial<FilterState>) => {
      onFiltersChange({ ...filters, ...patch });
    },
    [filters, onFiltersChange]
  );

  const toggleLevel = useCallback(
    (level: Level) => {
      const levels = filters.levels.includes(level)
        ? filters.levels.filter((l) => l !== level)
        : [...filters.levels, level];
      updateFilters({ levels });
    },
    [filters.levels, updateFilters]
  );

  const toggleCategory = useCallback(
    (cat: string) => {
      const categories = filters.categories.includes(cat)
        ? filters.categories.filter((c) => c !== cat)
        : [...filters.categories, cat];
      updateFilters({ categories });
    },
    [filters.categories, updateFilters]
  );

  const toggleAuthor = useCallback(
    (author: string) => {
      const authors = filters.authors.includes(author)
        ? filters.authors.filter((a) => a !== author)
        : [...filters.authors, author];
      updateFilters({ authors });
    },
    [filters.authors, updateFilters]
  );

  const clearAll = useCallback(() => {
    onFiltersChange({ ...defaultFilters, viewMode: filters.viewMode });
  }, [filters.viewMode, onFiltersChange]);

  const activeCount = useMemo(() => {
    let count = 0;
    if (filters.levels.length > 0) count += filters.levels.length;
    if (filters.categories.length > 0) count += filters.categories.length;
    if (filters.authors.length > 0) count += filters.authors.length;
    if (filters.readStatus !== 'all') count += 1;
    if (filters.readingTimeRange[0] > 0 || filters.readingTimeRange[1] < 120) count += 1;
    if (filters.difficultyRange[0] > 0 || filters.difficultyRange[1] < 4) count += 1;
    return count;
  }, [filters]);

  const removeFilter = useCallback(
    (type: string, value?: string) => {
      switch (type) {
        case 'level':
          updateFilters({ levels: filters.levels.filter((l) => l !== value) });
          break;
        case 'category':
          updateFilters({ categories: filters.categories.filter((c) => c !== value) });
          break;
        case 'author':
          updateFilters({ authors: filters.authors.filter((a) => a !== value) });
          break;
        case 'readStatus':
          updateFilters({ readStatus: 'all' });
          break;
        default:
          break;
      }
    },
    [filters, updateFilters]
  );

  const viewIcons = {
    grid: <Grid3X3 className="w-4 h-4" />,
    list: <List className="w-4 h-4" />,
    compact: <LayoutList className="w-4 h-4" />,
  };

  return (
    <div className="min-w-0 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700 mb-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium text-gray-700 dark:text-gray-200"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {t('common.apply')}
            {activeCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-indigo-500 text-white rounded-full">
                {activeCount}
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            />
          </Button>

          <select
            value={filters.sort}
            onChange={(e) => updateFilters({ sort: e.target.value as FilterState['sort'] })}
            className="px-2 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(opt.labelKey)}
              </option>
            ))}
          </select>

          <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
            {(Object.keys(viewIcons) as Array<keyof typeof viewIcons>).map((mode) => (
              <Button variant="ghost"
                key={mode}
                onClick={() => updateFilters({ viewMode: mode })}
                className={`p-1.5 transition-colors ${
                  filters.viewMode === mode
                    ? 'bg-indigo-500 text-white'
                    : 'bg-white dark:bg-gray-700 text-text-muted hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                {viewIcons[mode]}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
              <div>
                <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">
                  {t('gamification.level')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(['elementary', 'junior', 'senior', 'university'] as Level[]).map((level) => (
                    <Button variant="ghost"
                      key={level}
                      onClick={() => toggleLevel(level)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        filters.levels.includes(level)
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">
                  {t('nav.articles')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                    <Button variant="ghost"
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        filters.categories.includes(cat.id)
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {cat.nameEn}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">
                  Author
                </h4>
                <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                  {authors.map((author) => (
                    <Button variant="ghost"
                      key={author}
                      onClick={() => toggleAuthor(author)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        filters.authors.includes(author)
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {author}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">
                  {t('reader.readAlong')}
                </h4>
                <div className="flex gap-2">
                  {(['all', 'read', 'unread'] as const).map((status) => (
                    <Button variant="ghost"
                      key={status}
                      onClick={() => updateFilters({ readStatus: status })}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        filters.readStatus === status
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {status === 'all' ? 'All' : status === 'read' ? 'Read' : 'Unread'}
                    </Button>
                  ))}
                </div>
              </div>

              {activeCount > 0 && (
                <Button variant="ghost"
                  onClick={clearAll}
                  className="text-sm text-red-500 hover:text-red-600 font-medium"
                >
                  {t('common.clear')} All Filters
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activeCount > 0 && (
        <div className="flex flex-wrap gap-1.5 px-4 pb-3">
          {filters.levels.map((level) => (
            <Chip key={`level-${level}`} label={level} onRemove={() => removeFilter('level', level)} />
          ))}
          {filters.categories.map((cat) => (
            <Chip key={`cat-${cat}`} label={cat} onRemove={() => removeFilter('category', cat)} />
          ))}
          {filters.authors.map((author) => (
            <Chip key={`author-${author}`} label={author} onRemove={() => removeFilter('author', author)} />
          ))}
          {filters.readStatus !== 'all' && (
            <Chip
              label={filters.readStatus}
              onRemove={() => removeFilter('readStatus')}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default AdvancedFilters;
