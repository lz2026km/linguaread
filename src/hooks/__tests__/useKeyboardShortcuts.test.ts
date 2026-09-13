import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { useKeyboardShortcuts, useSingleShortcut } from '../../hooks/useKeyboardShortcuts';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useKeyboardShortcuts', () => {
  it('registers shortcuts and returns metadata', () => {
    const handler = vi.fn();
    const { result } = renderHook(() =>
      useKeyboardShortcuts([
        { key: 'k', ctrl: true, handler, description: 'Open search' },
      ])
    );
    expect(result.current.registeredShortcuts).toHaveLength(1);
    expect(result.current.registeredShortcuts[0].description).toBe('Open search');
  });

  it('fires handler on matching key', () => {
    const handler = vi.fn();
    renderHook(() =>
      useKeyboardShortcuts([
        { key: 'a', handler },
      ])
    );
    const event = new KeyboardEvent('keydown', { key: 'a' });
    window.dispatchEvent(event);
    expect(handler).toHaveBeenCalled();
  });

  it('does not fire for disabled bindings', () => {
    const handler = vi.fn();
    renderHook(() =>
      useKeyboardShortcuts([
        { key: 'b', handler, enabled: false },
      ])
    );
    const event = new KeyboardEvent('keydown', { key: 'b' });
    window.dispatchEvent(event);
    expect(handler).not.toHaveBeenCalled();
  });

  it('ignores input fields by default', () => {
    const handler = vi.fn();
    renderHook(() =>
      useKeyboardShortcuts([
        { key: 'c', handler },
      ])
    );
    const input = document.createElement('input');
    document.body.appendChild(input);
    input.focus();
    const event = new KeyboardEvent('keydown', { key: 'c', bubbles: true });
    input.dispatchEvent(event);
    expect(handler).not.toHaveBeenCalled();
    document.body.removeChild(input);
  });
});

describe('useSingleShortcut', () => {
  it('fires handler on matching key', () => {
    const handler = vi.fn();
    renderHook(() => useSingleShortcut('x', handler));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'x' }));
    expect(handler).toHaveBeenCalled();
  });

  it('does not fire when disabled', () => {
    const handler = vi.fn();
    renderHook(() => useSingleShortcut('y', handler, { enabled: false }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'y' }));
    expect(handler).not.toHaveBeenCalled();
  });
});
