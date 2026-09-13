import { render, screen } from '@testing-library/react';
import ProgressRing from '../ProgressRing';

describe('ProgressRing', () => {
  it('renders SVG element', () => {
    const { container } = render(<ProgressRing progress={50} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('applies custom size', () => {
    const { container } = render(<ProgressRing progress={0} size={120} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '120');
    expect(svg).toHaveAttribute('height', '120');
  });

  it('shows label when showLabel is true', () => {
    render(<ProgressRing progress={75} showLabel />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('hides label when showLabel is false', () => {
    render(<ProgressRing progress={75} showLabel={false} />);
    expect(screen.queryByText('75%')).not.toBeInTheDocument();
  });
});
