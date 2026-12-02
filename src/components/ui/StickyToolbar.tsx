import React from 'react';
import { twMerge } from 'tailwind-merge';

interface StickyToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible label for the toolbar landmark. */
  label?: string;
  /** Override the surface (e.g. on an always-dark page). */
  inverted?: boolean;
}

/**
 * Shared sticky toolbar used by library/video/blog headers.
 * Uses the semantic surface token so it adapts to light and dark themes,
 * and ships a stable z-index from the layout tokens.
 */
const StickyToolbar = React.forwardRef<HTMLDivElement, StickyToolbarProps>(
  ({ label, inverted = false, className = '', children, ...rest }, ref) => (
    <div
      ref={ref}
      role="toolbar"
      aria-label={label}
      className={twMerge(
        'sticky top-0 z-sticky -mx-3 px-3 sm:-mx-4 sm:px-4 lg:-mx-6 lg:px-6 border-b border-subtle py-3 backdrop-blur-sm',
        inverted
          ? 'bg-gray-900/95 border-gray-800'
          : 'bg-surface/95 dark:bg-gray-900/95',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
);
StickyToolbar.displayName = 'StickyToolbar';

export default StickyToolbar;
