import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import AnimationPresets from '../AnimationPresets';

beforeAll(() => {
  class IntersectionObserverMock {
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
    takeRecords() { return []; }
  }
  (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver = IntersectionObserverMock;
});

describe('AnimationPresets', () => {
  it('renders the advanced animation presets', () => {
    renderWithProviders(<AnimationPresets />);
    expect(screen.getByTestId('animation-presets')).toBeInTheDocument();
    expect(screen.getByText('Magnetic button')).toBeInTheDocument();
  });
});
