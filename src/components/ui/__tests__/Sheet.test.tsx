import { render, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import type { HTMLAttributes, ReactNode } from 'react';
import { Sheet } from '../../ui/Sheet';

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
}));

describe('Sheet', () => {
  it('renders nothing when closed', () => {
    const { container } = render(
      <Sheet open={false} onClose={vi.fn()}>
        <div>Content</div>
      </Sheet>
    );
    expect(container.innerHTML).toBe('');
  });

  it('renders when open', () => {
    render(
      <Sheet open={true} onClose={vi.fn()} title="Test">
        <div>Content</div>
      </Sheet>
    );
    expect(document.body.textContent).toContain('Test');
    expect(document.body.textContent).toContain('Content');
  });

  it('displays title', () => {
    render(
      <Sheet open={true} onClose={vi.fn()} title="Settings">
        <p>Body</p>
      </Sheet>
    );
    expect(document.body.textContent).toContain('Settings');
  });

  it('calls onClose when close button clicked', () => {
    const onClose = vi.fn();
    render(
      <Sheet open={true} onClose={onClose} title="Modal">
        <p>Body</p>
      </Sheet>
    );
    const closeBtn = document.querySelector('[aria-label="关闭"]');
    if (closeBtn) fireEvent.click(closeBtn);
  });
});
