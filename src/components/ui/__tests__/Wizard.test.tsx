import { render, screen, fireEvent } from '@testing-library/react';
import Wizard from '../Wizard';

const steps = [
  { id: 's1', title: 'Step 1', titleZh: '第一步', content: <div>Content 1</div> },
  { id: 's2', title: 'Step 2', titleZh: '第二步', content: <div>Content 2</div> },
  { id: 's3', title: 'Step 3', titleZh: '第三步', content: <div>Content 3</div> },
];

describe('Wizard', () => {
  it('renders first step', () => {
    render(<Wizard steps={steps} />);
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.getByText('第一步')).toBeInTheDocument();
  });

  it('navigates to next step', () => {
    render(<Wizard steps={steps} />);
    fireEvent.click(screen.getByText('下一步'));
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  it('shows complete on last step', () => {
    render(<Wizard steps={steps} />);
    fireEvent.click(screen.getByText('下一步'));
    fireEvent.click(screen.getByText('下一步'));
    expect(screen.getByText('完成')).toBeInTheDocument();
  });

  it('calls onComplete on finish', () => {
    const onComplete = vi.fn();
    render(<Wizard steps={steps} onComplete={onComplete} />);
    fireEvent.click(screen.getByText('下一步'));
    fireEvent.click(screen.getByText('下一步'));
    fireEvent.click(screen.getByText('完成'));
    expect(onComplete).toHaveBeenCalled();
  });
});