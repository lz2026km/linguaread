export const colors = {
  // Brand scale is indigo — the single source of truth mirrored by
  // src/index.css (`--brand-indigo`) and tailwind.config.js.
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },
  secondary: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
    950: '#2e1065',
  },
  // Accent is the light end of the same violet ramp as `secondary`
  // (accent[500] === --brand-accent #8b5cf6). Keeping both in the violet
  // family preserves the indigo/violet brand instead of introducing magenta.
  accent: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
    950: '#2e1065',
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
    950: '#052e16',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },
  danger: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },
  neutral: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },
  // Fixed dark-surface palette. For theme-aware UI prefer `semanticColors`
  // below (CSS variables) or the Tailwind `surface`/`text-primary` utilities.
  semantic: {
    bg: '#030712',
    surface: '#111827',
    surfaceHover: '#1f2937',
    border: '#374151',
    borderLight: '#4b5563',
    text: '#f9fafb',
    textSecondary: '#d1d5db',
    textMuted: '#9ca3af',
  },
  gradient: {
    blue: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    purple: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    green: 'linear-gradient(135deg, #22c55e, #06b6d4)',
    sunset: 'linear-gradient(135deg, #f97316, #ec4899)',
    ocean: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
    forest: 'linear-gradient(135deg, #10b981, #059669)',
    fire: 'linear-gradient(135deg, #ef4444, #f97316)',
    midnight: 'linear-gradient(135deg, #1e1b4b, #312e81)',
  },
  brand: {
    primary: '#4f46e5',
    secondary: '#7c3aed',
    accent: '#8b5cf6',
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
  },
} as const;

/** Semantic surface/text tokens. Prefer these over `darkMode ? x : y` ternaries. */
export const semanticColors = {
  surface: 'var(--surface)',
  surfaceRaised: 'var(--surface-raised)',
  textPrimary: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  textMuted: 'var(--text-muted)',
  borderDefault: 'var(--border-default)',
  borderSubtle: 'var(--border-subtle)',
  elevation: {
    1: 'var(--elevation-1)',
    2: 'var(--elevation-2)',
    3: 'var(--elevation-3)',
    4: 'var(--elevation-4)',
  },
} as const;

/** Radius tokens: controls / cards / chips. */
export const radius = {
  control: 'var(--radius-control)',
  card: 'var(--radius-card)',
  chip: 'var(--radius-chip)',
} as const;

export type ColorToken = typeof colors;
export type ColorScale = keyof typeof colors.primary;
export type ColorGroup = keyof typeof colors;
