export interface AnalyticsEvent {
  type: string;
  properties: Record<string, unknown>;
  timestamp: string;
}

const STORAGE_KEY = 'linguaread_analytics';
const MAX_EVENTS = 5000;
const FLUSH_DELAY_MS = 1500;

/**
 * Events are appended to an in-memory array and persisted in batches. The
 * previous implementation parsed and re-stringified up to 5,000 events on every
 * single tracked interaction.
 */
let memoryEvents: AnalyticsEvent[] | null = null;
let flushTimer: ReturnType<typeof setTimeout> | null = null;

function readStoredEvents(): AnalyticsEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getMemoryEvents(): AnalyticsEvent[] {
  if (memoryEvents === null) memoryEvents = readStoredEvents();
  return memoryEvents;
}

function writeEvents(events: AnalyticsEvent[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events.slice(-MAX_EVENTS)));
  } catch {
    // Quota errors must not break the app.
  }
}

function flushEvents(): void {
  if (flushTimer !== null) {
    clearTimeout(flushTimer);
    flushTimer = null;
  }
  if (memoryEvents !== null) writeEvents(memoryEvents);
}

function scheduleFlush(): void {
  if (flushTimer !== null) return;
  flushTimer = setTimeout(flushEvents, FLUSH_DELAY_MS);
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushEvents);
}

export function trackEvent(type: string, properties: Record<string, unknown> = {}): void {
  const events = getMemoryEvents();
  events.push({
    type,
    properties,
    timestamp: new Date().toISOString(),
  });
  if (events.length > MAX_EVENTS * 2) events.splice(0, events.length - MAX_EVENTS);
  scheduleFlush();
}

export function trackPageView(path: string): void {
  trackEvent('page_view', { path });
}

export function trackAction(action: string, target: string): void {
  trackEvent('action', { action, target });
}

export function getEvents(): AnalyticsEvent[] {
  return getMemoryEvents().slice(-MAX_EVENTS);
}

export function getEventCount(type: string): number {
  return getMemoryEvents().filter((e) => e.type === type).length;
}

export function getEventsByDateRange(start: string, end: string): AnalyticsEvent[] {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return getMemoryEvents().filter((e) => {
    const d = new Date(e.timestamp);
    return d >= startDate && d <= endDate;
  });
}

export function clearOldEvents(keepDays: number = 30): void {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - keepDays);
  memoryEvents = getMemoryEvents().filter((e) => new Date(e.timestamp) >= cutoff);
  flushEvents();
}

export function getEventSummary(): { total: number; byType: Record<string, number> } {
  const events = getMemoryEvents();
  const byType: Record<string, number> = {};
  for (const e of events) {
    byType[e.type] = (byType[e.type] ?? 0) + 1;
  }
  return { total: events.length, byType };
}

export function clearAllEvents(): void {
  memoryEvents = [];
  flushEvents();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
