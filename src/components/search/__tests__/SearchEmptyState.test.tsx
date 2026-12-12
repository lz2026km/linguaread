import { fireEvent, render, screen } from '@testing-library/react';
import SearchEmptyState from '../SearchEmptyState';

describe('SearchEmptyState', () => {
  it('无关键词时给出输入引导与可点建议', () => {
    const onSuggestion = vi.fn();
    render(
      <SearchEmptyState
        variant="no-query"
        suggestions={['阅读', '语法']}
        onSuggestion={onSuggestion}
      />
    );
    expect(screen.getByText('输入关键词开始搜索')).toBeInTheDocument();
    expect(screen.getByText('支持搜索文章、语法、课程、试卷和测验')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '阅读' }));
    expect(onSuggestion).toHaveBeenCalledWith('阅读');
  });

  it('无结果且无筛选时建议换词', () => {
    render(<SearchEmptyState variant="no-results" suggestions={['grammar']} onSuggestion={vi.fn()} />);
    expect(screen.getByText('未找到相关结果')).toBeInTheDocument();
    expect(screen.getByText('换个关键词试试，也可从下方推荐开始。')).toBeInTheDocument();
    expect(screen.queryByText('清除筛选条件')).not.toBeInTheDocument();
  });

  it('无结果但有筛选时提供清除入口', () => {
    const onClearFilters = vi.fn();
    render(
      <SearchEmptyState
        variant="no-results"
        hasActiveFilters
        onClearFilters={onClearFilters}
      />
    );
    expect(screen.getByText('换个关键词，或清除筛选条件后再试。')).toBeInTheDocument();
    fireEvent.click(screen.getByText('清除筛选条件'));
    expect(onClearFilters).toHaveBeenCalledTimes(1);
  });
});
