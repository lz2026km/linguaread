import { getSearchCategoryIcon } from './categoryIcons';
import Button from '../ui/Button';
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Clock, TrendingUp, ArrowRight, Command, Loader2 } from 'lucide-react';
import { search, getSuggestions, getRecentSearches, addRecentSearch, clearRecentSearches } from '../../services/search';
import type { SearchResult } from '../../services/search';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const CategoryIcon: React.FC<{ type: string }> = ({ type }) => {
  const Icon = getSearchCategoryIcon(type);
  return <Icon className="w-5 h-5 text-indigo-500 dark:text-indigo-300" />;
};

const CATEGORY_LABELS: Record<string, { en: string; zh: string }> = {
  article: { en: 'Articles', zh: '文章',  },
  grammar: { en: 'Grammar', zh: '语法',  },
  quiz: { en: 'Quiz', zh: '测试',  },
  exam: { en: 'Exams', zh: '考试',  },
  vocabulary: { en: 'Vocabulary', zh: '词汇',  },
  idiom: { en: 'Idioms', zh: '习语',  },
  quote: { en: 'Quotes', zh: '名言',  },
  course: { en: 'Courses', zh: '课程',  },
  listening: { en: 'Listening', zh: '听力',  },
  reading: { en: 'Reading', zh: '阅读',  },
  blog: { en: 'Blog', zh: '博客',  },
  tutor: { en: 'Tutors', zh: '导师',  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -20 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95, y: -20 },
};

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const isZh = (i18n?.language ?? 'zh-CN').startsWith('zh');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const trendingSearches = useMemo(() => isZh
    ? ['现在完成时', '英语语法', '每日一词', '中考词汇', '常用习语']
    : ['Present Perfect', 'English Grammar', 'Word of the Day', 'Vocabulary', 'Common Idioms']
  , [isZh]);

  useEffect(() => {
    if (open) {
      setRecentSearches(getRecentSearches());
      setQuery('');
      setResults([]);
      setSuggestions([]);
      setSelectedIndex(-1);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      setSuggestions(getSuggestions(query));
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const searchResults = await search({
        query: searchQuery,
        types: selectedFilter ? [selectedFilter] : undefined,
        limit: 15,
      });
      setResults(searchResults);
      addRecentSearch(searchQuery);
      setRecentSearches(getRecentSearches());
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [selectedFilter]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => performSearch(query), 300);
    return () => clearTimeout(timer);
  }, [query, performSearch]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const items = suggestions.length > 0 ? suggestions : results.map(r => r.entry.title);
    const totalItems = items.length;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % totalItems);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + totalItems) % totalItems);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < items.length) {
          const item = items[selectedIndex];
          setQuery(item);
          performSearch(item);
        }
        break;
      case 'Escape':
        onClose();
        break;
    }
  };

  const handleResultClick = (result: SearchResult) => {
    addRecentSearch(result.entry.title);
    const typeRoute: Record<string, string> = {
      article: `/articles/${result.entry.id.replace('article-', '')}`,
      // Grammar/blog are list pages; detail ids are selected via query state.
      grammar: `/grammar?id=${encodeURIComponent(result.entry.id.replace('grammar-', ''))}`,
      quiz: '/quiz',
      exam: '/exams',
      vocabulary: '/vocabulary',
      idiom: '/idioms',
      quote: '/daily-quote',
      course: '/courses',
      listening: '/listening',
      reading: '/articles',
      blog: '/blog',
      tutor: '/tutors',
    };
    navigate(typeRoute[result.entry.type] || '/search');
    onClose();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    performSearch(suggestion);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh]" role="dialog" aria-modal="true" aria-label="搜索">
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl mx-4 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              {loading ? (
                <Loader2 className="h-5 w-5 text-indigo-500 animate-spin" />
              ) : (
                <Search className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              )}
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => { setQuery(e.target.value); setSelectedIndex(-1); }}
                onKeyDown={handleKeyDown}
                placeholder={isZh ? '搜索文章、语法、词汇...' : 'Search articles, grammar, vocabulary...'}
                className="flex-1 bg-transparent text-lg text-gray-900 dark:text-gray-100 placeholder-gray-400 outline-none"
              />
              <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded">
                <Command className="h-3 w-3" />K
              </kbd>
              <Button variant="ghost" size="sm" onClick={onClose} aria-label={isZh ? '关闭搜索' : 'Close search'} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                <X className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </Button>
            </div>

            <div className="flex gap-1 px-4 py-2 border-b border-gray-100 dark:border-gray-800 overflow-x-auto">
              <Button variant="soft" size="sm"
                onClick={() => setSelectedFilter(null)}
                className={`px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-colors ${
                  !selectedFilter ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {isZh ? '全部' : 'All'}
              </Button>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <Button variant="soft" size="sm"
                  key={key}
                  onClick={() => setSelectedFilter(selectedFilter === key ? null : key)}
                  className={`px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-colors ${
                    selectedFilter === key ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {isZh ? label.zh : label.en}
                </Button>
              ))}
            </div>

            <div ref={listRef} className="max-h-[60vh] overflow-y-auto">
              {!query.trim() && (
                <div className="p-4 space-y-4">
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-300 flex items-center gap-1">
                          <Clock className="h-4 w-4" /> {isZh ? '最近搜索' : 'Recent'}
                        </h3>
                        <Button variant="ghost" size="sm"
                          onClick={() => { clearRecentSearches(); setRecentSearches([]); }}
                          className="text-xs text-gray-600 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-600"
                        >
                          {isZh ? '清除' : 'Clear'}
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((s) => (
                          <Button variant="ghost" size="sm"
                            key={s}
                            onClick={() => handleSuggestionClick(s)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                          >
                            <Clock className="h-3 w-3" />
                            {s}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-300 flex items-center gap-1 mb-2">
                      <TrendingUp className="h-4 w-4" /> {isZh ? '热门搜索' : 'Trending'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {trendingSearches.map((s) => (
                        <Button variant="soft" size="sm"
                          key={s}
                          onClick={() => handleSuggestionClick(s)}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                        >
                          <TrendingUp className="h-3 w-3" />
                          {s}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {query.trim() && suggestions.length > 0 && results.length === 0 && !loading && (
                <div className="p-2">
                  {suggestions.map((s, i) => (
                    <Button variant="ghost" size="sm"
                      key={s}
                      onClick={() => handleSuggestionClick(s)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left rounded-lg transition-colors ${
                        selectedIndex === i ? 'bg-indigo-50 dark:bg-indigo-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Search className="h-4 w-4 text-gray-600 dark:text-gray-300 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{s}</span>
                      <ArrowRight className="h-4 w-4 text-gray-600 dark:text-gray-300 ml-auto" />
                    </Button>
                  ))}
                </div>
              )}

              {results.length > 0 && (
                <div className="p-2">
                  {results.map((result, i) => (
                    <Button variant="primary" size="sm"
                      key={result.entry.id}
                      onClick={() => handleResultClick(result)}
                      className={`w-full flex items-start gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                        selectedIndex === i ? 'bg-indigo-50 dark:bg-indigo-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="text-xl mt-0.5"><CategoryIcon type={result.entry.type} /></span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900 dark:text-gray-100 truncate">
                            {result.entry.title}
                          </span>
                          <span className="text-xs px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded flex-shrink-0">
                            {CATEGORY_LABELS[result.entry.type]?.[isZh ? 'zh' : 'en']}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-300 truncate mt-0.5">
                          {result.entry?.excerpt || result.excerpt}
                        </p>
                      </div>
                    </Button>
                  ))}
                </div>
              )}

              {query.trim() && !loading && results.length === 0 && suggestions.length === 0 && (
                <div className="p-8 text-center text-gray-500 dark:text-gray-300">
                  <Search className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>{isZh ? '未找到相关结果' : 'No results found'}</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-3">
                <span>↑↓ {isZh ? '导航' : 'Navigate'}</span>
                <span>↵ {isZh ? '选择' : 'Select'}</span>
                <span>esc {isZh ? '关闭' : 'Close'}</span>
              </div>
              <span>{results.length} {isZh ? '个结果' : 'results'}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
