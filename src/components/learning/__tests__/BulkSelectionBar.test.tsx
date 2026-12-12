import { fireEvent, render, screen } from '@testing-library/react';
import BulkSelectionBar from '../BulkSelectionBar';

describe('BulkSelectionBar', () => {
  const setup = (selectedCount: number) => {
    const handlers = {
      onSelectAll: vi.fn(),
      onClearSelection: vi.fn(),
      onDeleteSelected: vi.fn(),
      onDone: vi.fn(),
    };
    render(
      <BulkSelectionBar
        selectedCount={selectedCount}
        totalCount={5}
        {...handlers}
        actionLabel="移除所选"
      />
    );
    return handlers;
  };

  it('显示已选数量并提供批量操作', () => {
    const handlers = setup(2);
    expect(screen.getByText('已选 2/5 条')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '移除所选 (2)' })).toBeInTheDocument();
    fireEvent.click(screen.getByText('全选'));
    expect(handlers.onSelectAll).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('完成'));
    expect(handlers.onDone).toHaveBeenCalledTimes(1);
  });

  it('未选择时禁用批量删除与取消全选', () => {
    const handlers = setup(0);
    expect((screen.getByText('移除所选') as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByText('取消全选') as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByText('取消全选'));
    expect(handlers.onClearSelection).not.toHaveBeenCalled();
  });
});
