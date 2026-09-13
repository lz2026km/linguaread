import { render, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { Switch } from '../../ui/Switch';

describe('Switch', () => {
  it('renders with checked state', () => {
    const { container } = render(<Switch checked={true} onCheckedChange={vi.fn()} />);
    const btn = container.querySelector('button');
    expect(btn?.getAttribute('aria-checked')).toBe('true');
  });

  it('renders unchecked state', () => {
    const { container } = render(<Switch checked={false} onCheckedChange={vi.fn()} />);
    const btn = container.querySelector('button');
    expect(btn?.getAttribute('aria-checked')).toBe('false');
  });

  it('calls onCheckedChange on click', () => {
    const onChange = vi.fn();
    const { container } = render(<Switch checked={false} onCheckedChange={onChange} />);
    fireEvent.click(container.querySelector('button')!);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('toggles from true to false', () => {
    const onChange = vi.fn();
    const { container } = render(<Switch checked={true} onCheckedChange={onChange} />);
    fireEvent.click(container.querySelector('button')!);
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it('displays label when provided', () => {
    render(<Switch checked={false} onCheckedChange={vi.fn()} label="Dark Mode" />);
    expect(document.body.textContent).toContain('Dark Mode');
  });

  it('can be disabled', () => {
    const onChange = vi.fn();
    const { container } = render(<Switch checked={false} onCheckedChange={onChange} disabled />);
    fireEvent.click(container.querySelector('button')!);
    expect(onChange).not.toHaveBeenCalled();
  });
});
