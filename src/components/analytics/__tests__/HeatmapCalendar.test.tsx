import { render, screen } from '@testing-library/react';
import HeatmapCalendar from '../HeatmapCalendar';

describe('HeatmapCalendar', () => {
  it('renders the heatmap title', () => {
    render(<HeatmapCalendar data={{}} />);
    expect(screen.getByText('Activity Heatmap')).toBeInTheDocument();
  });

  it('renders with empty data', () => {
    render(<HeatmapCalendar data={{}} />);
    expect(screen.getByText(/0 total actions/)).toBeInTheDocument();
  });

  it('renders with activity data', () => {
    const data = { '2026-01-15': 5, '2026-01-16': 10 };
    render(<HeatmapCalendar data={data} year={2026} />);
    expect(screen.getByText(/15 total actions/)).toBeInTheDocument();
  });

  it('renders legend labels', () => {
    render(<HeatmapCalendar data={{}} />);
    expect(screen.getByText('Less')).toBeInTheDocument();
    expect(screen.getByText('More')).toBeInTheDocument();
  });

  it('renders SVG grid', () => {
    const { container } = render(<HeatmapCalendar data={{}} />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders month labels', () => {
    render(<HeatmapCalendar data={{}} year={2026} />);
    expect(screen.getByText('Jan')).toBeInTheDocument();
    expect(screen.getByText('Dec')).toBeInTheDocument();
  });
});
