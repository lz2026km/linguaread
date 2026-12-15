import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import '../../../i18n';
import ArticleFilterDrawer from '../ArticleFilterDrawer';

const baseFilters = {
  levels: [],
  categories: [],
  readingTime: { min: 0, max: 999 },
  difficulty: { min: 0, max: 10 },
  hasProgress: null,
  sortBy: 'newest',
};

describe('ArticleFilterDrawer accessibility', () => {
  it('exposes dialog semantics and closes on Escape', () => {
    const onClose = vi.fn();
    renderWithProviders(
      <ArticleFilterDrawer
        isOpen
        filters={baseFilters}
        onApply={vi.fn()}
        onClear={vi.fn()}
        onClose={onClose}
      />
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('筛选');
    expect(screen.getByRole('heading', { name: '筛选' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('labels the icon-only close button', () => {
    renderWithProviders(
      <ArticleFilterDrawer
        isOpen
        filters={baseFilters}
        onApply={vi.fn()}
        onClear={vi.fn()}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByRole('button', { name: '关闭' })).toBeInTheDocument();
  });
});
