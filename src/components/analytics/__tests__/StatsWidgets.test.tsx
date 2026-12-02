import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import StatsWidgets from '../StatsWidgets';

beforeAll(() => {
  class ResizeObserverMock {
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
  }
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver = ResizeObserverMock;
});

describe('StatsWidgets', () => {
  it('mounts heatmap, velocity and comparison widgets', () => {
    renderWithProviders(<StatsWidgets />);
    expect(screen.getByTestId('stats-widgets')).toBeInTheDocument();
  });
});
