import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import '../../../i18n';
import BookmarkManager from '../BookmarkManager';
import AnnotationSidebar from '../AnnotationSidebar';

describe('reader chrome i18n', () => {
  it('renders bookmark chrome in Chinese by default', () => {
    renderWithProviders(
      <BookmarkManager
        bookmarks={[]}
        currentArticleId="article-1"
        onAddBookmark={vi.fn()}
        onRemoveBookmark={vi.fn()}
        onRenameBookmark={vi.fn()}
        onJumpToPosition={vi.fn()}
      />
    );

    expect(screen.getByRole('heading', { name: '书签' })).toBeInTheDocument();
    expect(screen.getByText('还没有书签')).toBeInTheDocument();
    expect(screen.getByText('添加书签以保存阅读位置')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '添加书签' })).toBeInTheDocument();
  });

  it('renders annotation chrome in Chinese by default', () => {
    renderWithProviders(
      <AnnotationSidebar
        annotations={[]}
        onUpdate={vi.fn()}
        onDelete={vi.fn()}
        onBulkDelete={vi.fn()}
        onExport={vi.fn()}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByRole('heading', { name: '标注' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('搜索标注…')).toBeInTheDocument();
    expect(screen.getByText('没有找到标注')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '全选' })).toBeInTheDocument();
  });
});
