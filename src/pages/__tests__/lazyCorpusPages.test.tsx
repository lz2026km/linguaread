import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { clearCorpusCache } from '../../hooks/useLazyCorpus';
import CollocationsPage from '../CollocationsPage';
import TestPrepPage from '../TestPrepPage';

function renderPage(ui: React.ReactElement) {
  return render(
    <MemoryRouter>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>,
  );
}

describe('lazy corpus pages', () => {
  it('shows a Chinese loading state first, then the real collocation list', async () => {
    clearCorpusCache('collocations');
    renderPage(<CollocationsPage />);

    expect(screen.getAllByText(/正在加载搭配词库/).length).toBeGreaterThan(0);

    await waitFor(
      () => expect(screen.getByPlaceholderText('搜索搭配 / 中文释义')).toBeInTheDocument(),
      { timeout: 30000 },
    );
    // Filtering UI is still present after the corpus arrives.
    expect(screen.getByRole('button', { name: '全部' })).toBeInTheDocument();
    expect(screen.queryByText(/正在加载/)).not.toBeInTheDocument();
  }, 60000);

  it('TestPrepPage has no teaser copy and exposes a real 2,800-question browser', async () => {
    clearCorpusCache('testPrep');
    const { container } = renderPage(<TestPrepPage />);

    expect(container.textContent).not.toContain('敬请期待');
    expect(container.textContent).not.toMatch(/coming soon/i);

    const user = userEvent.setup();
    await user.click(
      await screen.findByRole('tab', { name: /题库浏览/ }, { timeout: 30000 }),
    );

    expect(screen.getByPlaceholderText('搜索题干或中文释义')).toBeInTheDocument();
    expect(screen.getByLabelText('按考试筛选')).toBeInTheDocument();
    expect(screen.getByLabelText('按难度筛选')).toBeInTheDocument();

    await waitFor(
      () => expect(screen.getByRole('tab', { name: /题库浏览（2800）/ })).toBeInTheDocument(),
      { timeout: 30000 },
    );

    const tablist = screen.getByRole('tablist');
    expect(within(tablist).getByRole('tab', { name: /题库浏览（2800）/ })).toBeInTheDocument();

    // Filtering by difficulty keeps the browser usable.
    await user.selectOptions(screen.getByLabelText('按难度筛选'), 'easy');
    expect(screen.getByLabelText('按难度筛选')).toHaveValue('easy');
    expect(screen.getAllByRole('button', { name: '查看答案' }).length).toBeGreaterThan(0);
  }, 60000);
});
