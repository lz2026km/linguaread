import { render, screen, act } from '@testing-library/react';
import LevelUpModal from '../LevelUpModal';

describe('LevelUpModal', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders when show is true', () => {
    render(<LevelUpModal level={5} show onClose={() => {}} />);
    expect(screen.getByText('Level Up!')).toBeInTheDocument();
  });

  it('does not render when show is false', () => {
    render(<LevelUpModal level={5} show={false} onClose={() => {}} />);
    expect(screen.queryByText('Level Up!')).not.toBeInTheDocument();
  });

  it('displays the level number', () => {
    render(<LevelUpModal level={10} show onClose={() => {}} />);
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('displays Continue button', () => {
    render(<LevelUpModal level={3} show onClose={() => {}} />);
    expect(screen.getByText('Continue')).toBeInTheDocument();
  });

  it('calls onClose when Continue is clicked', () => {
    const onClose = vi.fn();
    render(<LevelUpModal level={2} show onClose={onClose} />);
    screen.getByText('Continue').click();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose after 8 seconds', () => {
    const onClose = vi.fn();
    render(<LevelUpModal level={4} show onClose={onClose} />);
    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose on Escape key', () => {
    const onClose = vi.fn();
    render(<LevelUpModal level={3} show onClose={onClose} />);
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
