import { describe, it, expect, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import ClubCard from '../ClubCard';

const props = {
  id: 'club-1',
  name: '晨读社',
  description: '每天一起读一篇英文文章',
  coverImage: 'https://example.com/cover.png',
  memberCount: 12,
  postCount: 3,
  category: '阅读',
  isJoined: false,
};

describe('ClubCard keyboard accessibility', () => {
  it('exposes button semantics and is focusable', () => {
    renderWithProviders(<ClubCard {...props} onClick={vi.fn()} />);

    const card = screen.getByRole('button', { name: '晨读社' });
    expect(card).toHaveAttribute('tabindex', '0');
    expect(card).toHaveAttribute('aria-haspopup', 'dialog');
    expect(card.className).toContain('focus-visible:ring-2');
    expect(card.className).toContain('focus-visible:ring-indigo-500');
  });

  it('activates with Enter and Space', () => {
    const onClick = vi.fn();
    renderWithProviders(<ClubCard {...props} onClick={onClick} />);
    const card = screen.getByRole('button', { name: '晨读社' });

    card.focus();
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(card, { key: ' ' });
    expect(onClick).toHaveBeenCalledTimes(2);

    fireEvent.keyDown(card, { key: 'Escape' });
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('shows the localized post count instead of mojibake', () => {
    renderWithProviders(<ClubCard {...props} onClick={vi.fn()} />);
    expect(screen.getByText('3 帖子')).toBeInTheDocument();
  });
});
