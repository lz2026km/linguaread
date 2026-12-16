import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import KeyboardShortcutsModal from '../KeyboardShortcutsModal';
import '../../../i18n';

function ShortcutsHarness({ onCloseSpy }: { onCloseSpy: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        打开快捷键面板
      </button>
      <KeyboardShortcutsModal
        open={open}
        onClose={() => {
          onCloseSpy();
          setOpen(false);
        }}
      />
    </>
  );
}

describe('KeyboardShortcutsModal', () => {
  it('renders nothing when closed', () => {
    renderWithProviders(<KeyboardShortcutsModal open={false} onClose={vi.fn()} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('exposes dialog semantics, moves focus inside and traps Tab', async () => {
    renderWithProviders(<ShortcutsHarness onCloseSpy={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: '打开快捷键面板' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName();

    const buttons = within(dialog).getAllByRole('button');
    await waitFor(() => {
      expect(buttons[0]).toHaveFocus();
    });

    buttons[0].focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(buttons[buttons.length - 1]).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(buttons[0]).toHaveFocus();
  });

  it('closes on Escape and restores focus to the trigger', async () => {
    const onCloseSpy = vi.fn();
    renderWithProviders(<ShortcutsHarness onCloseSpy={onCloseSpy} />);

    const trigger = screen.getByRole('button', { name: '打开快捷键面板' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog');
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onCloseSpy).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });
});
