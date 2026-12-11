import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import VirtualizedList from '../../perf/VirtualizedList';

describe('VirtualizedList', () => {
  const items = Array.from({ length: 100 }, (_, i) => ({ id: i, text: `Item ${i}` }));

  it('renders visible items', () => {
    render(
      <VirtualizedList
        items={items}
        itemHeight={40}
        containerHeight={200}
        renderItem={(item: (typeof items)[number]) => <div>{item.text}</div>}
      />
    );
    expect(screen.getByText('Item 0')).toBeInTheDocument();
  });

  it('does not render off-screen items', () => {
    render(
      <VirtualizedList
        items={items}
        itemHeight={40}
        containerHeight={200}
        renderItem={(item: (typeof items)[number]) => <div>{item.text}</div>}
      />
    );
    expect(screen.queryByText('Item 99')).not.toBeInTheDocument();
  });

  it('renders container with correct height', () => {
    const { container } = render(
      <VirtualizedList
        items={items}
        itemHeight={40}
        containerHeight={300}
        renderItem={(item: (typeof items)[number]) => <div>{item.text}</div>}
      />
    );
    const scrollContainer = container.firstElementChild as HTMLElement;
    expect(scrollContainer.style.height).toBe('300px');
  });

  it('applies className', () => {
    const { container } = render(
      <VirtualizedList
        items={items}
        itemHeight={40}
        containerHeight={200}
        renderItem={(item: (typeof items)[number]) => <div>{item.text}</div>}
        className="custom-class"
      />
    );
    expect(container.firstElementChild?.className).toContain('custom-class');
  });

  it('shows loading indicator', () => {
    render(
      <VirtualizedList
        items={items}
        itemHeight={40}
        containerHeight={200}
        renderItem={(item: (typeof items)[number]) => <div>{item.text}</div>}
        loading={true}
      />
    );
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});
