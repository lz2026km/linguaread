import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import {
  LOCAL_DEMO_ACCOUNT_LABEL,
  LOCAL_DEMO_ACCOUNT_NOTE,
  authService,
} from '../authService';

describe('authService local demo account honesty', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('exposes a clear Chinese label and a no-backend note', () => {
    expect(LOCAL_DEMO_ACCOUNT_LABEL).toBe('本地演示账号');
    expect(LOCAL_DEMO_ACCOUNT_NOTE).toContain('没有在线账号服务');
    expect(LOCAL_DEMO_ACCOUNT_NOTE).toContain('仅保存在当前浏览器');
  });

  it('registers into localStorage without any network request', async () => {
    vi.useFakeTimers();
    const pending = authService.register({
      email: 'demo@example.com',
      password: 'password123',
      name: '演示学习者',
    });
    await vi.advanceTimersByTimeAsync(1500);
    const { user } = await pending;

    expect(user.email).toBe('demo@example.com');
    expect(fetch).not.toHaveBeenCalled();
    expect(authService.getCurrentUser()?.email).toBe('demo@example.com');
    expect(localStorage.getItem('linguaread_user')).toContain('演示学习者');
  });
});
