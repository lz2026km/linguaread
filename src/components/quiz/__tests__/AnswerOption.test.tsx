import { render, screen, fireEvent } from '@testing-library/react';
import AnswerOption from '../AnswerOption';

const defaultProps = {
  text: 'option text',
  index: 0,
  selected: false,
  showResult: false,
  onClick: vi.fn(),
};

describe('AnswerOption', () => {
  beforeEach(() => vi.clearAllMocks());

  test('renders letter and text', () => {
    render(<AnswerOption {...defaultProps} />);
    expect(screen.getByText('A')).toBeDefined();
    expect(screen.getByText('option text')).toBeDefined();
  });

  test('shows correct style when showResult and correct', () => {
    const { container } = render(<AnswerOption {...defaultProps} showResult correct />);
    const btn = container.querySelector('button');
    expect(btn?.className).toContain('border-green-500');
  });

  test('shows wrong style when showResult and selected but wrong', () => {
    const { container } = render(<AnswerOption {...defaultProps} showResult selected />);
    const btn = container.querySelector('button');
    expect(btn?.className).toContain('border-red-500');
  });

  test('calls onClick when clicked', () => {
    render(<AnswerOption {...defaultProps} />);
    fireEvent.click(screen.getByText('option text'));
    expect(defaultProps.onClick).toHaveBeenCalled();
  });
});
