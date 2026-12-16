import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import FeedbackModal from '../FeedbackModal';
import '../../../i18n';

function FeedbackHarness({ onCloseSpy }: { onCloseSpy: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        打开反馈
      </button>
      <FeedbackModal
        isOpen={open}
        onClose={() => {
          onCloseSpy();
          setOpen(false);
        }}
      />
    </>
  );
}

describe('FeedbackModal dialog accessibility', () => {
  it('exposes dialog semantics and moves focus inside', async () => {
    render(<FeedbackHarness onCloseSpy={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: '打开反馈' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName();

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const onCloseSpy = vi.fn();
    render(<FeedbackHarness onCloseSpy={onCloseSpy} />);

    const trigger = screen.getByRole('button', { name: '打开反馈' });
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

  it('keeps Tab focus trapped within the dialog', async () => {
    render(<FeedbackHarness onCloseSpy={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: '打开反馈' }));

    const dialog = screen.getByRole('dialog');
    const buttons = within(dialog).getAllByRole('button');
    const first = buttons[0];
    const last = buttons[buttons.length - 1];

    await waitFor(() => expect(first).toHaveFocus());

    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(first).toHaveFocus();

    first.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(last).toHaveFocus();
  });
});
