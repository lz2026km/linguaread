import { render, screen } from '@testing-library/react';
import Badge from '../Badge';

describe('Badge', () => {
  it('renders children text', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies variant class for success', () => {
    const { container } = render(<Badge variant="success">OK</Badge>);
    expect(container.querySelector('.bg-green-100')).toBeInTheDocument();
  });

  it('applies variant class for warning', () => {
    const { container } = render(<Badge variant="warning">Careful</Badge>);
    expect(container.querySelector('.bg-yellow-100')).toBeInTheDocument();
  });

  it('applies variant class for error', () => {
    const { container } = render(<Badge variant="error">Bad</Badge>);
    expect(container.querySelector('.bg-red-100')).toBeInTheDocument();
  });

  it('applies size class md', () => {
    const { container } = render(<Badge size="md">Big</Badge>);
    expect(container.querySelector('.text-sm')).toBeInTheDocument();
  });

  it('defaults to sm size', () => {
    const { container } = render(<Badge>Small</Badge>);
    expect(container.querySelector('.text-xs')).toBeInTheDocument();
  });
});
