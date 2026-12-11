import { renderHook, act, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clearCorpusCache, preloadCorpus, useLazyCorpus } from '../useLazyCorpus';

beforeEach(() => {
  clearCorpusCache();
});

const deferred = <T,>() => {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe('useLazyCorpus', () => {
  it('starts in a loading state and resolves with data', async () => {
    const d = deferred<string[]>();
    const loader = vi.fn(() => d.promise);
    const { result } = renderHook(() => useLazyCorpus('alpha', loader));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();

    await act(async () => {
      d.resolve(['a', 'b']);
      await d.promise;
    });

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(['a', 'b']);
    expect(result.current.error).toBeNull();
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it('shares a single promise for the same key across hooks', async () => {
    const d = deferred<number>();
    const loader = vi.fn(() => d.promise);
    const first = renderHook(() => useLazyCorpus('shared', loader));
    const second = renderHook(() => useLazyCorpus('shared', loader));

    // The loader is deferred to a microtask, but both subscribers must share it.
    await act(async () => {
      await Promise.resolve();
    });
    expect(loader).toHaveBeenCalledTimes(1);

    await act(async () => {
      d.resolve(42);
      await d.promise;
    });

    await waitFor(() => {
      expect(first.result.current.data).toBe(42);
      expect(second.result.current.data).toBe(42);
    });
  });

  it('reuses the cached value for a later subscriber', async () => {
    await act(async () => {
      await preloadCorpus('cached', async () => 'ready');
    });

    const loader = vi.fn(async () => 'should-not-run');
    const { result } = renderHook(() => useLazyCorpus('cached', loader));

    await waitFor(() => expect(result.current.data).toBe('ready'));
    expect(loader).not.toHaveBeenCalled();
  });

  it('surfaces load errors and recovers through retry', async () => {
    const loader = vi
      .fn<[], Promise<string>>()
      .mockRejectedValueOnce(new Error('boom'))
      .mockResolvedValueOnce('fixed');
    const { result } = renderHook(() => useLazyCorpus('retryable', loader));

    await waitFor(() => expect(result.current.error?.message).toBe('boom'));
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);

    await act(async () => {
      result.current.retry();
    });

    await waitFor(() => expect(result.current.data).toBe('fixed'));
    expect(result.current.error).toBeNull();
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it('does not update state after unmount', async () => {
    const d = deferred<string>();
    const loader = vi.fn(() => d.promise);
    const { unmount } = renderHook(() => useLazyCorpus('aborted', loader));

    unmount();
    await act(async () => {
      d.resolve('late');
      await d.promise;
    });

    // The shared promise still settles, but no React state is touched.
    expect(await preloadCorpus('aborted', loader)).toBe('late');
    expect(loader).toHaveBeenCalledTimes(1);
  });
});
