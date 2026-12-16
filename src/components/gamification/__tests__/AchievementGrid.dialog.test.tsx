import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AchievementGrid from '../AchievementGrid';
import '../../../i18n';

describe('AchievementGrid detail dialog', () => {
  it('opens with dialog semantics and moves focus inside', async () => {
    render(<AchievementGrid />);

    const trigger = screen.getAllByRole('button').find((b) => b.getAttribute('aria-haspopup') === 'dialog');
    expect(trigger).toBeTruthy();
    trigger!.focus();
    fireEvent.click(trigger!);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName();

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
    expect(screen.getByRole('button', { name: '关闭' })).toHaveFocus();
  });

  it('closes on Escape and returns focus to the achievement tile', async () => {
    render(<AchievementGrid />);

    const trigger = screen.getAllByRole('button').find((b) => b.getAttribute('aria-haspopup') === 'dialog')!;
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog');
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });
});
