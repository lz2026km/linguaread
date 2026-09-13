import { render, fireEvent, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { Slider } from '../../ui/Slider';

describe('Slider', () => {
  it('renders with default props', () => {
    const { container } = render(<Slider value={[50]} onValueChange={vi.fn()} />);
    expect(container.querySelector('.relative')).toBeInTheDocument();
  });

  it('displays current value', () => {
    render(<Slider value={[30]} onValueChange={vi.fn()} />);
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('shows min/max labels when enabled', () => {
    render(<Slider value={[50]} onValueChange={vi.fn()} showLabels min={0} max={100} />);
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('can be disabled', () => {
    const { container } = render(<Slider value={[50]} onValueChange={vi.fn()} disabled />);
    expect(container.querySelector('.opacity-50')).toBeInTheDocument();
  });

  it('shows formatted value when formatValue provided', () => {
    render(
      <Slider
        value={[50]}
        onValueChange={vi.fn()}
        formatValue={(v) => `${v}%`}
      />
    );
    expect(screen.getByText('50%')).toBeInTheDocument();
  });
});
