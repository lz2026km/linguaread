import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import ExercisesShowcase from '../ExercisesShowcase';

beforeAll(() => {
  if (!('speechSynthesis' in window)) {
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { getVoices: () => [], speak: () => undefined, cancel: () => undefined },
    });
  }
});

describe('ExercisesShowcase', () => {
  it('mounts the exercise hub with its tab bar', () => {
    renderWithProviders(<ExercisesShowcase />);
    expect(screen.getByTestId('exercises-showcase')).toBeInTheDocument();
    expect(screen.getByText('听写')).toBeInTheDocument();
  });
});
