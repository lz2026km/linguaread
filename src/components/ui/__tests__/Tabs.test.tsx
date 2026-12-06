import { render, screen, fireEvent } from '@testing-library/react';
import Tabs from '../Tabs';

const tabs = [
  { id: 'one', label: 'One' },
  { id: 'two', label: 'Two' },
  { id: 'three', label: 'Three' },
];

function renderTabs(activeTab = 'one') {
  const onTabChange = vi.fn();
  const result = render(
    <Tabs tabs={tabs} activeTab={activeTab} onTabChange={onTabChange}>
      <p>Panel content</p>
    </Tabs>
  );
  return { ...result, onTabChange };
}

describe('Tabs', () => {
  it('renders a tablist with the active tab selected', () => {
    renderTabs();
    expect(screen.getByRole('tablist', { name: '标签页' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('tabindex', '-1');
  });

  it('moves to the next tab with ArrowRight and focuses it', () => {
    const { onTabChange } = renderTabs();
    const first = screen.getByRole('tab', { name: 'One' });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    expect(onTabChange).toHaveBeenCalledWith('two');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveFocus();
  });

  it('wraps with ArrowLeft and supports Home/End', () => {
    const { onTabChange } = renderTabs();
    const first = screen.getByRole('tab', { name: 'One' });
    fireEvent.keyDown(first, { key: 'ArrowLeft' });
    expect(onTabChange).toHaveBeenCalledWith('three');

    fireEvent.keyDown(first, { key: 'End' });
    expect(onTabChange).toHaveBeenCalledWith('three');

    fireEvent.keyDown(first, { key: 'Home' });
    expect(onTabChange).toHaveBeenCalledWith('one');
  });

  it('links the panel to the active tab', () => {
    renderTabs('two');
    const panel = screen.getByRole('tabpanel');
    const active = screen.getByRole('tab', { name: 'Two' });
    expect(panel).toHaveAttribute('aria-labelledby', active.id);
    expect(active).toHaveAttribute('aria-controls', panel.id);
  });

  it('changes tabs on click', () => {
    const { onTabChange } = renderTabs();
    fireEvent.click(screen.getByRole('tab', { name: 'Three' }));
    expect(onTabChange).toHaveBeenCalledWith('three');
  });
});
