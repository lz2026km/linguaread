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
const FLUSH_DELAY_MS = 1200;

/**
 * In-memory event log flushed in batches. Every tracked search used to
 * JSON.parse + JSON.stringify the whole 1,000-event array.
 */
let memoryEvents: SearchEvent[] | null = null;
let flushTimer: ReturnType<typeof setTimeout> | null = null;

function readStoredEvents(): SearchEvent[] {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getEvents(): SearchEvent[] {
  if (memoryEvents === null) memoryEvents = readStoredEvents();
  return memoryEvents;
}

function flushEvents(): void {
  if (flushTimer !== null) {
    clearTimeout(flushTimer);
    flushTimer = null;
  }
  if (memoryEvents === null) return;
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(memoryEvents.slice(-MAX_EVENTS)));
  } catch {
    // ignore quota errors
  }
}

function scheduleFlush(): void {
  if (flushTimer !== null) return;
  flushTimer = setTimeout(flushEvents, FLUSH_DELAY_MS);
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushEvents);
}

export function trackSearch(query: string, resultCount: number, clickedResult?: { id: string; position: number }): void {
  const events = getEvents();
  events.push({
    query: query.toLowerCase().trim(),
    resultCount,
    clickedResultId: clickedResult?.id,
    clickedResultPosition: clickedResult?.position,
    timestamp: Date.now(),
  });
  if (events.length > MAX_EVENTS * 2) events.splice(0, events.length - MAX_EVENTS);
  scheduleFlush();
}

export function trackSearchDuration(query: string, duration: number): void {
  const events = getEvents();
  const normalized = query.toLowerCase().trim();
  for (let i = events.length - 1; i >= 0; i--) {
    if (events[i].query === normalized) {
      events[i].duration = duration;
      scheduleFlush();
      return;
    }
  }
}

export function getTopQueries(limit = 10): Array<{ query: string; count: number }> {
  const counts = new Map<string, number>();
  for (const e of getEvents()) {
    counts.set(e.query, (counts.get(e.query) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([query, count]) => ({ query, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getNoResultQueries(): string[] {
  const noResult = new Set<string>();
  for (const e of getEvents()) {
    if (e.resultCount === 0) noResult.add(e.query);
  }
  return Array.from(noResult);
}

export function getSearchTrends(days = 30): SearchTrend[] {
  const events = getEvents();
  const now = Date.now();
  const cutoff = now - days * 24 * 60 * 60 * 1000;

  const dateCounts = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    const d = new Date(now - i * 24 * 60 * 60 * 1000);
    dateCounts.set(d.toISOString().split('T')[0], 0);
  }

  for (const e of events) {
    if (e.timestamp <= cutoff) continue;
    const dateStr = new Date(e.timestamp).toISOString().split('T')[0];
    dateCounts.set(dateStr, (dateCounts.get(dateStr) || 0) + 1);
  }

  return Array.from(dateCounts.entries())
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getAverageClickPosition(): number {
  const positions = getEvents()
    .filter(e => e.clickedResultPosition !== undefined)
    .map(e => e.clickedResultPosition!);
  if (positions.length === 0) return 0;
  return positions.reduce((s, p) => s + p, 0) / positions.length;
}

export function getCTR(): number {
  const events = getEvents();
  if (events.length === 0) return 0;
  const clicked = events.filter(e => e.clickedResultId).length;
  return clicked / events.length;
}

export function getSearchVolume(): number {
  return getEvents().length;
}

export function getAverageResultsPerQuery(): number {
  const events = getEvents();
  if (events.length === 0) return 0;
  return events.reduce((s, e) => s + e.resultCount, 0) / events.length;
}

export function getPeakSearchHour(): number {
  const hourCounts = new Array(24).fill(0);
  for (const e of getEvents()) {
    hourCounts[new Date(e.timestamp).getHours()]++;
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
    uniqueQueries: new Set(getEvents().map(e => e.query)).size,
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
  memoryEvents = [];
  flushEvents();
  try {
    localStorage.removeItem(ANALYTICS_KEY);
  } catch {
    // ignore
  }
}
