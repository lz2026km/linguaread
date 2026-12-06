import type { CSSProperties } from 'react';

/**
 * Shared chart styling for the design-system chart wrappers.
 * Colours are CSS custom properties so light/dark themes switch automatically
 * without re-rendering the chart.
 */
export const chartTooltipStyle: CSSProperties = {
  borderRadius: 12,
  border: '1px solid var(--border-default)',
  background: 'var(--surface)',
  color: 'var(--text-primary)',
  boxShadow: 'var(--elevation-2)',
  fontSize: 12,
};

export const chartTooltipItemStyle: CSSProperties = {
  color: 'var(--text-secondary)',
};

export const chartTooltipLabelStyle: CSSProperties = {
  color: 'var(--text-primary)',
  fontWeight: 600,
};

export const chartAxisProps = {
  stroke: 'var(--border-default)',
  tick: { fill: 'var(--text-muted)', fontSize: 12 },
  tickLine: false,
} as const;

export const chartGridProps = {
  strokeDasharray: '3 3',
  stroke: 'var(--border-default)',
  vertical: false,
} as const;

export const chartLegendProps = {
  wrapperStyle: { color: 'var(--text-secondary)', fontSize: 12 },
} as const;

/** Compose a concise accessible label for a chart. */
export function buildChartLabel(title: string | undefined, fallback: string, series: string[]): string {
  const base = title || fallback;
  return series.length > 0 ? `${base}：${series.join('、')}` : base;
}
