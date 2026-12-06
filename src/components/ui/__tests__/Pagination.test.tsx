import { render, screen, fireEvent } from '@testing-library/react';
import Pagination from '../Pagination';

describe('Pagination', () => {
  it('renders nothing for a single page', () => {
    const { container } = render(<Pagination page={0} totalPages={1} onPageChange={() => {}} />);
    expect(container.innerHTML).toBe('');
  });

  it('marks the current page and calls onPageChange', () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} totalPages={10} onPageChange={onPageChange} />);
    expect(screen.getByRole('navigation', { name: '分页' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '第 3 页' })).toHaveAttribute('aria-current', 'page');

    fireEvent.click(screen.getByRole('button', { name: '第 4 页' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('navigates with prev/next and disables at the edges', () => {
    const onPageChange = vi.fn();
    const { rerender } = render(<Pagination page={0} totalPages={10} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: '上一页' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: '下一页' }));
    expect(onPageChange).toHaveBeenCalledWith(1);

    rerender(<Pagination page={9} totalPages={10} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: '下一页' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: '上一页' }));
    expect(onPageChange).toHaveBeenCalledWith(8);
  });
});
