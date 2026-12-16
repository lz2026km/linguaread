import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import ReadingListsWidget from '../ReadingListsWidget';
import '../../../i18n';

describe('ReadingListsWidget dialogs', () => {
  it('opens the create-list dialog with aria-modal and moves focus inside', async () => {
    render(<ReadingListsWidget />);

    const trigger = screen.getByRole('button', { name: /New List/ });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName();

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
    const buttons = within(dialog).getAllByRole('button');
    expect(buttons[0]).toHaveFocus();
  });

  it('closes the create-list dialog on Escape and restores focus', async () => {
    render(<ReadingListsWidget />);

    const trigger = screen.getByRole('button', { name: /New List/ });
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

  it('opens the list detail dialog from the keyboard-accessible card trigger', async () => {
    render(<ReadingListsWidget />);

    const trigger = screen.getByRole('button', { name: /Beginner Friendly/ });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'Enter' });

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(within(dialog).getByRole('heading', { name: 'Beginner Friendly' })).toBeInTheDocument();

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
