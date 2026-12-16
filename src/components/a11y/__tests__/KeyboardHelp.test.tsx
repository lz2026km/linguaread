import { describe, it, expect } from 'vitest';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import KeyboardHelp from '../KeyboardHelp';
import '../../../i18n';

describe('KeyboardHelp dialog', () => {
  it('opens on "?" with dialog semantics and moves focus inside', async () => {
    renderWithProviders(<KeyboardHelp />);

    const helpButton = screen.getByRole('button', { name: '键盘快捷键帮助' });
    helpButton.focus();
    fireEvent.keyDown(window, { key: '?' });

    const dialog = screen.getByRole('dialog', { name: '快捷键帮助' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    await waitFor(() => {
      expect(within(dialog).getByRole('button', { name: '关闭' })).toHaveFocus();
    });
  });

  it('closes on Escape and returns focus to the previously focused trigger', async () => {
    renderWithProviders(<KeyboardHelp />);

    const helpButton = screen.getByRole('button', { name: '键盘快捷键帮助' });
    helpButton.focus();
    fireEvent.keyDown(window, { key: '?' });

    const dialog = screen.getByRole('dialog', { name: '快捷键帮助' });
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(helpButton).toHaveFocus();
  });

  it('traps Tab within the dialog', async () => {
    renderWithProviders(<KeyboardHelp />);
    fireEvent.keyDown(window, { key: '?' });

    const dialog = screen.getByRole('dialog', { name: '快捷键帮助' });
    const buttons = within(dialog).getAllByRole('button');
    await waitFor(() => expect(buttons[0]).toHaveFocus());

    buttons[0].focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(buttons[buttons.length - 1]).toHaveFocus();
  });
});
