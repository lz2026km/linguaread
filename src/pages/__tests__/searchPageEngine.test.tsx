import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { ToastProvider } from '../../components/ui/Toast';
import { resetSharedFullTextClient } from '../../services/search/fullTextClient';
import type {
  FullTextWorkerRequest,
  FullTextWorkerResponse,
  FullTextWorkerSearchResult,
} from '../../services/search/searchWorkerProtocol';
import SearchPage from '../SearchPage';

const { fakeQuickCorpus } = vi.hoisted(() => ({
  fakeQuickCorpus: {
    articles: [
      {
        id: 'a1',
        title: 'Grammar Basics',
        titleZh: '语法基础',
        contentEn: 'English grammar basics for everyday learners.',
        contentZh: '日常英语语法基础。',
        level: 'junior',
        category: 'grammar',
      },
    ],
    grammar: [],
    courses: [],
    exams: { papers: [], questions: [] },
    quiz: [],
  },
}));

vi.mock('../../hooks/useLazyCorpus', () => ({
  useLazyCorpus: () => ({
    data: fakeQuickCorpus,
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
  clearCorpusCache: vi.fn(),
  preloadCorpus: vi.fn(),
}));

class FakeWorker {
  static instances: FakeWorker[] = [];

  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  onmessageerror: ((event: MessageEvent) => void) | null = null;
  requests: FullTextWorkerRequest[] = [];
  terminated = false;

  constructor(_url?: string | URL, _options?: WorkerOptions) {
    FakeWorker.instances.push(this);
  }

  postMessage(request: FullTextWorkerRequest): void {
    this.requests.push(request);
  }

  terminate(): void {
    this.terminated = true;
  }

  emit(message: FullTextWorkerResponse): void {
    this.onmessage?.({ data: message } as MessageEvent);
  }
}

const fullTextResult: FullTextWorkerSearchResult = {
  entry: {
    id: 'grammar-full-1',
    type: 'grammar',
    title: 'Full-Text Grammar Guide',
    titleZh: '全文语法指南',
    content: 'A complete grammar guide indexed by the full-text worker.',
    level: 'junior',
    category: 'grammar',
    tags: ['grammar'],
    metadata: {},
  },
  score: 4.2,
  highlights: [],
  snippet: 'A complete grammar guide indexed by the full-text worker.',
};

function renderSearchPage() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <ToastProvider>
          <SearchPage />
        </ToastProvider>
      </AppProvider>
    </MemoryRouter>,
  );
}

async function emitWorkerMessage(message: FullTextWorkerResponse): Promise<void> {
  const worker = FakeWorker.instances[FakeWorker.instances.length - 1];
  await act(async () => {
    worker.emit(message);
  });
}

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
  const target = globalThis as unknown as {
    ResizeObserver?: unknown;
    IntersectionObserver?: unknown;
  };
  target.ResizeObserver = ResizeObserverMock;
  target.IntersectionObserver = IntersectionObserverMock;
});

beforeEach(() => {
  FakeWorker.instances = [];
  window.localStorage.clear();
  resetSharedFullTextClient();
  vi.stubGlobal('Worker', FakeWorker);
});

afterEach(() => {
  vi.unstubAllGlobals();
  resetSharedFullTextClient();
  window.localStorage.clear();
});

describe('SearchPage full-text engine (worker-backed)', () => {
  it('shows building progress when switching to 全文引擎, then renders results from the worker', async () => {
    renderSearchPage();
    const input = screen.getByRole('textbox', { name: '搜索关键词' });

    fireEvent.change(input, { target: { value: 'grammar' } });
    fireEvent.click(screen.getByRole('button', { name: /全文引擎/ }));

    // Progress state with stage label, progressbar, elapsed readout and cancel.
    expect(screen.getByText('正在构建全文索引…')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: '全文索引构建进度' })).toBeInTheDocument();
    expect(screen.getByText(/已用时/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '取消构建全文索引' })).toBeInTheDocument();
    expect(screen.getByTestId('full-text-progress-bar').className).toContain('animate-pulse');

    // Quick results remain usable while the index builds off the main thread.
    expect(await screen.findByRole('heading', { name: '语法基础' })).toBeInTheDocument();
    expect(screen.getByText('正在构建全文索引…')).toBeInTheDocument();

    expect(FakeWorker.instances).toHaveLength(1);
    const worker = FakeWorker.instances[0];
    expect(worker.requests).toEqual([{ id: 1, type: 'init' }]);

    await emitWorkerMessage({
      id: 1,
      type: 'progress',
      stage: 'indexing',
      progress: 0.45,
      message: '正在构建倒排索引…',
      documentsDone: 450,
      documentsTotal: 1000,
    });

    const progressMessage = screen.getByTestId('full-text-progress-message');
    expect(progressMessage.textContent).toContain('正在构建倒排索引…');
    expect(progressMessage.textContent).toContain('45%');
    expect(progressMessage.textContent).toContain('篇文档');
    const progressbar = screen.getByRole('progressbar', { name: '全文索引构建进度' });
    expect(progressbar).toHaveAttribute('aria-valuenow', '45');

    await emitWorkerMessage({
      id: 1,
      type: 'ready',
      totalDocuments: 1234,
      termsCount: 99999,
      durationMs: 420,
    });

    await waitFor(() => {
      expect(screen.queryByText('正在构建全文索引…')).not.toBeInTheDocument();
    });
    expect(screen.getByTestId('full-text-engine-status').textContent).toMatch(/索引就绪/);
    expect(screen.getByTestId('full-text-engine-status').textContent).toMatch(/篇文档/);
    expect(screen.queryByRole('button', { name: '取消构建全文索引' })).not.toBeInTheDocument();

    // Once ready, the debounced query is sent to the worker.
    await waitFor(
      () => {
        expect(worker.requests.some((request) => request.type === 'search')).toBe(true);
      },
      { timeout: 3000 },
    );
    const searchRequest = worker.requests.find((request) => request.type === 'search');
    expect(searchRequest).toMatchObject({ type: 'search', query: 'grammar', limit: 24 });

    await emitWorkerMessage({
      id: searchRequest!.id,
      type: 'results',
      query: 'grammar',
      results: [fullTextResult],
      durationMs: 4,
      totalDocuments: 1234,
    });

    expect(await screen.findByRole('heading', { name: /全文引擎结果/ })).toBeInTheDocument();
    expect(screen.getByText('全文语法指南')).toBeInTheDocument();
    expect(screen.getByText('Full-Text Grammar Guide')).toBeInTheDocument();
    const statusText = screen.getByTestId('full-text-engine-status').textContent;
    expect(statusText).toMatch(/命中 1 条/);
    expect(statusText).toMatch(/检索耗时 4 ms/);
    expect(statusText).toMatch(/累计检索 1 次/);
  });

  it('cancels an in-flight index build, terminates the worker and returns to quick search', async () => {
    renderSearchPage();
    fireEvent.change(screen.getByRole('textbox', { name: '搜索关键词' }), {
      target: { value: 'grammar' },
    });
    fireEvent.click(screen.getByRole('button', { name: /全文引擎/ }));

    expect(screen.getByText('正在构建全文索引…')).toBeInTheDocument();
    const worker = FakeWorker.instances[0];
    expect(worker).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: '取消构建全文索引' }));

    expect(worker.terminated).toBe(true);
    expect(screen.queryByTestId('full-text-engine-status')).not.toBeInTheDocument();
    expect(screen.queryByText('正在构建全文索引…')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /快速搜索$/ })).toHaveAttribute('aria-pressed', 'true');

    // Late messages from the terminated worker are ignored.
    await act(async () => {
      worker.emit({ id: 1, type: 'ready', totalDocuments: 10, termsCount: 5, durationMs: 1 });
    });
    expect(screen.queryByText('全文引擎结果')).not.toBeInTheDocument();
    expect(screen.queryByTestId('full-text-engine-status')).not.toBeInTheDocument();
  });

  it('falls back to the main-thread notice when Worker is unavailable', async () => {
    vi.stubGlobal('Worker', undefined);
    renderSearchPage();

    fireEvent.click(screen.getByRole('button', { name: /全文引擎/ }));

    expect(screen.getByTestId('full-text-engine-status')).toBeInTheDocument();
    expect(screen.getByText(/当前环境不支持后台索引，已回退到主线程全文检索/)).toBeInTheDocument();
    expect(screen.queryByRole('progressbar', { name: '全文索引构建进度' })).not.toBeInTheDocument();
    expect(screen.getByText('索引已就绪')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /全文引擎/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('reports a worker init failure and switches to the legacy fallback', async () => {
    renderSearchPage();

    fireEvent.click(screen.getByRole('button', { name: /全文引擎/ }));
    expect(screen.getByText('正在构建全文索引…')).toBeInTheDocument();
    const worker = FakeWorker.instances[0];

    await emitWorkerMessage({
      id: 1,
      type: 'error',
      phase: 'init',
      message: '语料加载失败',
    });

    expect(await screen.findByText(/后台索引构建失败，已回退到主线程全文检索/)).toBeInTheDocument();
    expect(worker.terminated).toBe(true);
    expect(screen.queryByText('正在构建全文索引…')).not.toBeInTheDocument();
    expect(screen.getByText('索引已就绪')).toBeInTheDocument();
  });
});
