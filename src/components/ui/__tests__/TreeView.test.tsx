import { render, fireEvent } from '@testing-library/react';
import TreeView from '../TreeView';

const nodes = [
  { id: '1', label: 'Root', children: [
    { id: '1-1', label: 'Child 1' },
    { id: '1-2', label: 'Child 2', children: [
      { id: '1-2-1', label: 'Grandchild' },
    ]},
  ]},
];

describe('TreeView', () => {
  it('renders root node', () => {
    render(<TreeView nodes={nodes} />);
    expect(document.body.textContent).toContain('Root');
  });

  it('expands on click', () => {
    render(<TreeView nodes={nodes} />);
    fireEvent.click(document.body.querySelector('button')!);
    expect(document.body.textContent).toContain('Child 1');
  });

  it('selects a node', () => {
    const onSelect = vi.fn();
    render(<TreeView nodes={nodes} onSelect={onSelect} />);
    fireEvent.click(document.body.querySelector('button')!);
    fireEvent.click(Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.includes('Child 1'))!);
    expect(onSelect).toHaveBeenCalledWith('1-1');
  });
});