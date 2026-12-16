import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { useDialogFocus } from '../useDialogFocus';

interface DemoDialogProps {
  open: boolean;
  onEscape?: () => void;
  returnFocus?: boolean;
  labelledBy?: string;
  ariaLabel?: string;
  role?: 'dialog' | 'alertdialog';
}

function DemoDialog({
  open,
  onEscape,
  returnFocus = true,
  labelledBy = 'demo-dialog-title',
  ariaLabel,
  role = 'dialog',
}: DemoDialogProps) {
  const { ref, dialogProps } = useDialogFocus<HTMLDivElement>(open, onEscape, {
    returnFocus,
    role,
    labelledBy,
    ariaLabel,
  });

  if (!open) return null;

  return (
    <div ref={ref} {...dialogProps} data-testid="demo-dialog">
      <h2 id="demo-dialog-title">Demo Dialog</h2>
      <button type="button">第一项</button>
      <button type="button">最后一项</button>
    </div>
  );
}

function Harness({ returnFocus = true }: { returnFocus?: boolean }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        打开对话框
      </button>
      <button type="button" onClick={() => setMounted(false)}>
        移除对话框
      </button>
      {mounted && (
        <DemoDialog open={open} onEscape={() => setOpen(false)} returnFocus={returnFocus} />
      )}
    </>
  );
}

describe('useDialogFocus', () => {
  it('exposes dialog semantics through dialogProps', async () => {
    render(<DemoDialog open />);
    const dialog = screen.getByTestId('demo-dialog');

    expect(dialog).toHaveAttribute('role', 'dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby', 'demo-dialog-title');
    expect(dialog).toHaveAttribute('tabindex', '-1');
    expect(dialog).toHaveAccessibleName('Demo Dialog');

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '第一项' })).toHaveFocus();
    });
  });

  it('supports alertdialog role and a fallback aria-label', async () => {
    render(<DemoDialog open role="alertdialog" labelledBy="" onEscape={vi.fn()} />);
    const dialog = screen.getByTestId('demo-dialog');

    expect(dialog).toHaveAttribute('role', 'alertdialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-label', '对话框');

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '第一项' })).toHaveFocus();
    });
  });

  it('focuses the first focusable element when opened', async () => {
    render(<DemoDialog open />);
    const first = screen.getByRole('button', { name: '第一项' });

    await waitFor(() => {
      expect(first).toHaveFocus();
    });
  });

  it('calls onEscape when Escape is pressed while active', async () => {
    const onEscape = vi.fn();
    render(<DemoDialog open onEscape={onEscape} />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: '第一项' })).toHaveFocus();
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onEscape).toHaveBeenCalledTimes(1);
  });

  it('does not listen for Escape while closed', () => {
    const onEscape = vi.fn();
    render(<DemoDialog open={false} onEscape={onEscape} />);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onEscape).not.toHaveBeenCalled();
  });

  it('traps Tab and Shift+Tab inside the dialog', async () => {
    render(<DemoDialog open />);
    const first = screen.getByRole('button', { name: '第一项' });
    const last = screen.getByRole('button', { name: '最后一项' });

    await waitFor(() => expect(first).toHaveFocus());

    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(first).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(last).toHaveFocus();
  });

  it('pulls focus back into the dialog when Tab starts from outside', async () => {
    render(
      <>
        <button type="button">外部按钮</button>
        <DemoDialog open />
      </>
    );
    const outside = screen.getByRole('button', { name: '外部按钮' });
    const first = screen.getByRole('button', { name: '第一项' });
    const last = screen.getByRole('button', { name: '最后一项' });

    await waitFor(() => expect(first).toHaveFocus());

    outside.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(first).toHaveFocus();

    outside.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(last).toHaveFocus();
  });

  it('restores focus to the previously focused element when Escape closes the dialog', async () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: '打开对话框' });
    trigger.focus();
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '第一项' })).toHaveFocus();
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByTestId('demo-dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('restores focus when the dialog unmounts while open', async () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: '打开对话框' });
    trigger.focus();
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '第一项' })).toHaveFocus();
    });

    fireEvent.click(screen.getByRole('button', { name: '移除对话框' }));
    expect(screen.queryByTestId('demo-dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('can opt out of focus restoration', async () => {
    render(<Harness returnFocus={false} />);
    const trigger = screen.getByRole('button', { name: '打开对话框' });
    trigger.focus();
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '第一项' })).toHaveFocus();
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByTestId('demo-dialog')).not.toBeInTheDocument();
    });
    expect(trigger).not.toHaveFocus();
  });
});
