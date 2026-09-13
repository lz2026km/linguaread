interface TrendingEntry {
  query: string;
  count: number;
  lastSearched: number;
  firstSearched: number;
  velocity: number;
}

const TRENDING_KEY = 'linguaread_trending_searches';
const MAX_ENTRIES = 200;
const DECAY_WINDOW = 24 * 60 * 60 * 1000;
const VELOCITY_WINDOW = 60 * 60 * 1000;
const SEASONAL_KEY = 'linguaread_seasonal_trends';

function loadTrending(): TrendingEntry[] {
  try {
    const raw = localStorage.getItem(TRENDING_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTrending(entries: TrendingEntry[]): void {
  try {
    const trimmed = entries
      .sort((a, b) => b.count - a.count)
      .slice(0, MAX_ENTRIES);
    localStorage.setItem(TRENDING_KEY, JSON.stringify(trimmed));
  } catch { /* ignore */ }
}

function applyDecay(entries: TrendingEntry[]): TrendingEntry[] {
  const now = Date.now();
  return entries
    .map(entry => {
      const age = now - entry.lastSearched;
      const decayFactor = Math.exp(-0.693 * age / DECAY_WINDOW);
      return {
        ...entry,
        count: entry.count * decayFactor,
      };
    })
    .filter(entry => entry.count >= 0.1);
}

function computeVelocity(entry: TrendingEntry): number {
  const now = Date.now();
  const recentWindow = now - VELOCITY_WINDOW;
  if (entry.lastSearched < recentWindow) return 0;
  return entry.count / (Math.max(1, (now - entry.firstSearched) / VELOCITY_WINDOW));
}

export function recordSearch(query: string): void {
  const trimmed = query.toLowerCase().trim();
  if (!trimmed || trimmed.length < 2) return;

  let entries = loadTrending();
  entries = applyDecay(entries);

  const existing = entries.find(e => e.query === trimmed);
  const now = Date.now();

  if (existing) {
    existing.count += 1;
    existing.lastSearched = now;
    existing.velocity = computeVelocity(existing);
  } else {
    entries.push({
      query: trimmed,
      count: 1,
      lastSearched: now,
      firstSearched: now,
      velocity: 0,
    });
  }

  saveTrending(entries);
}

export function getTrendingSearches(timeWindow = DECAY_WINDOW): string[] {
  let entries = loadTrending();
  entries = applyDecay(entries);

  const now = Date.now();
  return entries
    .filter(e => now - e.lastSearched <= timeWindow)
    .sort((a, b) => {
      const scoreA = a.count * (1 + a.velocity * 0.5);
      const scoreB = b.count * (1 + b.velocity * 0.5);
      return scoreB - scoreA;
    })
    .slice(0, 15)
    .map(e => e.query);
}

export function getPopularSearches(limit = 10): string[] {
  const entries = loadTrending();
  return entries
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map(e => e.query);
}

export function getSeasonalTrends(): string[] {
  try {
    const raw = localStorage.getItem(SEASONAL_KEY);
    if (raw) {
      const data: Record<string, string[]> = JSON.parse(raw);
      const month = new Date().getMonth();
      const season = month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'autumn';
      return data[season] || [];
    }
  } catch { /* ignore */ }

  return [
    'exam preparation', 'finals', 'grammar review',
    'vocabulary practice', 'reading comprehension',
  ];
}

export function getTrendingDetails(): TrendingEntry[] {
  let entries = loadTrending();
  entries = applyDecay(entries);
  return entries
    .sort((a, b) => b.count - a.count)
    .slice(0, 20)
    .map(e => ({
      ...e,
      velocity: computeVelocity(e),
    }));
}

export function getTrendDirection(query: string): 'up' | 'down' | 'stable' {
  const entries = loadTrending();
  const entry = entries.find(e => e.query === query.toLowerCase().trim());
  if (!entry) return 'stable';

  const velocity = computeVelocity(entry);
  if (velocity > 1.2) return 'up';
  if (velocity < 0.8) return 'down';
  return 'stable';
}

export function getRelatedTrending(query: string): string[] {
  const entries = loadTrending();
  const queryWords = query.toLowerCase().split(/\s+/);

  return entries
    .filter(e => {
      const entryWords = e.query.split(/\s+/);
      return queryWords.some(qw =>
        entryWords.some(ew => ew.includes(qw) || qw.includes(ew))
      ) && e.query !== query.toLowerCase().trim();
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
    .map(e => e.query);
}

export function clearOldTrending(maxAge = 30 * DECAY_WINDOW): void {
  const entries = loadTrending();
  const now = Date.now();
  const filtered = entries.filter(e => now - e.lastSearched <= maxAge);
  saveTrending(filtered);
}

export function getTrendingStats(): {
  totalQueries: number;
  uniqueQueries: number;
  avgCount: number;
  topQuery: string | null;
} {
  const entries = loadTrending();
  if (entries.length === 0) {
    return { totalQueries: 0, uniqueQueries: 0, avgCount: 0, topQuery: null };
  }

  const total = entries.reduce((sum, e) => sum + e.count, 0);
  const sorted = [...entries].sort((a, b) => b.count - a.count);

  return {
    totalQueries: total,
    uniqueQueries: entries.length,
    avgCount: total / entries.length,
    topQuery: sorted[0]?.query || null,
  };
}

export function exportTrendingData(): string {
  return JSON.stringify(loadTrending(), null, 2);
}
