import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { useDebounce, useDebouncedCallback, useDebouncedState } from '../../hooks/useDebounce';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useDebounce', () => {
  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 500));
    expect(result.current).toBe('hello');
  });

  it('debounces value updates', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'a', delay: 500 } }
    );
    rerender({ value: 'b', delay: 500 });
    expect(result.current).toBe('a');
    act(() => vi.advanceTimersByTime(500));
    expect(result.current).toBe('b');
    vi.useRealTimers();
  });

  it('cancels pending update on unmount', () => {
    vi.useFakeTimers();
    const { result, unmount, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'a', delay: 500 } }
    );
    rerender({ value: 'b', delay: 500 });
    unmount();
    act(() => vi.advanceTimersByTime(500));
    vi.useRealTimers();
  });
});

describe('useDebouncedCallback', () => {
  it('debounces callback execution', () => {
    vi.useFakeTimers();
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 500));
    act(() => result.current('arg1'));
    expect(callback).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(500));
    expect(callback).toHaveBeenCalledWith('arg1');
    vi.useRealTimers();
  });

  it('cancels previous pending call', () => {
    vi.useFakeTimers();
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 500));
    act(() => result.current('first'));
    act(() => vi.advanceTimersByTime(300));
    act(() => result.current('second'));
    act(() => vi.advanceTimersByTime(500));
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('second');
    vi.useRealTimers();
  });
});

describe('useDebouncedState', () => {
  it('returns immediate and debounced values', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useDebouncedState('initial', 500));
    const [immediate, debounced, setValue] = result.current;
    expect(immediate).toBe('initial');
    expect(debounced).toBe('initial');
    act(() => setValue('updated'));
    const [immediateAfter] = result.current;
    expect(immediateAfter).toBe('updated');
    vi.useRealTimers();
  });
});
