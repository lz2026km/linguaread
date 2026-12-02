import Button from '../ui/Button';
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { getSuggestions } from '../../services/search';
import { safeGet } from '../../utils/storage';

interface SearchSuggestionsProps {
  query: string;
  onSelect: (suggestion: string) => void;
  visible: boolean;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<string, { en: string; zh: string }> = {
  recent: { en: 'Recent', zh: '最近' },
  popular: { en: 'Popular', zh: '热门' },
  related: { en: 'Related', zh: '相关' },
};

const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({
  query,
  onSelect,
  visible,
  onClose,
}) => {
  const { i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const listRef = useRef<HTMLDivElement>(null);

  const popularSearches = useMemo(
    () =>
      isZh
        ? ['现在完成时', '英语语法', '每日一词', '中考词汇']
        : ['Present Perfect', 'English Grammar', 'Word of the Day', 'Vocabulary'],
    [isZh]
  );

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      const raw = safeGet<string[]>('linguaread_recent_searches', []);
      setRecentSearches(raw.slice(0, 5));
      return;
    }

    const timer = setTimeout(() => {
      const results = getSuggestions(query);
      setSuggestions(results);
      setSelectedIndex(-1);
    }, 150);

    return () => clearTimeout(timer);
  }, [query]);

  const items = useMemo(
    () =>
      query.trim()
        ? suggestions
        : [...recentSearches, ...popularSearches.filter(p => !recentSearches.includes(p))],
    [query, suggestions, recentSearches, popularSearches]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!visible || items.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % items.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + items.length) % items.length);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < items.length) {
          onSelect(items[selectedIndex]);
        }
        break;
      case 'Escape':
        onClose();
        break;
    }
  }, [visible, items, selectedIndex, onSelect, onClose]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [query]);

  if (!visible || items.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={listRef}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.15 }}
        className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden z-50"
        onKeyDown={handleKeyDown}
      >
        {query.trim() && suggestions.length > 0 && (
          <div>
            <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800">
              {isZh ? '建议' : 'Suggestions'}
            </div>
            {suggestions.map((suggestion, index) => (
              <Button variant="ghost" size="sm"
                key={index}
                onClick={() => onSelect(suggestion)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                  selectedIndex === index
                    ? 'bg-indigo-50 dark:bg-indigo-900/30'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Search className="h-4 w-4 text-gray-600 dark:text-gray-300 flex-shrink-0" />
                <span className="flex-1 text-gray-700 dark:text-gray-300 truncate">
                  {suggestion}
                </span>
                <ArrowRight className="h-4 w-4 text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100" />
              </Button>
            ))}
          </div>
        )}

        {!query.trim() && recentSearches.length > 0 && (
          <div>
            <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {isZh ? '最近搜索' : 'Recent'}
            </div>
            {recentSearches.map((search, index) => (
              <Button variant="ghost" size="sm"
                key={index}
                onClick={() => onSelect(search)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                  selectedIndex === index
                    ? 'bg-indigo-50 dark:bg-indigo-900/30'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Clock className="h-4 w-4 text-gray-600 dark:text-gray-300 flex-shrink-0" />
                <span className="flex-1 text-gray-700 dark:text-gray-300 truncate">
                  {search}
                </span>
              </Button>
            ))}
          </div>
        )}

        {!query.trim() && (
          <div>
            <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {isZh ? '热门搜索' : 'Popular'}
            </div>
            {popularSearches.map((search, index) => {
              const adjustedIndex = recentSearches.length + index;
              return (
                <Button variant="ghost" size="sm"
                  key={index}
                  onClick={() => onSelect(search)}
                  onMouseEnter={() => setSelectedIndex(adjustedIndex)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    selectedIndex === adjustedIndex
                      ? 'bg-indigo-50 dark:bg-indigo-900/30'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <TrendingUp className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                  <span className="flex-1 text-gray-700 dark:text-gray-300 truncate">
                    {search}
                  </span>
                </Button>
              );
            })}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default SearchSuggestions;
