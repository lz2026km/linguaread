import { useCallback, useEffect, useRef, useState } from 'react';

/** A function that resolves a heavy corpus module (normally a dynamic import). */
export type CorpusLoader<T> = () => Promise<T>;

type CacheStatus = 'pending' | 'resolved' | 'rejected';

interface CacheEntry {
  promise: Promise<unknown>;
  status: CacheStatus;
  value?: unknown;
  error?: unknown;
}

/**
 * Module-level promise cache. One key = one shared promise, no matter how many
 * components ask for it. This is what keeps a 10+ MB corpus from being fetched
 * or evaluated twice when two routes mount in the same tick.
 */
const corpusCache = new Map<string, CacheEntry>();

function toError(value: unknown): Error {
  return value instanceof Error ? value : new Error(String(value));
}

function getEntry<T>(key: string, loader: CorpusLoader<T>): CacheEntry {
  const cached = corpusCache.get(key);
  if (cached) return cached;

  // Defer the loader so a synchronous throw is still reported as a rejection.
  const promise = Promise.resolve().then(loader);
  const entry: CacheEntry = { promise, status: 'pending' };
  corpusCache.set(key, entry);
  promise.then(
    (value) => {
      entry.status = 'resolved';
      entry.value = value;
    },
    (error) => {
      entry.status = 'rejected';
      entry.error = error;
    },
  );
  return entry;
}

function stateFromEntry<T>(key: string): LazyCorpusStateData<T> {
  const entry = corpusCache.get(key);
  if (entry?.status === 'resolved') {
    return { data: entry.value as T, loading: false, error: null };
  }
  if (entry?.status === 'rejected') {
    return { data: null, loading: false, error: toError(entry.error) };
  }
  return { data: null, loading: true, error: null };
}

/** Clear cached corpus state (single key, or everything). Mainly for tests. */
export function clearCorpusCache(key?: string): void {
  if (key === undefined) corpusCache.clear();
  else corpusCache.delete(key);
}

/** Begin loading a corpus without subscribing a component (route prefetch). */
export function preloadCorpus<T>(key: string, loader: CorpusLoader<T>): Promise<T> {
  return getEntry(key, loader).promise as Promise<T>;
}

interface LazyCorpusStateData<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export interface LazyCorpusResult<T> extends LazyCorpusStateData<T> {
  /** Re-run the loader with a fresh promise after a failure. */
  retry: () => void;
}

/**
 * Dynamically load a heavy data module on demand.
 *
 * - `key` identifies one corpus; every caller with the same key shares a single promise.
 * - AbortController-safe: unmounting aborts the subscription so a late resolution
 *   cannot set state on an unmounted component (the shared promise keeps running
 *   for other subscribers).
 * - Exposes a Chinese-friendly loading/error state plus a retry callback.
 */
export function useLazyCorpus<T>(key: string, loader: CorpusLoader<T>): LazyCorpusResult<T> {
  const [state, setState] = useState<LazyCorpusStateData<T>>(() => stateFromEntry<T>(key));
  const [attempt, setAttempt] = useState(0);

  // Loader identity changes every render because callers inline `() => import(...)`.
  // Keep the freshest loader without restarting the effect.
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  useEffect(() => {
    const controller = new AbortController();
    // A retry means "forget the failed promise and try again".
    if (attempt > 0) corpusCache.delete(key);

    const entry = getEntry<T>(key, () => loaderRef.current());

    if (controller.signal.aborted) return () => controller.abort();

    if (entry.status === 'resolved') {
      setState({ data: entry.value as T, loading: false, error: null });
    } else if (entry.status === 'rejected') {
      setState({ data: null, loading: false, error: toError(entry.error) });
    } else {
      setState({ data: null, loading: true, error: null });
    }

    entry.promise.then(
      (value) => {
        if (!controller.signal.aborted) {
          setState({ data: value as T, loading: false, error: null });
        }
      },
      (error) => {
        if (!controller.signal.aborted) {
          setState({ data: null, loading: false, error: toError(error) });
        }
      },
    );

    return () => controller.abort();
  }, [key, attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, retry };
}

export default useLazyCorpus;
