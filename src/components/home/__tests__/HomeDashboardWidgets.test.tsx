import { screen, fireEvent } from '@testing-library/react';
import i18n from '../../../i18n';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import HomeDashboardWidgets from '../HomeDashboardWidgets';
import { dashboardQuotes, dashboardWords, dashboardLeaderboard } from '../homeSummary';

beforeAll(() => {
  if (!('speechSynthesis' in window)) {
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { getVoices: () => [], speak: () => undefined, cancel: () => undefined },
    });
  }
  void i18n.changeLanguage('zh-CN');
});

describe('HomeDashboardWidgets', () => {
  it('mounts the whole widget hub', () => {
    renderWithProviders(<HomeDashboardWidgets />);
    expect(screen.getByTestId('home-dashboard-widgets')).toBeInTheDocument();
  });

  it('provides a lightweight curated word and quote sample', () => {
    expect(dashboardWords.length).toBeGreaterThan(0);
    expect(dashboardQuotes.every((q) => q.text && q.author)).toBe(true);
    expect(dashboardWords[0]).toHaveProperty('phonetic');
  });

  it('keeps the actionable widgets at the top with Chinese labels and a responsive grid', () => {
    const { container } = renderWithProviders(<HomeDashboardWidgets />);

    // 今日目标 / 连续打卡 / 继续学习 are all present and in Chinese.
    expect(screen.getByText('今日目标')).toBeInTheDocument();
    expect(screen.getByText('连续打卡')).toBeInTheDocument();
    expect(screen.getByText('继续学习')).toBeInTheDocument();

    // Primary row is a 2-column tablet / 3-column desktop grid, never cramped
    // into all six widgets at once.
    const grid = container.querySelector('[data-testid="dashboard-primary-grid"]');
    expect(grid?.className).toContain('sm:grid-cols-2');
    expect(grid?.className).toContain('xl:grid-cols-3');

    // Secondary widgets are folded behind the "更多" disclosure.
    expect(screen.getByRole('button', { name: /更多/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('reveals every secondary widget through the 更多 disclosure and tabs', () => {
    renderWithProviders(<HomeDashboardWidgets />);
    const disclosure = screen.getByRole('button', { name: /更多/ });

    // Collapsed: the tabbed content is not mounted yet.
    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    fireEvent.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'true');

    // All four curated widgets become reachable as Chinese-labelled tabs.
    ['每日一词', '每日一言', '排行榜', '最近活动'].forEach((label) => {
      expect(screen.getByRole('tab', { name: label })).toBeInTheDocument();
    });
    expect(screen.getByRole('tab', { name: '每日一词' })).toHaveAttribute('aria-selected', 'true');

    // Default tab renders the word-of-the-day sample.
    expect(dashboardWords.some((w) => screen.queryByText(w.word))).toBe(true);

    // Switching tabs exposes the other widgets and their real data.
    fireEvent.click(screen.getByRole('tab', { name: '排行榜' }));
    expect(screen.getByRole('tab', { name: '排行榜' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(dashboardLeaderboard[0].name)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: '最近活动' }));
    expect(screen.getByRole('tab', { name: '最近活动' })).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(screen.getByRole('tab', { name: '每日一言' }));
    expect(dashboardQuotes.some((q) => screen.queryByText(new RegExp(q.text.slice(0, 12))))).toBe(true);

    // Toggling the disclosure again hides the panel.
    fireEvent.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
  });
});
