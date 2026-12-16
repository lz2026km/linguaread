import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import StudyGroupsWidget from '../StudyGroupsWidget';
import '../../../i18n';

describe('StudyGroupsWidget dialogs', () => {
  it('opens the create-group dialog with aria-modal semantics and restores focus on Escape', async () => {
    render(<StudyGroupsWidget />);

    const trigger = screen.getByRole('button', { name: /Create/ });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName();

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('opens the group detail dialog from the keyboard-accessible card trigger', async () => {
    render(<StudyGroupsWidget />);

    const trigger = screen.getByRole('button', { name: /English Literature Club/ });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'Enter' });

    const dialog = screen.getByRole('dialog', { name: 'English Literature Club' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(within(dialog).getByRole('button', { name: /Close study group details/ })).toBeInTheDocument();

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
