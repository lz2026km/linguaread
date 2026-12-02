/**
 * Container width tokens — single source of truth for PageContainer and pages.
 * CSS custom properties are defined in src/index.css and mirrored in tailwind.config.js.
 */
export type ContainerWidth = 'narrow' | 'default' | 'wide' | 'full';

export const containerWidths: Record<ContainerWidth, string> = {
  narrow: 'var(--content-narrow)',
  default: 'var(--content-default)',
  wide: 'var(--content-wide)',
  full: 'none',
};

/** Tailwind max-width class for a container tier. */
export const containerWidthClasses: Record<ContainerWidth, string> = {
  narrow: 'max-w-narrow',
  default: 'max-w-default',
  wide: 'max-w-wide',
  full: 'max-w-none',
};

/**
 * Resolve the max-width utility class for a container tier.
 * Use in place of ad-hoc `max-w-3xl` / `max-w-[1600px]` strings.
 */
export function getContainerWidth(width: ContainerWidth = 'default'): string {
  return containerWidthClasses[width] ?? containerWidthClasses.default;
}

/** Resolve the raw CSS max-width value (useful for inline styles). */
export function getContainerWidthValue(width: ContainerWidth = 'default'): string {
  return containerWidths[width] ?? containerWidths.default;
}
