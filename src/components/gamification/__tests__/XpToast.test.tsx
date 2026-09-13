import { render, screen, act } from '@testing-library/react';
import XpToast from '../XpToast';

describe('XpToast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders when show is true', () => {
    render(<XpToast amount={50} source="readArticle" show onComplete={() => {}} />);
    expect(screen.getByText('+50 XP')).toBeInTheDocument();
  });

  it('does not render when show is false', () => {
    render(<XpToast amount={50} source="readArticle" show={false} onComplete={() => {}} />);
    expect(screen.queryByText('+50 XP')).not.toBeInTheDocument();
  });

  it('displays source label', () => {
    render(<XpToast amount={10} source="completeQuiz" show onComplete={() => {}} />);
    expect(screen.getByText('Complete Quiz')).toBeInTheDocument();
  });

  it('calls onComplete after 2 seconds', () => {
    const onComplete = vi.fn();
    render(<XpToast amount={25} source="addWord" show onComplete={onComplete} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('calls onComplete on click', () => {
    const onComplete = vi.fn();
    render(<XpToast amount={15} source="checkIn" show onComplete={onComplete} />);
    screen.getByText('+15 XP').click();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
