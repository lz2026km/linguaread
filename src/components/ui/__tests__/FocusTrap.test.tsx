import { useRef, useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import FocusTrap from '../FocusTrap';

function FallbackHarness({
  active,
  triggerMounted,
  onEscape = () => {},
}: {
  active: boolean;
  triggerMounted: boolean;
  onEscape?: () => void;
}) {
  const fallbackRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={fallbackRef} type="button">
        更多工具
      </button>
      {triggerMounted && (
        <button type="button">
          菜单项
        </button>
      )}
      <FocusTrap active={active} onEscape={onEscape} returnFocusTo={fallbackRef} labelledBy="trap-title">
        <h2 id="trap-title">阅读工具箱</h2>
        <button type="button">关闭工具箱</button>
      </FocusTrap>
    </>
  );
}

describe('FocusTrap', () => {
  it('restores focus to the previously focused element when it is still mounted', async () => {
    function Harness() {
      const [active, setActive] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setActive(true)}>
            打开
          </button>
          <FallbackHarness active={active} triggerMounted onEscape={() => setActive(false)} />
        </>
      );
    }

    render(<Harness />);
    const trigger = screen.getByRole('button', { name: '打开' });
    trigger.focus();
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('falls back to returnFocusTo when the recorded element has unmounted', async () => {
    const { rerender } = render(<FallbackHarness active={false} triggerMounted />);
    const fallback = screen.getByRole('button', { name: '更多工具' });
    const menuItem = screen.getByRole('button', { name: '菜单项' });
    menuItem.focus();
    expect(menuItem).toHaveFocus();

    // The menu closes in the same commit that the trap opens, so the item that
    // was focused is detached before the trap records previous focus.
    rerender(<FallbackHarness active triggerMounted={false} />);
    expect(screen.queryByRole('button', { name: '菜单项' })).not.toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    rerender(<FallbackHarness active={false} triggerMounted={false} />);
    await waitFor(() => {
      expect(fallback).toHaveFocus();
    });
  });

  it('supports a callback fallback target', async () => {
    function CallbackHarness({ active }: { active: boolean }) {
      const fallbackRef = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button ref={fallbackRef} type="button">
            稳定触发按钮
          </button>
          <FocusTrap active={active} returnFocusTo={() => fallbackRef.current} ariaLabel="面板">
            <button type="button">内部按钮</button>
          </FocusTrap>
        </>
      );
    }

    const { rerender } = render(<CallbackHarness active={false} />);
    const fallback = screen.getByRole('button', { name: '稳定触发按钮' });
    fallback.focus();
    rerender(<CallbackHarness active />);
    expect(screen.getByRole('dialog', { name: '面板' })).toBeInTheDocument();
    rerender(<CallbackHarness active={false} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(fallback).toHaveFocus();
  });

  it('uses the latest onEscape handler without restarting the trap', async () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<FallbackHarness active triggerMounted onEscape={first} />);
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());

    rerender(<FallbackHarness active triggerMounted onEscape={second} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('renders no dialog when inactive', () => {
    render(<FallbackHarness active={false} triggerMounted />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
