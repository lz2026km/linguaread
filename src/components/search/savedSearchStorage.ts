import { safeGet, safeSet } from '../../utils/storage';

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters?: string;
  createdAt: string;
  lastUsed?: string;
}

export const SAVED_SEARCHES_KEY = 'linguaread_saved_searches';
export const MAX_SAVED = 20;

export function loadSavedSearches(): SavedSearch[] {
  return safeGet<SavedSearch[]>(SAVED_SEARCHES_KEY, []);
}

export function saveSavedSearches(searches: SavedSearch[]): void {
  safeSet(SAVED_SEARCHES_KEY, searches);
}

export function saveSearch(name: string, query: string, filters?: string): void {
  const searches = loadSavedSearches();
  if (searches.length >= MAX_SAVED) return;

  const newSearch: SavedSearch = {
    id: `saved-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || query.slice(0, 30),
    query: query.trim(),
    filters,
    createdAt: new Date().toISOString(),
  };

  searches.unshift(newSearch);
  saveSavedSearches(searches.slice(0, MAX_SAVED));
}

export function getSavedSearchCount(): number {
  return loadSavedSearches().length;
}
