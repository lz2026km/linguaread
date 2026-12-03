export interface SearchHistoryEntry {
  id: string;
  query: string;
  timestamp: number;
  resultCount: number;
  language?: string;
  category?: string;
}

export interface SearchPreferences {
  preferredLanguage: string;
  preferredCategories: string[];
  defaultResultsPerPage: number;
  enableAutocomplete: boolean;
  trackHistory: boolean;
}

const HISTORY_KEY = 'linguaread_search_history';
const PREFERENCES_KEY = 'linguaread_search_preferences';
const MAX_HISTORY = 100;

const defaultPreferences: SearchPreferences = {
  preferredLanguage: 'en',
  preferredCategories: [],
  defaultResultsPerPage: 20,
  enableAutocomplete: true,
  trackHistory: true,
};

export function getSearchHistory(): SearchHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function addToHistory(entry: Omit<SearchHistoryEntry, 'id' | 'timestamp'>): void {
  try {
    const history = getSearchHistory();
    const newEntry: SearchHistoryEntry = {
      ...entry,
      id: `sh_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      timestamp: Date.now(),
    };

    const filtered = history.filter(h => h.query !== entry.query);
    filtered.unshift(newEntry);

    if (filtered.length > MAX_HISTORY) {
      filtered.length = MAX_HISTORY;
    }

    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  } catch (error) {
   console.warn('[searchHistory.ts] Ignored error:', error);
 }
}

export function removeFromHistory(id: string): void {
  try {
    const history = getSearchHistory();
    const filtered = history.filter(h => h.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  } catch (error) {
   console.warn('[searchHistory.ts] Ignored error:', error);
 }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
   console.warn('[searchHistory.ts] Ignored error:', error);
 }
}

export function getRecentQueries(limit: number = 10): string[] {
  const history = getSearchHistory();
  const unique = [...new Map(history.map(h => [h.query, h])).values()];
  return unique.slice(0, limit).map(h => h.query);
}

export function getFrequentQueries(limit: number = 10): string[] {
  const history = getSearchHistory();
  const queryCounts = new Map<string, number>();

  history.forEach(h => {
    queryCounts.set(h.query, (queryCounts.get(h.query) || 0) + 1);
  });

  return Array.from(queryCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([query]) => query);
}

export function getSearchPreferences(): SearchPreferences {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) return defaultPreferences;
    return { ...defaultPreferences, ...JSON.parse(raw) };
  } catch {
    return defaultPreferences;
  }
}

export function updateSearchPreferences(partial: Partial<SearchPreferences>): void {
  try {
    const current = getSearchPreferences();
    const updated = { ...current, ...partial };
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(updated));
  } catch (error) {
   console.warn('[searchHistory.ts] Ignored error:', error);
 }
}

export function getHistoryStats(): {
  totalSearches: number;
  uniqueQueries: number;
  mostSearched: string;
  recentActivity: { date: string; count: number }[];
} {
  const history = getSearchHistory();
  const uniqueQueries = new Set(history.map(h => h.query));

  const queryCounts = new Map<string, number>();
  history.forEach(h => {
    queryCounts.set(h.query, (queryCounts.get(h.query) || 0) + 1);
  });

  let mostSearched = '';
  let maxCount = 0;
  queryCounts.forEach((count, query) => {
    if (count > maxCount) {
      maxCount = count;
      mostSearched = query;
    }
  });

  const dateCounts = new Map<string, number>();
  history.forEach(h => {
    const date = new Date(h.timestamp).toISOString().split('T')[0];
    dateCounts.set(date, (dateCounts.get(date) || 0) + 1);
  });

  const recentActivity = Array.from(dateCounts.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 7);

  return {
    totalSearches: history.length,
    uniqueQueries: uniqueQueries.size,
    mostSearched,
    recentActivity,
  };
}
