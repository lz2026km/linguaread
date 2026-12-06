import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmptyState from '../EmptyState';

describe('EmptyState', () => {
  it('renders title and description', () => {
    render(<EmptyState icon={<span />} title="No items" description="Nothing to see" />);
    expect(screen.getByText('No items')).toBeInTheDocument();
    expect(screen.getByText('Nothing to see')).toBeInTheDocument();
  });

  it('renders icon', () => {
    render(<EmptyState icon={<span data-testid="icon" />} title="Empty" />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('renders action button when provided', () => {
    render(
      <EmptyState
        icon={<span />}
        title="Empty"
        action={{ label: 'Add Item', onClick: () => {} }}
      />
    );
    expect(screen.getByRole('button', { name: 'Add Item' })).toBeInTheDocument();
  });

  it('calls action onClick when button clicked', async () => {
    const onClick = vi.fn();
    render(
      <EmptyState
        icon={<span />}
        title="Empty"
        action={{ label: 'Add', onClick }}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders a secondary action and calls its handler', async () => {
    const onSecondary = vi.fn();
    render(
      <EmptyState
        title="Empty"
        secondaryAction={{ label: 'Learn more', onClick: onSecondary }}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Learn more' }));
    expect(onSecondary).toHaveBeenCalledOnce();
  });

  it('uses the primary button style for the default action variant', () => {
    render(<EmptyState title="Empty" action={{ label: 'Create', onClick: () => {} }} />);
    expect(screen.getByRole('button', { name: 'Create' }).className).toContain('bg-indigo-600');
  });
});
