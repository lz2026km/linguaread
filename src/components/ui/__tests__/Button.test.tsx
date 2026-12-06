import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../Button';

describe('Button', () => {
  it('defaults to the outline variant', () => {
    render(<Button>Default</Button>);
    const button = screen.getByRole('button', { name: 'Default' });
    expect(button.className).toContain('border-gray-300');
    expect(button.className).not.toContain('bg-indigo-600');
  });

  it('renders the primary variant with white text on indigo', () => {
    render(<Button variant="primary">Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.className).toContain('bg-indigo-600');
    expect(button.className).toContain('text-white');
  });

  it('renders danger and success variants', () => {
    const { rerender } = render(<Button variant="danger">Delete</Button>);
    expect(screen.getByRole('button', { name: 'Delete' }).className).toContain('bg-red-600');
    rerender(<Button variant="success">Done</Button>);
    expect(screen.getByRole('button', { name: 'Done' }).className).toContain('bg-green-700');
  });

  it('lets a caller className override variant classes via twMerge', () => {
    render(<Button variant="primary" className="bg-red-500">Override</Button>);
    const classes = screen.getByRole('button', { name: 'Override' }).className.split(/\s+/);
    expect(classes).toContain('bg-red-500');
    expect(classes).not.toContain('bg-indigo-600');
  });

  it('disables the button and marks it busy while loading', async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Loading</Button>);
    const button = screen.getByRole('button', { name: 'Loading' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders leading and trailing icons', () => {
    render(
      <Button icon={<span data-testid="left" />} iconRight={<span data-testid="right" />}>
        Icons
      </Button>
    );
    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
  });

  it('forwards refs and fullWidth', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref} fullWidth>Wide</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(screen.getByRole('button', { name: 'Wide' }).className).toContain('w-full');
  });
});
