import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import ShareSheet from '../ShareSheet';
import '../../../i18n';

function ShareHarness({ onCloseSpy }: { onCloseSpy: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        打开分享
      </button>
      <ShareSheet
        open={open}
        onClose={() => {
          onCloseSpy();
          setOpen(false);
        }}
        title="测试文章"
        url="https://example.com/article/1"
      />
    </>
  );
}

describe('ShareSheet dialog accessibility', () => {
  it('exposes dialog semantics and moves focus inside on open', async () => {
    render(<ShareHarness onCloseSpy={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: '打开分享' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName();

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
    expect(within(dialog).getByRole('button', { name: '关闭分享' })).toHaveFocus();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const onCloseSpy = vi.fn();
    render(<ShareHarness onCloseSpy={onCloseSpy} />);

    const trigger = screen.getByRole('button', { name: '打开分享' });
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

  it('traps Tab and Shift+Tab inside the sheet', async () => {
    render(<ShareHarness onCloseSpy={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: '打开分享' }));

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
