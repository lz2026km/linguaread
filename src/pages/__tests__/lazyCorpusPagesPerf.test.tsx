import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { ToastProvider } from '../../components/ui/Toast';
import { clearCorpusCache } from '../../hooks/useLazyCorpus';
import ArticlesListPage from '../ArticlesListPage';
import BlogPage from '../BlogPage';
import CoursesListPage from '../CoursesListPage';
import DailyQuotePage from '../DailyQuotePage';
import SearchPage from '../SearchPage';
import VocabularyExplorerPage from '../VocabularyExplorerPage';

beforeAll(() => {
  class ResizeObserverMock {
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
  }
  class IntersectionObserverMock {
    root = null;
    rootMargin = '';
    thresholds = [];
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
    takeRecords() { return []; }
  }
  const target = globalThis as {
    ResizeObserver?: unknown;
    IntersectionObserver?: unknown;
  };
  target.ResizeObserver = ResizeObserverMock;
  target.IntersectionObserver = IntersectionObserverMock;
});

function renderPage(ui: React.ReactElement) {
  return render(
    <MemoryRouter>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>,
  );
}

describe('lazy corpus pages (perf workstream)', () => {
  it('DailyQuotePage loads lazily, then search filters and clears', async () => {
    clearCorpusCache('dailyQuotes');
    const { container } = renderPage(<DailyQuotePage />);

    expect(container.textContent).toContain('正在加载谚语库');

    await waitFor(
      () => expect(screen.queryByText(/正在加载谚语库/)).not.toBeInTheDocument(),
      { timeout: 30000 },
    );
    // Header count is only rendered once the corpus is available.
    expect(screen.getByText(/^\d+ 条$/).textContent).not.toMatch(/^0 条$/);

    const user = userEvent.setup();
    const input = screen.getByRole('textbox', { name: '搜索谚语或作者' });
    await user.type(input, 'zzzz-no-such-quote');
    expect(await screen.findByText('未找到匹配的谚语')).toBeInTheDocument();

    await user.clear(input);
    await waitFor(() =>
      expect(screen.queryByText('未找到匹配的谚语')).not.toBeInTheDocument(),
    );
  }, 60000);

  it('BlogPage shows the Chinese loading state, then category/search still work', async () => {
    clearCorpusCache('blogPosts');
    const { container } = renderPage(<BlogPage />);

    expect(container.textContent).toContain('正在加载博客文章库');

    await waitFor(
      () => expect(container.textContent).not.toContain('正在加载博客文章库'),
      { timeout: 30000 },
    );
    // Category chips and post cards come from the lazily loaded corpus.
    expect(screen.getByRole('button', { name: '全部' })).toBeInTheDocument();
    expect(screen.getAllByText(/\d+ min( read)?$/).length).toBeGreaterThan(0);

    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText('Search articles...'), 'zzzz-no-match');
    expect(await screen.findByText('No articles found')).toBeInTheDocument();
  }, 60000);

  it('CoursesListPage loads the course corpus lazily and keeps counts intact', async () => {
    clearCorpusCache('courses');
    const { container } = renderPage(<CoursesListPage />);

    expect(container.textContent).toContain('正在加载课程库');

    await waitFor(
      () => expect(container.textContent).not.toContain('正在加载课程库'),
      { timeout: 120000 },
    );
    expect(screen.getByText(/共 \d+ 门/).textContent).toMatch(/共 [1-9]\d* 门/);
    expect(screen.getAllByText(/个单元/).length).toBeGreaterThan(0);
  }, 180000);

  it('VocabularyExplorerPage loads lazily and search still filters', async () => {
    clearCorpusCache('vocabularyExplorer');
    const { container } = renderPage(<VocabularyExplorerPage />);

    expect(container.textContent).toContain('正在加载词汇库');

    await waitFor(
      () => expect(container.textContent).not.toContain('正在加载词汇库'),
      { timeout: 120000 },
    );
    expect(container.querySelectorAll('article').length).toBeGreaterThan(0);

    const user = userEvent.setup();
    await user.type(screen.getByRole('searchbox', { name: '搜索词汇' }), 'hello');
    await waitFor(() => {
      const headings = Array.from(container.querySelectorAll('article h3')).map((node) => node.textContent);
      expect(headings).toContain('hello');
      expect(headings.length).toBeLessThan(48);
    });
  }, 180000);

  it('ArticlesListPage renders from the compact index immediately and the search overlay still filters', async () => {
    clearCorpusCache('articles');
    const { container } = renderPage(<ArticlesListPage />);

    // No heavy-corpus loading state: the list renders from the generated index
    // on the very first commit, before any full article module is requested.
    expect(container.textContent).not.toContain('正在加载文章库');
    expect(screen.getByText(/共 \d+ 篇/).textContent).toMatch(/共 [1-9]\d* 篇/);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: '搜索文章' }));
    await user.type(screen.getByPlaceholderText('搜索文章名..'), 'zzzz-no-such-article');
    expect(await screen.findByText('未找到相关文章')).toBeInTheDocument();
  }, 60000);

  it('SearchPage renders its chrome immediately, prepares the quick index and still returns results', async () => {
    clearCorpusCache('searchQuickIndex');
    const { container } = render(
      <MemoryRouter>
        <AppProvider>
          <ToastProvider>
            <SearchPage />
          </ToastProvider>
        </AppProvider>
      </MemoryRouter>,
    );

    // Chrome + empty-state preview render on the first commit (no blocking on
    // the old combined 50+ MB corpus).
    expect(screen.getByRole('textbox', { name: '搜索关键词' })).toBeInTheDocument();
    expect(container.textContent).toContain('精选内容速览');

    await waitFor(
      () => {
        expect(container.textContent).toContain('快速索引已就绪');
        expect(container.textContent).not.toContain('正在加载搜索索引');
        expect(container.textContent).not.toContain('搜索索引加载失败');
      },
      { timeout: 30000 },
    );

    expect(screen.getByText(/快速索引已就绪/).textContent).toContain('文章 2375');

    const user = userEvent.setup();
    await user.type(screen.getByRole('textbox', { name: '搜索关键词' }), 'the');
    await waitFor(
      () =>
        expect(
          screen.getAllByText(/📄 文章|📖 语法|📕 课程|📝 试卷|✅ 测验/).length,
        ).toBeGreaterThan(0),
      { timeout: 30000 },
    );
  }, 60000);
});
