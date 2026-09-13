import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { DatePicker } from '../../ui/DatePicker';

describe('DatePicker', () => {
  it('renders with placeholder text', () => {
    render(<DatePicker />);
    expect(screen.getByText('选择日期')).toBeInTheDocument();
  });

  it('opens calendar on click', () => {
    render(<DatePicker />);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('今天')).toBeInTheDocument();
  });

  it('calls onChange when a day is clicked', () => {
    const onChange = vi.fn();
    render(<DatePicker onChange={onChange} />);
    fireEvent.click(screen.getByRole('button'));
    const dayButton = screen.getByText('15');
    fireEvent.click(dayButton);
    expect(onChange).toHaveBeenCalled();
  });

  it('displays selected date', () => {
    const date = new Date(2025, 0, 15);
    render(<DatePicker value={date} />);
    expect(screen.getByText('2025-01-15')).toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<DatePicker disabled />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });
});
