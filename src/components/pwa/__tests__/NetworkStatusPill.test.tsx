import { render, screen, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import NetworkStatusPill from '../NetworkStatusPill';

describe('NetworkStatusPill — clear offline/online feedback from the existing network service', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('explains what still works when offline', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    render(<NetworkStatusPill />);

    const pill = screen.getByRole('status', { name: '离线状态提示' });
    expect(pill).toHaveTextContent('离线中 · 本地功能仍可用');
    expect(pill).toHaveTextContent('已缓存内容与本地学习引擎可继续使用');
    expect(pill).toHaveTextContent('联网后自动补传本机进度');
  });

  it('shows a short reconnect note that disappears on its own', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    render(<NetworkStatusPill />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    act(() => { window.dispatchEvent(new Event('offline')); });
    expect(screen.getByRole('status', { name: '离线状态提示' })).toBeInTheDocument();

    act(() => { window.dispatchEvent(new Event('online')); });
    expect(screen.getByRole('status', { name: '恢复在线状态提示' })).toHaveTextContent('已恢复在线');

    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
