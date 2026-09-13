interface SearchEvent {
  query: string;
  resultCount: number;
  clickedResultId?: string;
  clickedResultPosition?: number;
  timestamp: number;
  duration?: number;
}

interface SearchTrend {
  date: string;
  count: number;
}

const ANALYTICS_KEY = 'linguaread_search_analytics';
const MAX_EVENTS = 1000;

function loadEvents(): SearchEvent[] {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveEvents(events: SearchEvent[]): void {
  try {
    const trimmed = events.slice(-MAX_EVENTS);
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(trimmed));
  } catch { /* ignore */ }
}

export function trackSearch(query: string, resultCount: number, clickedResult?: { id: string; position: number }): void {
  const events = loadEvents();
  events.push({
    query: query.toLowerCase().trim(),
    resultCount,
    clickedResultId: clickedResult?.id,
    clickedResultPosition: clickedResult?.position,
    timestamp: Date.now(),
  });
  saveEvents(events);
}

export function trackSearchDuration(query: string, duration: number): void {
  const events = loadEvents();
  const lastEvent = events.filter(e => e.query === query.toLowerCase().trim()).pop();
  if (lastEvent) {
    lastEvent.duration = duration;
    saveEvents(events);
  }
}

export function getTopQueries(limit = 10): Array<{ query: string; count: number }> {
  const events = loadEvents();
  const counts = new Map<string, number>();
  for (const e of events) {
    counts.set(e.query, (counts.get(e.query) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([query, count]) => ({ query, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getNoResultQueries(): string[] {
  const events = loadEvents();
  const noResult = new Set<string>();
  for (const e of events) {
    if (e.resultCount === 0) noResult.add(e.query);
  }
  return Array.from(noResult);
}

export function getSearchTrends(days = 30): SearchTrend[] {
  const events = loadEvents();
  const now = Date.now();
  const cutoff = now - days * 24 * 60 * 60 * 1000;
  const recent = events.filter(e => e.timestamp > cutoff);

  const dateCounts = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    const d = new Date(now - i * 24 * 60 * 60 * 1000);
    dateCounts.set(d.toISOString().split('T')[0], 0);
  }

  for (const e of recent) {
    const dateStr = new Date(e.timestamp).toISOString().split('T')[0];
    dateCounts.set(dateStr, (dateCounts.get(dateStr) || 0) + 1);
  }

  return Array.from(dateCounts.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getAverageClickPosition(): number {
  const events = loadEvents();
  const positions = events
    .filter(e => e.clickedResultPosition !== undefined)
    .map(e => e.clickedResultPosition!);
  if (positions.length === 0) return 0;
  return positions.reduce((s, p) => s + p, 0) / positions.length;
}

export function getCTR(): number {
  const events = loadEvents();
  if (events.length === 0) return 0;
  const clicked = events.filter(e => e.clickedResultId).length;
  return clicked / events.length;
}

export function getSearchVolume(): number {
  return loadEvents().length;
}

export function getAverageResultsPerQuery(): number {
  const events = loadEvents();
  if (events.length === 0) return 0;
  return events.reduce((s, e) => s + e.resultCount, 0) / events.length;
}

export function getPeakSearchHour(): number {
  const events = loadEvents();
  const hourCounts = new Array(24).fill(0);
  for (const e of events) {
    const hour = new Date(e.timestamp).getHours();
    hourCounts[hour]++;
  }
  return hourCounts.indexOf(Math.max(...hourCounts));
}

export interface SearchAnalyticsSummary {
  totalSearches: number;
  uniqueQueries: number;
  topQueries: Array<{ query: string; count: number }>;
  noResultQueries: string[];
  averageClickPosition: number;
  ctr: number;
  averageResultsPerQuery: number;
  peakHour: number;
  trends: SearchTrend[];
}

export function getSearchAnalyticsSummary(): SearchAnalyticsSummary {
  return {
    totalSearches: getSearchVolume(),
    uniqueQueries: new Set(loadEvents().map(e => e.query)).size,
    topQueries: getTopQueries(10),
    noResultQueries: getNoResultQueries(),
    averageClickPosition: getAverageClickPosition(),
    ctr: getCTR(),
    averageResultsPerQuery: getAverageResultsPerQuery(),
    peakHour: getPeakSearchHour(),
    trends: getSearchTrends(30),
  };
}

export function clearAnalytics(): void {
  localStorage.removeItem(ANALYTICS_KEY);
}
