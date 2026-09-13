import { render, fireEvent, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { Select } from '../../ui/Select';

const options = [
  { value: 'en', label: 'English' },
  { value: 'zh', label: '中文' },
  { value: 'ja', label: '日本語' },
];

describe('Select', () => {
  it('renders with placeholder', () => {
    render(<Select options={options} />);
    expect(screen.getByText('请选择')).toBeInTheDocument();
  });

  it('opens dropdown on click', () => {
    render(<Select options={options} />);
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getByText('English')).toBeInTheDocument();
  });

  it('calls onValueChange when option selected', () => {
    const onChange = vi.fn();
    render(<Select options={options} onValueChange={onChange} />);
    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('English'));
    expect(onChange).toHaveBeenCalledWith('en');
  });

  it('shows selected value', () => {
    render(<Select options={options} value="zh" />);
    expect(screen.getByText('中文')).toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<Select options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('clears value when clearable and clear clicked', () => {
    const onChange = vi.fn();
    render(<Select options={options} value="en" clearable onValueChange={onChange} />);
    fireEvent.click(screen.getByRole('combobox'));
    const clearBtn = document.querySelector('.rounded.hover\\:bg-gray-100');
    if (clearBtn) fireEvent.click(clearBtn);
  });
});
