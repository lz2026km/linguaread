import { useState, useEffect, useCallback, useRef } from 'react';
import { search, getSuggestions, type SearchOptions, type SearchResult } from '../services/search';

interface UseSearchOptions {
  debounceMs?: number;
  defaultLimit?: number;
  autoSearch?: boolean;
}

interface UseSearchReturn {
  query: string;
  setQuery: (q: string) => void;
  results: SearchResult[];
  suggestions: string[];
  loading: boolean;
  error: string | null;
  totalResults: number;
  search: (q?: string) => Promise<void>;
  searchSuggestions: (q: string) => void;
  clearResults: () => void;
}

export function useSearch(options: UseSearchOptions = {}): UseSearchReturn {
  const { debounceMs = 300, defaultLimit = 20, autoSearch = false } = options;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const performSearch = useCallback(async (searchQuery: string, opts?: Partial<SearchOptions>) => {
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
      const searchResults = await search({
        query: searchQuery,
        limit: defaultLimit,
        ...opts,
      });
      setResults(searchResults);
      setTotalResults(searchResults.length);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Search failed');
      setResults([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }, [defaultLimit]);

  const searchSuggestions = useCallback((q: string) => {
    if (!q.trim()) {
      setSuggestions([]);
      return;
    }
    const results = getSuggestions(q);
    setSuggestions(results);
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setSuggestions([]);
    setTotalResults(0);
    setError(null);
  }, []);

  useEffect(() => {
    if (!autoSearch) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      performSearch(query);
    }, debounceMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, debounceMs, autoSearch, performSearch]);

  useEffect(() => {
    return () => {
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
    search: performSearch,
    searchSuggestions,
    clearResults,
  };
}
