import { render, fireEvent } from '@testing-library/react';
import Rating from '../Rating';

describe('Rating', () => {
  it('renders with default rating', () => {
    const { container } = render(<Rating initialRating={3} />);
    const filledStars = container.querySelectorAll('.fill-yellow-400');
    expect(filledStars.length).toBe(3);
  });

  it('calls onChange when clicked', () => {
    const onChange = vi.fn();
    const { container } = render(<Rating onChange={onChange} />);
    const stars = container.querySelectorAll('button');
    fireEvent.click(stars[2]);
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it('shows readonly state', () => {
    const onChange = vi.fn();
    const { container } = render(<Rating readonly onChange={onChange} />);
    const stars = container.querySelectorAll('button');
    fireEvent.click(stars[0]);
    expect(onChange).not.toHaveBeenCalled();
  });
});