import { fireEvent, render, screen } from '@testing-library/react';
import ActiveFilterBar, { type ActiveFilterChip } from '../ActiveFilterBar';

describe('ActiveFilterBar', () => {
  const makeFilters = (): ActiveFilterChip[] => [
    { key: 'query', label: '关键词：grammar', onRemove: vi.fn() },
    { key: 'semantic', label: '语义搜索', onRemove: vi.fn() },
  ];

  it('展示结果数反馈', () => {
    render(<ActiveFilterBar filters={[]} resultCount={7} onClearAll={vi.fn()} />);
    expect(screen.getByTestId('result-count')).toHaveTextContent('找到 7 条结果');
    expect(screen.queryByTestId('filter-chip')).not.toBeInTheDocument();
  });

  it('检索中显示进行态', () => {
    render(<ActiveFilterBar filters={[]} resultCount={0} onClearAll={vi.fn()} busy />);
    expect(screen.getByText('正在检索…')).toBeInTheDocument();
  });

  it('渲染可单独移除的中文筛选标签', () => {
    const filters = makeFilters();
    render(<ActiveFilterBar filters={filters} resultCount={3} onClearAll={vi.fn()} />);
    expect(screen.getByText('当前筛选')).toBeInTheDocument();
    expect(screen.getAllByTestId('filter-chip')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: '移除筛选：语义搜索' }));
    expect(filters[1].onRemove).toHaveBeenCalledTimes(1);
    expect(filters[0].onRemove).not.toHaveBeenCalled();
  });

  it('一键清除全部筛选', () => {
    const onClearAll = vi.fn();
    render(<ActiveFilterBar filters={makeFilters()} resultCount={0} onClearAll={onClearAll} />);
    fireEvent.click(screen.getByTestId('clear-all-filters'));
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });
});
