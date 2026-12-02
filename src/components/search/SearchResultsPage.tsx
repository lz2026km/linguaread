import { getSearchCategoryIcon } from './categoryIcons';
import Button from '../ui/Button';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, Loader2 } from 'lucide-react';
import { search, type SearchResult, type SearchOptions } from '../../services/search';
import { Level } from '../../types';
import SearchFilters from './SearchFilters';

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

const ITEMS_PER_PAGE = 10;

const SearchResultsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'title'>('relevance');
  const [page, setPage] = useState(1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const options: SearchOptions = {
        query: debouncedQuery,
        types: selectedTypes.length > 0 ? selectedTypes : undefined,
        levels: selectedLevels.length > 0 ? (selectedLevels as Level[]) : undefined,
        limit: 100,
      };
      const r = search(options);
      setResults(r);
      setPage(1);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, selectedTypes, selectedLevels, sortBy]);

  const paginatedResults = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return results.slice(start, start + ITEMS_PER_PAGE);
  }, [results, page]);

  const totalPages = Math.ceil(results.length / ITEMS_PER_PAGE);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedLevels([]);
    setSortBy('relevance');
  };

  const hasActiveFilters = selectedTypes.length > 0 || selectedLevels.length > 0 || sortBy !== 'relevance';

  const handleResultClick = (result: SearchResult) => {
    const entry = result.entry;
    switch (entry.type) {
      case 'article':
        navigate(`/articles/${entry.id}`);
        break;
      case 'grammar':
        navigate(`/grammar?id=${encodeURIComponent(entry.id)}`);
        break;
      case 'quiz':
        navigate(`/quiz?id=${encodeURIComponent(entry.id)}`);
        break;
      case 'course':
        navigate(`/courses/${entry.id}`);
        break;
      default:
        navigate(`/search?q=${encodeURIComponent(entry.title)}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600 dark:text-gray-300" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={isZh ? '搜索所有内容...' : 'Search everything...'}
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
              />
              {query && (
                <Button variant="ghost" size="sm"
                  type="button"
                  onClick={() => { setQuery(''); setResults([]); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                >
                  <X className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                </Button>
              )}
            </div>
            <Button variant="outline" size="sm"
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-colors ${
                showFilters || hasActiveFilters
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300'
              }`}
            >
              <SlidersHorizontal className="h-5 w-5" />
              {isZh ? '筛选' : 'Filters'}
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-indigo-500 rounded-full" />
              )}
            </Button>
          </div>
        </form>

        <div className="flex gap-6">
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-64 flex-shrink-0 hidden lg:block"
            >
              <SearchFilters
                selectedTypes={selectedTypes}
                onTypesChange={setSelectedTypes}
                selectedLevels={selectedLevels}
                onLevelsChange={setSelectedLevels}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onClear={clearFilters}
                isZh={isZh}
              />
            </motion.div>
          )}

          <div className="flex-1 min-w-0">
            {query.trim() && (
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  {loading ? (
                    isZh ? '搜索中...' : 'Searching...'
                  ) : (
                    <>
                      {results.length} {isZh ? '个结果' : 'results'}{' '}
                      {isZh ? '关于' : 'for'} "{query}"
                    </>
                  )}
                </p>
                {hasActiveFilters && (
                  <Button variant="soft" size="sm"
                    onClick={clearFilters}
                    className="text-sm text-indigo-500 hover:text-indigo-700 dark:text-indigo-400"
                  >
                    {isZh ? '清除筛选' : 'Clear filters'}
                  </Button>
                )}
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
              </div>
            )}

            {!loading && query.trim() && results.length === 0 && (
              <div className="text-center py-20">
                <Search className="h-16 w-16 mx-auto mb-4 text-gray-600 dark:text-gray-300 dark:text-gray-600" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  {isZh ? '未找到结果' : 'No results found'}
                </h3>
                <p className="text-gray-500 dark:text-gray-300 max-w-md mx-auto">
                  {isZh
                    ? '尝试使用不同的关键词或调整筛选条件'
                    : 'Try different keywords or adjust your filters'
                  }
                </p>
              </div>
            )}

            {!loading && !query.trim() && (
              <div className="text-center py-20">
                <Search className="h-16 w-16 mx-auto mb-4 text-gray-600 dark:text-gray-300 dark:text-gray-600" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  {isZh ? '开始搜索' : 'Start searching'}
                </h3>
                <p className="text-gray-500 dark:text-gray-300">
                  {isZh
                    ? '输入关键词搜索文章、语法、词汇等内容'
                    : 'Enter keywords to search articles, grammar, vocabulary and more'
                  }
                </p>
              </div>
            )}

            {!loading && paginatedResults.length > 0 && (
              <div className="space-y-3">
                {paginatedResults.map((result, index) => (
                  <motion.div
                    key={result.entry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleResultClick(result)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleResultClick(result);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-2xl mt-1"><CategoryIcon type={result.entry.type} /></span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 truncate">
                            {result.entry.title}
                          </h3>
                          <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 rounded-full flex-shrink-0">
                            {CATEGORY_LABELS[result.entry.type]?.[isZh ? 'zh' : 'en']}
                          </span>
                        </div>
                        {result.entry.titleZh && result.entry.titleZh !== result.entry.title && (
                          <p className="text-sm text-gray-500 dark:text-gray-300 mb-2 truncate">
                            {result.entry.titleZh}
                          </p>
                        )}
                        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                          {result.entry?.excerpt || result.excerpt}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-600 dark:text-gray-300">
                          {result.entry?.level && result.entry.level !== 'all' && (
                            <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded">
                              {result.entry.level}
                            </span>
                          )}
                          <span>Score: {result.score.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button variant="outline" size="sm"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  {isZh ? '上一页' : 'Previous'}
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = page <= 3 ? i + 1 : page + i - 2;
                  if (pageNum < 1 || pageNum > totalPages) return null;
                  return (
                    <Button variant="outline" size="sm"
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`w-10 h-10 text-sm rounded-lg ${
                        page === pageNum
                          ? 'bg-indigo-500 text-white'
                          : 'border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
                <Button variant="outline" size="sm"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  {isZh ? '下一页' : 'Next'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
