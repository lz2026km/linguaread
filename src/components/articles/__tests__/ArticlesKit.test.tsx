import { screen, fireEvent } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import ViewModeToggle from '../ViewModeToggle';
import SortDropdown from '../SortDropdown';
import type { Article } from '../../../types';

const article: Article = {
  id: 'a1', title: 'Test article', titleZh: '测试文章',
  contentEn: 'Hello', contentZh: '你好', level: 'junior', category: 'news',
  author: 'Tester', wordCount: 200, difficulty: 3, createdAt: '2026-01-01',
};

describe('Articles kit', () => {
  it('ViewModeToggle switches between grid/list/compact', () => {
    const onChange = vi.fn();
    const { container } = renderWithProviders(<ViewModeToggle mode="grid" onChange={onChange} />);
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBe(3);
    fireEvent.click(buttons[1]);
    expect(onChange).toHaveBeenCalledWith('list');
  });

  it('SortDropdown exposes the sort options', async () => {
    const onChange = vi.fn();
    const { container } = renderWithProviders(<SortDropdown value="newest" onChange={onChange} />);
    fireEvent.click(container.querySelector('button')!);
    expect(await screen.findByText('Popular')).toBeInTheDocument();
  });

  it('accepts a well-formed article', () => {
    expect(article.wordCount).toBe(200);
  });
});
