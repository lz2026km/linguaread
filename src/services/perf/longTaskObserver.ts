/**
 * Long task detection using PerformanceObserver.
 * Logs tasks > 50ms and reports to analytics.
 */

// ===== Types =====

export interface LongTaskEntry {
  duration: number;
  startTime: number;
  attribution: Array<{
    name: string;
    entryType: string;
    startTime: number;
    duration: number;
  }>;
}

// ===== Constants =====

const LONG_TASK_THRESHOLD_MS = 50;
const REPORT_THROTTLE_MS = 5000;

// ===== State =====

let observer: PerformanceObserver | null = null;
let isObserving = false;
let lastReportTime = 0;
let longTaskCount = 0;
let totalBlockingTime = 0;
const longTasks: LongTaskEntry[] = [];

// ===== Callbacks =====

type LongTaskCallback = (entry: LongTaskEntry) => void;
const callbacks: Set<LongTaskCallback> = new Set();

// ===== Observer =====

export function startObserving(): void {
  if (isObserving) return;
  if (typeof PerformanceObserver === 'undefined') {
    console.warn('PerformanceObserver not supported');
    return;
  }

  try {
    observer = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      for (const entry of entries) {
        const longTask = entry as PerformanceEntry & {
          attribution: LongTaskEntry['attribution'];
        };

        if (longTask.duration > LONG_TASK_THRESHOLD_MS) {
          const taskData: LongTaskEntry = {
            duration: longTask.duration,
            startTime: longTask.startTime,
            attribution: longTask.attribution || [],
          };

          handleLongTask(taskData);
        }
      }
    });

    observer.observe({ type: 'longtask', buffered: true });
    isObserving = true;
  } catch (error) {
    console.warn('[LongTask] Failed to start observer:', error);
  }
}

export function stopObserving(): void {
  if (!isObserving) return;

  try {
    observer?.disconnect();
    observer = null;
    isObserving = false;
  } catch (error) {
    console.warn('[LongTask] Failed to stop observer:', error);
  }
}

// ===== Internal =====

function handleLongTask(entry: LongTaskEntry): void {
  longTaskCount++;
  totalBlockingTime += entry.duration;
  longTasks.push(entry);

  // Keep only last 50 entries
  if (longTasks.length > 50) {
    longTasks.shift();
  }

  // Log in dev
  if (import.meta.env.DEV) {
    console.warn(
      `[LongTask] Detected: ${entry.duration.toFixed(1)}ms at ${entry.startTime.toFixed(0)}ms`,
      entry
    );
  }

  // Throttled analytics report
  const now = Date.now();
  if (now - lastReportTime > REPORT_THROTTLE_MS) {
    lastReportTime = now;
    reportLongTasks();
  }

  // Notify subscribers
  callbacks.forEach(cb => {
    try {
      cb(entry);
    } catch (error) {
   console.warn('[longTaskObserver.ts] Ignored error:', error);
 }
  });
}

function reportLongTasks(): void {
  if (!import.meta.env.PROD) return;

  // Only beacon when a real collector is configured; a static preview has no
  // /api/perf endpoint and the failed request would pollute the console.
  const endpoint = import.meta.env.VITE_PERF_ENDPOINT;
  if (!endpoint) return;

  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        endpoint,
        JSON.stringify({
          count: longTaskCount,
          totalBlockingTime,
          recentTasks: longTasks.slice(-5),
          timestamp: Date.now(),
        })
      );
    }
  } catch (error) {
   console.warn('[longTaskObserver.ts] Ignored error:', error);
 }
}

// ===== Public API =====

export function onLongTask(callback: LongTaskCallback): () => void {
  callbacks.add(callback);
  return () => callbacks.delete(callback);
}

export function getLongTaskStats(): {
  count: number;
  totalBlockingTime: number;
  averageDuration: number;
  recentTasks: LongTaskEntry[];
} {
  return {
    count: longTaskCount,
    totalBlockingTime,
    averageDuration: longTaskCount > 0 ? totalBlockingTime / longTaskCount : 0,
    recentTasks: [...longTasks],
  };
}

export function resetStats(): void {
  longTaskCount = 0;
  totalBlockingTime = 0;
  longTasks.length = 0;
}

export function isObservingTasks(): boolean {
  return isObserving;
}

export default {
  startObserving,
  stopObserving,
  onLongTask,
  getLongTaskStats,
  resetStats,
  isObservingTasks,
};
