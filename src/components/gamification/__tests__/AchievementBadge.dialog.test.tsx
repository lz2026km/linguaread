import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AchievementBadge from '../AchievementBadge';
import type { Achievement } from '../../../types';
import '../../../i18n';

const achievement: Achievement = {
  id: 'read_1',
  title: 'First Steps',
  titleZh: '初出茅庐',
  description: 'Read your first article',
  descriptionZh: '阅读第一篇文章',
  icon: '📖',
  category: 'reading',
  requirement: 1,
  unlocked: true,
};

describe('AchievementBadge detail dialog', () => {
  it('opens a dialog with aria-modal semantics and moves focus inside', async () => {
    render(<AchievementBadge achievement={achievement} unlocked />);

    fireEvent.click(screen.getByRole('button', { name: 'First Steps' }));

    const dialog = screen.getByRole('dialog', { name: 'First Steps' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const close = screen.getByRole('button', { name: 'Close' });
    await waitFor(() => {
      expect(close).toHaveFocus();
    });
  });

  it('closes on Escape and returns focus to the badge button', async () => {
    render(<AchievementBadge achievement={achievement} unlocked />);

    const trigger = screen.getByRole('button', { name: 'First Steps' });
    trigger.focus();
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('closes from the Close button and restores focus', async () => {
    render(<AchievementBadge achievement={achievement} unlocked={false} progress={40} />);

    const trigger = screen.getByRole('button', { name: 'First Steps' });
    trigger.focus();
    fireEvent.click(trigger);

    const close = screen.getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());

    fireEvent.click(close);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('ignores Escape when the detail dialog is closed', () => {
    render(<AchievementBadge achievement={achievement} unlocked />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
