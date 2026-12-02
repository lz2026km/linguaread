import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import HomeDashboardWidgets from '../HomeDashboardWidgets';
import { dashboardQuotes, dashboardWords } from '../homeSummary';

beforeAll(() => {
  if (!('speechSynthesis' in window)) {
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { getVoices: () => [], speak: () => undefined, cancel: () => undefined },
    });
  }
});

describe('HomeDashboardWidgets', () => {
  it('mounts the whole widget hub', () => {
    renderWithProviders(<HomeDashboardWidgets />);
    expect(screen.getByTestId('home-dashboard-widgets')).toBeInTheDocument();
  });

  it('provides a lightweight curated word and quote sample', () => {
    expect(dashboardWords.length).toBeGreaterThan(0);
    expect(dashboardQuotes.every((q) => q.text && q.author)).toBe(true);
    expect(dashboardWords[0]).toHaveProperty('phonetic');
  });
});
