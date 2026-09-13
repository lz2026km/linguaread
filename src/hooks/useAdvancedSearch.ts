import { useState, useCallback, useRef, useEffect } from 'react';
import { searchMultilingual, type MultilingualResult } from '../services/search/advanced/multilingualSearch';
import { getSearchSuggestions, type SuggestionItem } from '../services/search/advanced/searchSuggestions';
import { addToHistory, type SearchHistoryEntry } from '../services/search/advanced/searchHistory';

interface UseAdvancedSearchOptions {
  debounceMs?: number;
  defaultLimit?: number;
  enableHistory?: boolean;
  enableSuggestions?: boolean;
}

interface UseAdvancedSearchReturn {
  query: string;
  setQuery: (q: string) => void;
  results: MultilingualResult[];
  suggestions: SuggestionItem[];
  loading: boolean;
  error: string | null;
  totalResults: number;
  currentPage: number;
  pageSize: number;
  sortBy: 'relevance' | 'date' | 'title';
  filters: SearchFilters;
  search: (q?: string) => Promise<void>;
  searchSuggestions: (q: string) => void;
  clearResults: () => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setSortBy: (sort: 'relevance' | 'date' | 'title') => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  paginatedResults: MultilingualResult[];
  totalPages: number;
}

interface SearchFilters {
  language: string;
  category: string;
  level: string;
}

const DEFAULT_FILTERS: SearchFilters = {
  language: '',
  category: '',
  level: '',
};

const MOCK_DATA = [
  { id: '1', title: 'English Vocabulary Basics', titleZh: '英语词汇基础', content: 'Learn fundamental English vocabulary.' },
  { id: '2', title: 'GRE Word List', titleZh: 'GRE词汇表', content: 'Essential vocabulary for GRE preparation.' },
  { id: '3', title: 'Medical Terminology', titleZh: '医学术语', content: 'Medical terminology guide.' },
  { id: '4', title: 'Business English', titleZh: '商务英语', content: 'Business English phrases.' },
  { id: '5', title: 'Grammar Reference', titleZh: '语法参考', content: 'Complete grammar reference.' },
];

export function useAdvancedSearch(
  options: UseAdvancedSearchOptions = {}
): UseAdvancedSearchReturn {
  const {
    debounceMs = 300,
    defaultLimit = 20,
    enableHistory = true,
    enableSuggestions = true,
  } = options;

  const [query, setQueryState] = useState('');
  const [results, setResults] = useState<MultilingualResult[]>([]);
  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(defaultLimit);
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'title'>('relevance');
  const [filters, setFiltersState] = useState<SearchFilters>(DEFAULT_FILTERS);

  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController | null>(null);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setTotalResults(0);
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      let filteredData = [...MOCK_DATA];

      if (filters.language) {
        filteredData = filteredData.filter(item =>
          item.title.toLowerCase().includes(filters.language.toLowerCase()) ||
          item.content.toLowerCase().includes(filters.language.toLowerCase())
        );
      }
      if (filters.category) {
        filteredData = filteredData.filter(item =>
          item.title.toLowerCase().includes(filters.category.toLowerCase())
        );
      }
      if (filters.level) {
        filteredData = filteredData.filter(item =>
          item.title.toLowerCase().includes(filters.level.toLowerCase())
        );
      }

      const searchResults = searchMultilingual(searchQuery, filteredData);

      const sortedResults = [...searchResults].sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return b.relevanceScore - a.relevanceScore;
      });

      setResults(sortedResults);
      setTotalResults(sortedResults.length);
      setCurrentPage(1);

      if (enableHistory) {
        addToHistory({
          query: searchQuery,
          resultCount: sortedResults.length,
        });
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Search failed');
      setResults([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }, [filters, sortBy, enableHistory]);

  const searchSuggestions = useCallback((q: string) => {
    if (!enableSuggestions || !q.trim()) {
      setSuggestions([]);
      return;
    }
    const results = getSearchSuggestions(q, 'learning');
    setSuggestions(results);
  }, [enableSuggestions]);

  const setQuery = useCallback((q: string) => {
    setQueryState(q);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      performSearch(q);
      searchSuggestions(q);
    }, debounceMs);
  }, [debounceMs, performSearch, searchSuggestions]);

  const clearResults = useCallback(() => {
    setResults([]);
    setTotalResults(0);
    setQueryState('');
    setSuggestions([]);
    setError(null);
  }, []);

  const setPage = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setCurrentPage(1);
  }, []);

  const setFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState(DEFAULT_FILTERS);
    setCurrentPage(1);
  }, []);

  const totalPages = Math.ceil(totalResults / pageSize);

  const paginatedResults = results.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  return {
    query,
    setQuery,
    results,
    suggestions,
    loading,
    error,
    totalResults,
    currentPage,
    pageSize,
    sortBy,
    filters,
    search: performSearch,
    searchSuggestions,
    clearResults,
    setPage,
    setPageSize,
    setSortBy,
    setFilters,
    resetFilters,
    paginatedResults,
    totalPages,
  };
}
