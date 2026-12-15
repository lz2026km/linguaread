import React, { useState, useCallback, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  X,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Check,
  ChevronDown,
} from 'lucide-react';
import { LEVELS, CATEGORIES } from '../../types';
import Button from '../ui/Button';


interface FilterState {
  levels: string[];
  categories: string[];
  readingTime: { min: number; max: number };
  difficulty: { min: number; max: number };
  hasProgress: boolean | null;
  sortBy: string;
}

interface ArticleFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  onClear: () => void;
}

const READING_TIME_OPTIONS = [
  { key: 'articleFilters.any', fallback: 'Any', value: 'any' },
  { key: 'articleFilters.under5', fallback: '< 5 min', value: '0-5' },
  { key: 'articleFilters.min5to15', fallback: '5-15 min', value: '5-15' },
  { key: 'articleFilters.min15to30', fallback: '15-30 min', value: '15-30' },
  { key: 'articleFilters.over30', fallback: '30+ min', value: '30-999' },
];

const DIFFICULTY_OPTIONS = [
  { key: 'articleFilters.any', fallback: 'Any', value: 'any' },
  { key: 'articleFilters.easy', fallback: 'Easy', value: '1-3' },
  { key: 'articleFilters.medium', fallback: 'Medium', value: '4-6' },
  { key: 'articleFilters.hard', fallback: 'Hard', value: '7-10' },
];

const SORT_OPTIONS = [
  { key: 'articleFilters.newest', fallback: 'Newest', value: 'newest' },
  { key: 'articleFilters.oldest', fallback: 'Oldest', value: 'oldest' },
  { key: 'articleFilters.popular', fallback: 'Popular', value: 'popular' },
  { key: 'articleFilters.readingTime', fallback: 'Reading Time', value: 'readingTime' },
  { key: 'articleFilters.difficulty', fallback: 'Difficulty', value: 'difficulty' },
  { key: 'articleFilters.az', fallback: 'A-Z', value: 'az' },
];

function getActiveFilterCount(filters: FilterState): number {
  let count = 0;
  if (filters.levels.length > 0) count++;
  if (filters.categories.length > 0) count++;
  if (filters.readingTime.min > 0 || filters.readingTime.max < 999) count++;
  if (filters.difficulty.min > 0 || filters.difficulty.max < 10) count++;
  if (filters.hasProgress !== null) count++;
  return count;
}

export default function ArticleFilterDrawer({
  isOpen,
  onClose,
  filters,
  onApply,
  onClear,
}: ArticleFilterDrawerProps) {
  const { t } = useTranslation();
  const titleId = useId();
  const [localFilters, setLocalFilters] = useState<FilterState>({ ...filters });
  const [expandedSection, setExpandedSection] = useState<string | null>('levels');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const toggleSection = useCallback((section: string) => {
    setExpandedSection((prev) => (prev === section ? null : section));
  }, []);

  const toggleLevel = useCallback((level: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      levels: prev.levels.includes(level)
        ? prev.levels.filter((l) => l !== level)
        : [...prev.levels, level],
    }));
  }, []);

  const toggleCategory = useCallback((category: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  }, []);

  const setReadingTime = useCallback((value: string) => {
    if (value === 'any') {
      setLocalFilters((prev) => ({ ...prev, readingTime: { min: 0, max: 999 } }));
    } else {
      const [min, max] = value.split('-').map(Number);
      setLocalFilters((prev) => ({ ...prev, readingTime: { min, max } }));
    }
  }, []);

  const setDifficulty = useCallback((value: string) => {
    if (value === 'any') {
      setLocalFilters((prev) => ({ ...prev, difficulty: { min: 0, max: 10 } }));
    } else {
      const [min, max] = value.split('-').map(Number);
      setLocalFilters((prev) => ({ ...prev, difficulty: { min, max } }));
    }
  }, []);

  const handleApply = useCallback(() => {
    onApply(localFilters);
    onClose();
  }, [localFilters, onApply, onClose]);

  const handleClear = useCallback(() => {
    const cleared: FilterState = {
      levels: [],
      categories: [],
      readingTime: { min: 0, max: 999 },
      difficulty: { min: 0, max: 10 },
      hasProgress: null,
      sortBy: 'newest',
    };
    setLocalFilters(cleared);
    onClear();
  }, [onClear]);

  const activeCount = getActiveFilterCount(localFilters);

  const readingTimeValue = `${localFilters.readingTime.min}-${localFilters.readingTime.max}`;
  const difficultyValue = `${localFilters.difficulty.min}-${localFilters.difficulty.max}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-lg max-h-[85vh] bg-white dark:bg-gray-800 rounded-t-2xl sm:rounded-card shadow-xl overflow-hidden flex flex-col"
          >
            {/* Handle */}
            <div className="sm:hidden flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-indigo-500" />
                <h2 id={titleId} className="text-base font-semibold text-gray-900 dark:text-white">
                  {t('articleFilters.title', 'Filters')}
                </h2>
                {activeCount > 0 && (
                  <span className="px-2 py-0.5 text-2xs font-medium bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full">
                    {activeCount}
                  </span>
                )}
              </div>
              <Button variant="ghost"
                onClick={onClose}
                className="p-2 rounded-lg text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label={t('common.close', 'Close')}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </Button>
            </div>

            {/* Filter Sections */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {/* Levels */}
              <div>
                <Button variant="ghost"
                  onClick={() => toggleSection('levels')}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  <span>{t('articleFilters.readingLevel', 'Reading Level')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedSection === 'levels' ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
                <AnimatePresence>
                  {expandedSection === 'levels' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-2 pt-2 pb-1">
                        {LEVELS.map((level) => (
                          <Button variant="ghost"
                            key={level.id}
                            onClick={() => toggleLevel(level.id)}
                            className={`flex items-center gap-1.5 px-3 py-2 text-sm rounded-control border transition-all ${
                              localFilters.levels.includes(level.id)
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300'
                                : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:border-gray-300 dark:hover:border-gray-500'
                            }`}
                          >
                            <span>{level.icon}</span>
                            <span>{level.nameZh}</span>
                            {localFilters.levels.includes(level.id) && (
                              <Check className="w-3.5 h-3.5" />
                            )}
                          </Button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Categories */}
              <div>
                <Button variant="ghost"
                  onClick={() => toggleSection('categories')}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  <span>{t('articleFilters.category', 'Category')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedSection === 'categories' ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
                <AnimatePresence>
                  {expandedSection === 'categories' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-2 pt-2 pb-1">
                        {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                          <Button variant="ghost"
                            key={cat.id}
                            onClick={() => toggleCategory(cat.id)}
                            className={`px-3 py-2 text-sm rounded-control border transition-all ${
                              localFilters.categories.includes(cat.id)
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300'
                                : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:border-gray-300 dark:hover:border-gray-500'
                            }`}
                          >
                            {cat.name}
                            {localFilters.categories.includes(cat.id) && (
                              <Check className="inline w-3.5 h-3.5 ml-1" />
                            )}
                          </Button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Reading Time */}
              <div>
                <Button variant="ghost"
                  onClick={() => toggleSection('readingTime')}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  <span>{t('articleFilters.readingTime', 'Reading Time')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedSection === 'readingTime' ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
                <AnimatePresence>
                  {expandedSection === 'readingTime' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-2 pt-2 pb-1">
                        {READING_TIME_OPTIONS.map((opt) => (
                          <Button variant="ghost"
                            key={opt.value}
                            onClick={() => setReadingTime(opt.value)}
                            className={`px-3 py-2 text-sm rounded-control border transition-all ${
                              (opt.value === 'any' && localFilters.readingTime.min === 0 && localFilters.readingTime.max === 999) ||
                              opt.value === readingTimeValue
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300'
                                : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:border-gray-300 dark:hover:border-gray-500'
                            }`}
                          >
                            {t(opt.key, opt.fallback)}
                          </Button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Difficulty */}
              <div>
                <Button variant="ghost"
                  onClick={() => toggleSection('difficulty')}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  <span>{t('articleFilters.difficulty', 'Difficulty')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedSection === 'difficulty' ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
                <AnimatePresence>
                  {expandedSection === 'difficulty' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-2 pt-2 pb-1">
                        {DIFFICULTY_OPTIONS.map((opt) => (
                          <Button variant="ghost"
                            key={opt.value}
                            onClick={() => setDifficulty(opt.value)}
                            className={`px-3 py-2 text-sm rounded-control border transition-all ${
                              (opt.value === 'any' && localFilters.difficulty.min === 0 && localFilters.difficulty.max === 10) ||
                              opt.value === difficultyValue
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300'
                                : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:border-gray-300 dark:hover:border-gray-500'
                            }`}
                          >
                            {t(opt.key, opt.fallback)}
                          </Button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sort By */}
              <div>
                <Button variant="ghost"
                  onClick={() => toggleSection('sort')}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  <span>{t('articleFilters.sortBy', 'Sort By')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedSection === 'sort' ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
                <AnimatePresence>
                  {expandedSection === 'sort' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-1 pt-2 pb-1">
                        {SORT_OPTIONS.map((opt) => (
                          <Button variant="ghost"
                            key={opt.value}
                            onClick={() => setLocalFilters((prev) => ({ ...prev, sortBy: opt.value }))}
                            className={`w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-control transition-colors ${
                              localFilters.sortBy === opt.value
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                                : 'text-gray-600 dark:text-text-muted hover:bg-gray-50 dark:hover:bg-gray-700/50'
                            }`}
                          >
                            <span>{t(opt.key, opt.fallback)}</span>
                            {localFilters.sortBy === opt.value && <Check className="w-4 h-4" />}
                          </Button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <Button variant="outline"
                  onClick={handleClear}
                  className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-text-muted bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-control hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('articleFilters.clearAll', 'Clear All')}
                </Button>
                <Button variant="primary"
                  onClick={handleApply}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-control transition-colors"
                >
                  <Filter className="w-4 h-4" />
                  {t('articleFilters.applyFilters', 'Apply Filters')}
                  {activeCount > 0 && ` (${activeCount})`}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
