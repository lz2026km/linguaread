import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  trackEvent,
  trackPageView,
  trackAction,
  getEvents,
  getEventCount,
  getEventsByDateRange,
  getEventSummary,
  clearAllEvents,
} from '../analytics/eventBus';

describe('analytics eventBus', () => {
  beforeEach(() => {
    localStorage.clear();
    clearAllEvents();
  });

  afterEach(() => {
    clearAllEvents();
    localStorage.clear();
  });

  it('records events with timestamps and properties', () => {
    trackEvent('search', { query: 'grammar' });
    trackPageView('/articles');
    trackAction('open', 'reader');

    const events = getEvents();
    expect(events).toHaveLength(3);
    expect(events[0]).toMatchObject({ type: 'search', properties: { query: 'grammar' } });
    expect(typeof events[0].timestamp).toBe('string');
    expect(getEventCount('page_view')).toBe(1);
    expect(getEventCount('action')).toBe(1);
  });

  it('filters events by date range', () => {
    trackEvent('old', { value: 1 });
    const start = new Date(Date.now() - 1000).toISOString();
    const end = new Date(Date.now() + 1000).toISOString();
    expect(getEventsByDateRange(start, end).some(event => event.type === 'old')).toBe(true);
    expect(getEventsByDateRange('2000-01-01', '2000-01-02')).toHaveLength(0);
  });

  it('summarises event counts by type', () => {
    trackEvent('a');
    trackEvent('a');
    trackEvent('b');
    const summary = getEventSummary();
    expect(summary.total).toBe(3);
    expect(summary.byType.a).toBe(2);
    expect(summary.byType.b).toBe(1);
  });
});
