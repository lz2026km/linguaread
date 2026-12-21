import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { useShare } from '../useShare';

type NavigatorWithShare = Navigator & {
  share?: (data: { title?: string; text?: string; url?: string }) => Promise<void>;
  canShare?: (data: { title?: string; text?: string; url?: string }) => boolean;
};

const nav = navigator as NavigatorWithShare;
const originalShare = nav.share;
const originalCanShare = nav.canShare;

function defineShareHandler(value: NavigatorWithShare['share']): void {
  Object.defineProperty(nav, 'share', { configurable: true, writable: true, value });
}

function defineCanShareHandler(value: NavigatorWithShare['canShare']): void {
  if (value === undefined) {
    // Simulate engines that expose share() but not canShare().
    Reflect.deleteProperty(nav, 'canShare');
  } else {
    Object.defineProperty(nav, 'canShare', { configurable: true, writable: true, value });
  }
}

describe('useShare', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    defineShareHandler(vi.fn().mockResolvedValue(undefined));
    defineCanShareHandler(undefined);
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
    defineShareHandler(originalShare);
    if (originalCanShare === undefined) Reflect.deleteProperty(nav, 'canShare');
    else defineCanShareHandler(originalCanShare);
  });

  it('treats data as shareable when canShare is unavailable', () => {
    const { result } = renderHook(() => useShare());
    expect(result.current.isSupported).toBe(true);
    expect(() => result.current.canShare({ title: 'test' })).not.toThrow();
    expect(result.current.canShare({ title: 'test' })).toBe(true);
  });

  it('resets isShared after the timeout', async () => {
    const { result } = renderHook(() => useShare());
    await act(async () => {
      await result.current.share({ title: 'test' });
    });
    expect(result.current.isShared).toBe(true);

    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.isShared).toBe(false);
  });

  it('clears the pending reset timer on unmount', async () => {
    const clearSpy = vi.spyOn(globalThis, 'clearTimeout');
    const { result, unmount } = renderHook(() => useShare());
    await act(async () => {
      await result.current.share({ title: 'test' });
    });

    unmount();
    expect(clearSpy).toHaveBeenCalled();
    expect(() => act(() => vi.advanceTimersByTime(2000))).not.toThrow();
  });

  it('does not report success when the user aborts the share sheet', async () => {
    const abort: DOMException = Object.assign(new Error('aborted'), { name: 'AbortError' });
    defineShareHandler(vi.fn().mockRejectedValue(abort));
    const { result } = renderHook(() => useShare());

    let shared = true;
    await act(async () => {
      shared = await result.current.share({ title: 'test' });
    });
    expect(shared).toBe(false);
    expect(result.current.isShared).toBe(false);
  });

  it('ignores rapid repeat invocations while a share sheet is still open', async () => {
    let resolveShare!: () => void;
    const shareSpy = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveShare = resolve;
        })
    );
    defineShareHandler(shareSpy);
    const { result } = renderHook(() => useShare());

    let first!: Promise<boolean>;
    let second!: Promise<boolean>;
    act(() => {
      first = result.current.share({ title: 'first' });
      second = result.current.share({ title: 'second' });
    });
    await expect(second).resolves.toBe(false);
    expect(shareSpy).toHaveBeenCalledTimes(1);

    resolveShare();
    await act(async () => {
      await expect(first).resolves.toBe(true);
    });
    expect(result.current.isShared).toBe(true);
  });

  it('treats InvalidStateError as a benign already-open share sheet', async () => {
    const busy = Object.assign(new Error('busy'), { name: 'InvalidStateError' });
    defineShareHandler(vi.fn().mockRejectedValue(busy));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useShare());

    let shared = true;
    await act(async () => {
      shared = await result.current.share({ title: 'test' });
    });
    expect(shared).toBe(false);
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
