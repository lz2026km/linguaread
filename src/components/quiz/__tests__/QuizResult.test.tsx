import { render, screen, fireEvent } from '@testing-library/react';
import QuizResult from '../QuizResult';

const defaultProps = {
  score: 8,
  total: 10,
  correctAnswers: 8,
  wrongWords: ['apple', 'banana'],
  onRetry: vi.fn(),
  onBack: vi.fn(),
};

describe('QuizResult', () => {
  beforeEach(() => vi.clearAllMocks());

  test('renders score and percentage', () => {
    render(<QuizResult {...defaultProps} />);
    expect(screen.getByText('8/10')).toBeDefined();
    expect(screen.getByText('正确率 80%')).toBeDefined();
  });

  test('renders feedback message', () => {
    render(<QuizResult {...defaultProps} />);
    expect(screen.getByText('很棒！')).toBeDefined();
  });

  test('renders wrong words list', () => {
    render(<QuizResult {...defaultProps} />);
    expect(screen.getByText('apple')).toBeDefined();
    expect(screen.getByText('banana')).toBeDefined();
  });

  test('calls onRetry when retry clicked', () => {
    render(<QuizResult {...defaultProps} />);
    fireEvent.click(screen.getByText('重新测试'));
    expect(defaultProps.onRetry).toHaveBeenCalled();
  });

  test('calls onBack when back clicked', () => {
    render(<QuizResult {...defaultProps} />);
    fireEvent.click(screen.getByText('返回'));
    expect(defaultProps.onBack).toHaveBeenCalled();
  });
});
