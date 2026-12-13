import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { AuthProvider } from '../../context/AuthContext';
import { SubscriptionProvider } from '../../context/SubscriptionContext';
import { ToastProvider } from '../../components/ui/Toast';
import LeaderboardPage from '../LeaderboardPage';
import AnalyticsPage from '../AnalyticsPage';
import ChatPage from '../ChatPage';
import { ProfilePage } from '../ProfilePage';

function renderPage(ui: React.ReactElement) {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <SubscriptionProvider>
          <AppProvider>
            <ToastProvider>{ui}</ToastProvider>
          </AppProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

beforeAll(() => {
  class ResizeObserverMock {
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
  }
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver = ResizeObserverMock;
});

describe('demo-data honesty on owned pages', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('leaderboard labels other users as demo and shows an empty state with no local data', () => {
    renderPage(<LeaderboardPage />);

    expect(screen.getByText(/暂无本地学习数据/)).toBeInTheDocument();
    expect(screen.getByText(/其他用户与积分为本地模拟/)).toBeInTheDocument();
    expect(screen.getAllByText('演示').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/未连接在线排行榜服务/).length).toBeGreaterThan(0);
    expect(screen.getByText(/第 1 \/ \d+ 页/)).toBeInTheDocument();
    expect(document.body.textContent).not.toContain('与社区一起进步');
  });

  it('analytics removes hard-coded deltas and states where numbers come from', () => {
    renderPage(<AnalyticsPage />);
    const text = document.body.textContent ?? '';
    for (const fake of ['+12%', '+8%', '+15%', '+5%', '提升了 20%', '保持率约为 85%']) {
      expect(text).not.toContain(fake);
    }
    expect(text).toContain('本地无按周时长记录');
    expect(text).toContain('本周 / 上周对比来自本机');
  });

  it('chat labels contacts as demo and states that no backend is connected', () => {
    renderPage(<ChatPage />);
    expect(screen.getAllByText('演示联系人').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/未连接真实消息服务/).length).toBeGreaterThan(0);
  });

  it('profile shows an explicit local demo account badge and note', () => {
    renderPage(<ProfilePage />);
    expect(screen.getByText('本地演示账号')).toBeInTheDocument();
    expect(screen.getByText(/账号资料仅保存在当前浏览器/)).toBeInTheDocument();
  });
});
