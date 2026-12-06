/**
 * Core Web Vitals monitoring for LinguaRead.
 * Measures LCP, FID, CLS, FCP, TTFB and reports metrics.
 */

// ===== Types =====

export interface WebVitalMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
  timestamp: number;
}

export interface VitalsSummary {
  lcp: number | null;
  fid: number | null;
  cls: number | null;
  fcp: number | null;
  ttfb: number | null;
  engagementTime: number;
}

// ===== Metric Storage =====

const metrics: Map<string, WebVitalMetric> = new Map();
let engagementStartTime = Date.now();
let totalEngagementTime = 0;
let isPageVisible = true;

// ===== Rating Thresholds =====

const LCP_THRESHOLDS = { good: 2500, poor: 4000 };
const FID_THRESHOLDS = { good: 100, poor: 300 };
const CLS_THRESHOLDS = { good: 0.1, poor: 0.25 };
const FCP_THRESHOLDS = { good: 1800, poor: 3000 };
const TTFB_THRESHOLDS = { good: 800, poor: 1800 };

function getRating(
  value: number,
  thresholds: { good: number; poor: number }
): 'good' | 'needs-improvement' | 'poor' {
  if (value <= thresholds.good) return 'good';
  if (value <= thresholds.poor) return 'needs-improvement';
  return 'poor';
}

// ===== Reporting =====

function reportMetric(metric: WebVitalMetric): void {
  if (import.meta.env.DEV) {
    const emoji = metric.rating === 'good' ? '✅' : metric.rating === 'needs-improvement' ? '⚠️' : '❌';
    console.log(
      `${emoji} [Web Vitals] ${metric.name}: ${metric.value.toFixed(1)} (${metric.rating})`,
      metric
    );
  }

  // Store metric
  metrics.set(metric.name, metric);

  // Send to analytics in production
  if (import.meta.env.PROD && typeof window !== 'undefined') {
    sendToAnalytics(metric);
  }
}

// Only report when a backend endpoint is configured; otherwise the static
// preview/site would log a 404 for every metric.
const VITALS_ENDPOINT = (import.meta.env.VITE_VITALS_ENDPOINT as string | undefined) || '';

function sendToAnalytics(metric: WebVitalMetric): void {
  if (!VITALS_ENDPOINT) return;
  try {
    // Use sendBeacon if available for reliable delivery
    if (navigator.sendBeacon) {
      const payload = JSON.stringify({
        name: metric.name,
        value: metric.value,
        rating: metric.rating,
        id: metric.id,
        timestamp: metric.timestamp,
      });
      navigator.sendBeacon(VITALS_ENDPOINT, payload);
    }
  } catch (error) {
   console.warn('[webVitals.ts] Ignored error:', error);
 }
}

// ===== LCP: Largest Contentful Paint =====

let lcpObserver: PerformanceObserver | null = null;

export function measureLCP(): void {
  if (typeof PerformanceObserver === 'undefined') return;
  if (lcpObserver) return;

  try {
    lcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const lastEntry = entries[entries.length - 1] as PerformanceEntry & {
        renderTime: number;
        loadTime: number;
      };

      const value = lastEntry.renderTime || lastEntry.loadTime;
      if (value > 0) {
        reportMetric({
          name: 'LCP',
          value,
          rating: getRating(value, LCP_THRESHOLDS),
          delta: value,
          id: `lcp-${Date.now()}`,
          timestamp: Date.now(),
        });
      }
    });

    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
  } catch (error) {
   console.warn('[webVitals.ts] Ignored error:', error);
 }
}

// ===== FID: First Input Delay =====

let fidObserver: PerformanceObserver | null = null;

export function measureFID(): void {
  if (typeof PerformanceObserver === 'undefined') return;
  if (fidObserver) return;

  try {
    fidObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      for (const entry of entries) {
        const fidEntry = entry as PerformanceEntry & {
          processingStart: number;
        };
        const value = fidEntry.processingStart - fidEntry.startTime;
        if (value >= 0) {
          reportMetric({
            name: 'FID',
            value,
            rating: getRating(value, FID_THRESHOLDS),
            delta: value,
            id: `fid-${Date.now()}`,
            timestamp: Date.now(),
          });
        }
      }
    });

    fidObserver.observe({ type: 'first-input', buffered: true });
  } catch (error) {
   console.warn('[webVitals.ts] Ignored error:', error);
 }
}

// ===== CLS: Cumulative Layout Shift =====

let clsObserver: PerformanceObserver | null = null;
let clsValue = 0;
const clsEntries: PerformanceEntry[] = [];

export function measureCLS(): void {
  if (typeof PerformanceObserver === 'undefined') return;
  if (clsObserver) return;

  try {
    clsObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();

      for (const entry of entries) {
        const layoutShiftEntry = entry as PerformanceEntry & {
          hadRecentInput: boolean;
          value: number;
        };

        // Skip entries with recent user input
        if (!layoutShiftEntry.hadRecentInput) {
          clsValue += layoutShiftEntry.value;
          clsEntries.push(entry);
        }
      }

      reportMetric({
        name: 'CLS',
        value: clsValue,
        rating: getRating(clsValue, CLS_THRESHOLDS),
        delta: clsValue,
        id: `cls-${Date.now()}`,
        timestamp: Date.now(),
      });
    });

    clsObserver.observe({ type: 'layout-shift', buffered: true });
  } catch (error) {
   console.warn('[webVitals.ts] Ignored error:', error);
 }
}

// ===== FCP: First Contentful Paint =====

let fcpObserver: PerformanceObserver | null = null;

export function measureFCP(): void {
  if (typeof PerformanceObserver === 'undefined') return;
  if (fcpObserver) return;

  try {
    fcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      for (const entry of entries) {
        if (entry.name === 'first-contentful-paint') {
          reportMetric({
            name: 'FCP',
            value: entry.startTime,
            rating: getRating(entry.startTime, FCP_THRESHOLDS),
            delta: entry.startTime,
            id: `fcp-${Date.now()}`,
            timestamp: Date.now(),
          });
        }
      }
    });

    fcpObserver.observe({ type: 'paint', buffered: true });
  } catch (error) {
   console.warn('[webVitals.ts] Ignored error:', error);
 }
}

// ===== TTFB: Time to First Byte =====

let ttfbReported = false;

export function measureTTFB(): void {
  if (ttfbReported) return;

  try {
    const navigationEntries = performance.getEntriesByType('navigation');
    if (navigationEntries.length > 0) {
      const nav = navigationEntries[0] as PerformanceNavigationTiming;
      const value = nav.responseStart - nav.requestStart;
      if (value >= 0) {
        ttfbReported = true;
        reportMetric({
          name: 'TTFB',
          value,
          rating: getRating(value, TTFB_THRESHOLDS),
          delta: value,
          id: `ttfb-${Date.now()}`,
          timestamp: Date.now(),
        });
      }
    }
  } catch (error) {
   console.warn('[webVitals.ts] Ignored error:', error);
 }
}

// ===== Engagement Time Tracking =====

let visibilityCleanup: (() => void) | null = null;

function handleVisibilityChange(): void {
  if (document.hidden) {
    if (isPageVisible) {
      totalEngagementTime += Date.now() - engagementStartTime;
      isPageVisible = false;
    }
  } else {
    engagementStartTime = Date.now();
    isPageVisible = true;
  }
}

/** Returns an unsubscribe function so callers can detach the listener. */
export function onVisibilityChange(): () => void {
  if (visibilityCleanup) return visibilityCleanup;

  document.addEventListener('visibilitychange', handleVisibilityChange);
  visibilityCleanup = () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    visibilityCleanup = null;
  };
  return visibilityCleanup;
}

function getEngagementTime(): number {
  if (isPageVisible) {
    return totalEngagementTime + (Date.now() - engagementStartTime);
  }
  return totalEngagementTime;
}

// ===== Summary =====

export function getVitalsSummary(): VitalsSummary {
  return {
    lcp: metrics.get('LCP')?.value ?? null,
    fid: metrics.get('FID')?.value ?? null,
    cls: metrics.get('CLS')?.value ?? null,
    fcp: metrics.get('FCP')?.value ?? null,
    ttfb: metrics.get('TTFB')?.value ?? null,
    engagementTime: getEngagementTime(),
  };
}

export function getAllMetrics(): WebVitalMetric[] {
  return Array.from(metrics.values());
}

// ===== Init =====

export function initWebVitals(): void {
  measureLCP();
  measureFID();
  measureCLS();
  measureFCP();
  measureTTFB();
  onVisibilityChange();
}

// ===== Cleanup =====

export function disconnectWebVitals(): void {
  lcpObserver?.disconnect();
  fidObserver?.disconnect();
  clsObserver?.disconnect();
  fcpObserver?.disconnect();
  lcpObserver = null;
  fidObserver = null;
  clsObserver = null;
  fcpObserver = null;
  visibilityCleanup?.();
  metrics.clear();
}

export default {
  initWebVitals,
  disconnectWebVitals,
  getVitalsSummary,
  getAllMetrics,
  measureLCP,
  measureFID,
  measureCLS,
  measureFCP,
  measureTTFB,
  onVisibilityChange,
};
