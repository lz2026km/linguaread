import { render, screen } from '@testing-library/react';
import ProgressBar from '../ProgressBar';

describe('ProgressBar', () => {
  it('renders current/total text', () => {
    render(<ProgressBar current={3} total={10} />);
    expect(screen.getByText('问题 3 / 10')).toBeInTheDocument();
  });

  it('displays percentage', () => {
    render(<ProgressBar current={3} total={10} />);
    expect(screen.getByText('30%')).toBeInTheDocument();
  });

  it('applies correct width percentage', () => {
    const { container } = render(<ProgressBar current={5} total={20} />);
    const bar = container.querySelector('.h-full.bg-indigo-500');
    expect(bar).toHaveStyle({ width: '25%' });
  });
});
