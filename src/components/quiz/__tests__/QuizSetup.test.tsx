import { render, screen, fireEvent } from '@testing-library/react';
import QuizSetup from '../QuizSetup';

const defaultProps = {
  title: '词汇测验',
  levels: [
    { id: 'easy', name: '简单' },
    { id: 'medium', name: '中等' },
    { id: 'hard', name: '困难' },
  ],
  selectedLevel: 'easy',
  onLevelChange: vi.fn(),
  questionCounts: [5, 10, 20] as const,
  questionCount: 10,
  onCountChange: vi.fn(),
  onStart: vi.fn(),
};

describe('QuizSetup', () => {
  beforeEach(() => vi.clearAllMocks());

  test('renders all level options', () => {
    render(<QuizSetup {...defaultProps} />);
    expect(screen.getByText('简单')).toBeDefined();
    expect(screen.getByText('中等')).toBeDefined();
    expect(screen.getByText('困难')).toBeDefined();
  });

  test('renders question count options', () => {
    render(<QuizSetup {...defaultProps} />);
    expect(screen.getByText('5题')).toBeDefined();
    expect(screen.getByText('10题')).toBeDefined();
    expect(screen.getByText('20题')).toBeDefined();
  });

  test('calls onLevelChange when level selected', () => {
    render(<QuizSetup {...defaultProps} />);
    fireEvent.click(screen.getByText('困难'));
    expect(defaultProps.onLevelChange).toHaveBeenCalledWith('hard');
  });

  test('calls onCountChange when count selected', () => {
    render(<QuizSetup {...defaultProps} />);
    fireEvent.click(screen.getByText('20题'));
    expect(defaultProps.onCountChange).toHaveBeenCalledWith(20);
  });

  test('calls onStart when start button clicked', () => {
    render(<QuizSetup {...defaultProps} />);
    fireEvent.click(screen.getByText('开始测验'));
    expect(defaultProps.onStart).toHaveBeenCalled();
  });
});
