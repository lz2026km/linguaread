import { render, renderHook, screen, act, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  useInstallPrompt,
  INSTALL_DISMISS_KEY,
  INSTALL_PROMPT_DELAY_MS,
  type BeforeInstallPromptEvent,
} from '../../../hooks/useInstallPrompt';
import InstallPrompt from '../InstallPrompt';

type Choice = { outcome: 'accepted' | 'dismissed'; platform: string };

function fireInstallPrompt() {
  let resolveChoice!: (choice: Choice) => void;
  const event = new Event('beforeinstallprompt', { cancelable: true }) as BeforeInstallPromptEvent;
  const prompt = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(event, 'prompt', { value: prompt });
  Object.defineProperty(event, 'platforms', { value: ['web'] });
  Object.defineProperty(event, 'userChoice', {
    value: new Promise<Choice>((resolve) => { resolveChoice = resolve; }),
  });
  act(() => { window.dispatchEvent(event); });
  return { event, prompt, resolveChoice };
}

function advanceReady(): void {
  act(() => { vi.advanceTimersByTime(INSTALL_PROMPT_DELAY_MS); });
}

describe('useInstallPrompt / InstallPrompt', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('does not offer install until the browser fires beforeinstallprompt', () => {
    const { result } = renderHook(() => useInstallPrompt());
    expect(result.current.canInstall).toBe(false);
    expect(result.current.ready).toBe(false);
    expect(result.current.dismissed).toBe(false);
  });

  it('captures and prevents the event, then offers install after the dwell delay', () => {
    const { result } = renderHook(() => useInstallPrompt());
    const { event } = fireInstallPrompt();
    expect(event.defaultPrevented).toBe(true);
    expect(result.current.canInstall).toBe(true);
    expect(result.current.ready).toBe(false);

    advanceReady();
    expect(result.current.ready).toBe(true);
  });

  it('returns true and stops prompting when the native sheet is accepted', async () => {
    const { result } = renderHook(() => useInstallPrompt());
    const { prompt, resolveChoice } = fireInstallPrompt();

    let accepted: boolean | undefined;
    await act(async () => {
      const pending = result.current.install();
      resolveChoice({ outcome: 'accepted', platform: 'web' });
      accepted = await pending;
    });

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(accepted).toBe(true);
    expect(result.current.canInstall).toBe(false);
    expect(result.current.ready).toBe(false);
  });

  it('persists a dismissal when the user declines the native sheet', async () => {
    const { result } = renderHook(() => useInstallPrompt());
    const { resolveChoice } = fireInstallPrompt();

    let accepted: boolean | undefined;
    await act(async () => {
      const pending = result.current.install();
      resolveChoice({ outcome: 'dismissed', platform: 'web' });
      accepted = await pending;
    });

    expect(accepted).toBe(false);
    expect(result.current.dismissed).toBe(true);
    expect(result.current.ready).toBe(false);
    expect(window.localStorage.getItem(INSTALL_DISMISS_KEY)).toBe('1');
  });

  it('never offers install again after an explicit dismissal', () => {
    const first = renderHook(() => useInstallPrompt());
    act(() => first.result.current.dismiss());
    first.unmount();

    const second = renderHook(() => useInstallPrompt());
    fireInstallPrompt();
    advanceReady();
    expect(second.result.current.canInstall).toBe(false);
    expect(second.result.current.ready).toBe(false);
    expect(second.result.current.dismissed).toBe(true);
  });

  it('stops offering install after appinstalled', () => {
    const { result } = renderHook(() => useInstallPrompt());
    fireInstallPrompt();
    advanceReady();
    expect(result.current.canInstall).toBe(true);
    expect(result.current.ready).toBe(true);
    act(() => { window.dispatchEvent(new Event('appinstalled')); });
    expect(result.current.canInstall).toBe(false);
    expect(result.current.ready).toBe(false);
  });

  it('waits before rendering the Chinese, accessible banner', () => {
    render(<InstallPrompt />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    fireInstallPrompt();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    advanceReady();
    const banner = screen.getByRole('status', { name: '安装老刘爱英语应用提示' });
    expect(banner).toBeInTheDocument();
    expect(screen.getByText('把老刘爱英语装到主屏幕')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '立即安装' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '暂不安装，不再提示' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '关闭安装提示' })).toBeInTheDocument();
    // Honest capability note: no claim of universal background sync.
    expect(screen.getByText(/后台自动同步仅在 Chromium 浏览器可用/)).toBeInTheDocument();
  });

  it('uses offline-aware Chinese copy when the device is offline', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    render(<InstallPrompt />);
    fireInstallPrompt();
    advanceReady();

    expect(screen.getByText(/当前离线：安装后已缓存的文章与单词仍可离线使用/)).toBeInTheDocument();
  });

  it('hides the banner and remembers the choice when dismissed from the UI', () => {
    render(<InstallPrompt />);
    fireInstallPrompt();
    advanceReady();
    fireEvent.click(screen.getByRole('button', { name: '暂不安装，不再提示' }));

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(window.localStorage.getItem(INSTALL_DISMISS_KEY)).toBe('1');
  });

  it('calls the native prompt from the install button', async () => {
    render(<InstallPrompt />);
    const { prompt, resolveChoice } = fireInstallPrompt();
    advanceReady();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: '立即安装' }));
      resolveChoice({ outcome: 'accepted', platform: 'web' });
    });
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
