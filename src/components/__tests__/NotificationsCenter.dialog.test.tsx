import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { renderWithProviders } from '../../test-utils/renderWithProviders';
import NotificationsCenter from '../NotificationsCenter';
import '../../i18n';

function NotificationsHarness({ onCloseSpy }: { onCloseSpy: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        打开通知中心
      </button>
      <NotificationsCenter
        open={open}
        onClose={() => {
          onCloseSpy();
          setOpen(false);
        }}
        showBadge={false}
      />
    </>
  );
}

describe('NotificationsCenter drawer accessibility', () => {
  it('exposes dialog semantics and moves focus inside on open', async () => {
    renderWithProviders(<NotificationsHarness onCloseSpy={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: '打开通知中心' }));

    const dialog = screen.getByRole('dialog', { name: '通知中心' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    await waitFor(() => {
      expect(within(dialog).getByRole('button', { name: '关闭通知' })).toHaveFocus();
    });
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const onCloseSpy = vi.fn();
    renderWithProviders(<NotificationsHarness onCloseSpy={onCloseSpy} />);

    const trigger = screen.getByRole('button', { name: '打开通知中心' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: '通知中心' });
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

  it('keeps Tab focus trapped within the drawer', async () => {
    renderWithProviders(<NotificationsHarness onCloseSpy={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: '打开通知中心' }));

    const dialog = screen.getByRole('dialog', { name: '通知中心' });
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
