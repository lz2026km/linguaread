export interface AnalyticsEvent {
  type: string;
  properties: Record<string, unknown>;
  timestamp: string;
}

const STORAGE_KEY = 'linguaread_analytics';
const MAX_EVENTS = 5000;

function getStoredEvents(): AnalyticsEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveEvents(events: AnalyticsEvent[]): void {
  const trimmed = events.slice(-MAX_EVENTS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

export function trackEvent(type: string, properties: Record<string, unknown> = {}): void {
  const events = getStoredEvents();
  events.push({
    type,
    properties,
    timestamp: new Date().toISOString(),
  });
  saveEvents(events);
}

export function trackPageView(path: string): void {
  trackEvent('page_view', { path });
}

export function trackAction(action: string, target: string): void {
  trackEvent('action', { action, target });
}

export function getEvents(): AnalyticsEvent[] {
  return getStoredEvents();
}

export function getEventCount(type: string): number {
  return getStoredEvents().filter((e) => e.type === type).length;
}

export function getEventsByDateRange(start: string, end: string): AnalyticsEvent[] {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return getStoredEvents().filter((e) => {
    const d = new Date(e.timestamp);
    return d >= startDate && d <= endDate;
  });
}

export function clearOldEvents(keepDays: number = 30): void {
  const events = getStoredEvents();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - keepDays);
  const filtered = events.filter((e) => new Date(e.timestamp) >= cutoff);
  saveEvents(filtered);
}

export function getEventSummary(): { total: number; byType: Record<string, number> } {
  const events = getStoredEvents();
  const byType: Record<string, number> = {};
  for (const e of events) {
    byType[e.type] = (byType[e.type] ?? 0) + 1;
  }
  return { total: events.length, byType };
}

export function clearAllEvents(): void {
  localStorage.removeItem(STORAGE_KEY);
}
