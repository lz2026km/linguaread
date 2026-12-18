import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import FullTextEngineStatus, { type FullTextEngineStatusProps } from '../FullTextEngineStatus';
import { formatElapsed } from '../fullTextStatusFormat';

function makeProps(overrides: Partial<FullTextEngineStatusProps> = {}): FullTextEngineStatusProps {
  return {
    darkMode: false,
    building: false,
    searching: false,
    backend: 'worker',
    progress: null,
    startedAt: null,
    readyInfo: { totalDocuments: 44878, termsCount: 186253, durationMs: 3200 },
    notice: '',
    hasQuery: true,
    hitCount: 24,
    visibleCount: 24,
    filteredByPhrase: false,
    searchDurationMs: 13,
    stats: {
      totalSearches: 2,
      uniqueQueries: 1,
      topQueries: [],
      noResultQueries: [],
      averageClickPosition: 0,
      ctr: 0,
      averageResultsPerQuery: 24,
      peakHour: 0,
      trends: [],
    },
    onCancel: vi.fn(),
    ...overrides,
  };
}

describe('FullTextEngineStatus', () => {
  it('shows a live progress state with stage, progressbar, elapsed time and cancel while building', () => {
    const onCancel = vi.fn();
    render(
      <FullTextEngineStatus
        {...makeProps({
          building: true,
          backend: null,
          hasQuery: false,
          hitCount: 0,
          visibleCount: 0,
          searchDurationMs: null,
          stats: null,
          startedAt: Date.now() - 1200,
          progress: {
            stage: 'indexing',
            progress: 0.42,
            message: '正在构建倒排索引…',
            documentsDone: 420,
            documentsTotal: 1000,
          },
          onCancel,
        })}
      />,
    );

    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveTextContent('正在构建全文索引…');

    const progressbar = screen.getByRole('progressbar', { name: '全文索引构建进度' });
    expect(progressbar).toHaveAttribute('aria-valuenow', '42');
    expect(screen.getByTestId('full-text-progress-message')).toHaveTextContent('正在构建倒排索引…');
    expect(screen.getByTestId('full-text-progress-message')).toHaveTextContent('42%');
    expect(screen.getByText(/已用时 \d+\.\d 秒/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '取消构建全文索引' }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('uses an indeterminate bar when progress is unknown', () => {
    render(
      <FullTextEngineStatus
        {...makeProps({
          building: true,
          backend: null,
          progress: null,
          startedAt: Date.now(),
        })}
      />,
    );
    const progressbar = screen.getByRole('progressbar', { name: '全文索引构建进度' });
    expect(progressbar).not.toHaveAttribute('aria-valuenow');
    expect(progressbar).toHaveAttribute('aria-valuetext', '正在构建');
    expect(screen.getByTestId('full-text-progress-bar').className).toContain('animate-pulse');
  });

  it('shows ready info, hit count, search duration and stats after building', () => {
    render(<FullTextEngineStatus {...makeProps()} />);

    expect(screen.getByRole('status')).toHaveTextContent('索引已就绪');
    const text = screen.getByTestId('full-text-engine-status').textContent || '';
    expect(text).toContain('命中 24 条');
    expect(text).toContain('篇文档');
    expect(text).toContain('检索耗时 13 ms');
    expect(text).toContain('累计检索 2 次');
    expect(screen.queryByRole('button', { name: '取消构建全文索引' })).not.toBeInTheDocument();
  });

  it('shows phrase-filtered hit count and fallback copy when there are no hits', () => {
    render(
      <FullTextEngineStatus
        {...makeProps({
          hitCount: 3,
          visibleCount: 1,
          filteredByPhrase: true,
        })}
      />,
    );
    expect(screen.getByTestId('full-text-engine-status').textContent).toContain('高级语法筛选后 1 条');

    render(
      <FullTextEngineStatus
        {...makeProps({ hitCount: 0, visibleCount: 0, searchDurationMs: null })}
      />,
    );
    expect(screen.getByText('引擎无命中，已回退至快速搜索')).toBeInTheDocument();
  });

  it('renders a compatibility notice when the backend falls back', () => {
    render(
      <FullTextEngineStatus
        {...makeProps({
          backend: 'legacy',
          readyInfo: null,
          notice: '后台索引构建失败，已回退到主线程全文检索（兼容模式）。',
          searchDurationMs: null,
        })}
      />,
    );
    expect(screen.getByRole('note')).toHaveTextContent('后台索引构建失败');
    expect(screen.getByTestId('full-text-engine-status').textContent).not.toContain('检索耗时');
  });

  it('formats elapsed durations in seconds and minutes', () => {
    expect(formatElapsed(1200)).toBe('1.2 秒');
    expect(formatElapsed(65_000)).toBe('1 分 5 秒');
    expect(formatElapsed(-10)).toBe('0.0 秒');
  });
});
