import { describe, it, expect, vi } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import ClubDetail from '../ClubDetail';
import type { LeagueTier } from '../leagues/LeagueBadge';

interface ClubData {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  memberCount: number;
  postCount: number;
  category: string;
  rules: string[];
  members: Array<{
    id: string;
    name: string;
    avatar: string;
    role: 'owner' | 'admin' | 'member';
    xp: number;
    tier: LeagueTier;
    joinedAt: string;
  }>;
  isJoined: boolean;
}

const club: ClubData = {
  id: 'club-1',
  name: '晨读社',
  description: '每天一起读一篇英文文章',
  coverImage: 'https://example.com/cover.png',
  memberCount: 12,
  postCount: 3,
  category: 'reading',
  rules: ['友善交流'],
  members: [
    {
      id: 'm1',
      name: 'Alice',
      avatar: 'https://example.com/avatar.png',
      role: 'owner',
      xp: 1200,
      tier: 'gold',
      joinedAt: '2026-01-01',
    },
  ],
  isJoined: true,
};

function renderClub() {
  return renderWithProviders(
    <ClubDetail club={club as never} onJoin={vi.fn()} onLeave={vi.fn()} />
  );
}

describe('ClubDetail overlay dialogs', () => {
  it('opens the composer as a dialog, moves focus to the textarea and keeps it while typing', async () => {
    renderClub();

    const trigger = screen.getByRole('button', { name: '发帖' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: '发布动态' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const textarea = screen.getByLabelText('动态内容');
    await waitFor(() => expect(textarea).toHaveFocus());

    fireEvent.change(textarea, { target: { value: '今天读了新文章' } });
    expect(textarea).toHaveValue('今天读了新文章');
    expect(textarea).toHaveFocus();
  });

  it('closes the composer on Escape and returns focus to the trigger', async () => {
    renderClub();

    const trigger = screen.getByRole('button', { name: '发帖' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: '发布动态' });
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: '发布动态' })).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('opens the leave confirmation as an alertdialog and closes on Escape with focus return', async () => {
    const onLeave = vi.fn();
    renderWithProviders(
      <ClubDetail club={club as never} onJoin={vi.fn()} onLeave={onLeave} />
    );

    const trigger = screen.getByRole('button', { name: '退出俱乐部' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('alertdialog', { name: '确认退出？' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const cancel = screen.getByRole('button', { name: '取消' });
    await waitFor(() => expect(cancel).toHaveFocus());

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onLeave).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });
});
