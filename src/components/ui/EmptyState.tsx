import type { ReactNode } from 'react';
import Button from './Button';


/**
 * Icon policy: EmptyState icons must be lucide React components, never raw
 * emoji or hand-written SVG. For emoji that comes from data, wrap it with
 * `EmojiIcon` before passing it here. Illustrations are reserved for the
 * dedicated `illustration` slot.
 */
interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  illustration?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const sizeClasses = {
  sm: 'py-8 px-4',
  md: 'py-12 px-4',
  lg: 'py-16 px-4',
};

const iconSizes = {
  sm: 'text-3xl mb-2',
  md: 'text-4xl mb-4',
  lg: 'text-5xl mb-4',
};

const titleSizes = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-xl',
};

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  illustration,
  size = 'md',
  action,
  secondaryAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center ${sizeClasses[size]} text-center ${className}`}
    >
      {illustration ? (
        <div className="mb-4">{illustration}</div>
      ) : icon ? (
        <div className={`${iconSizes[size]} text-muted [&>svg]:w-12 [&>svg]:h-12`}>{icon}</div>
      ) : null}

      <h3 className={`${titleSizes[size]} font-semibold text-text-primary`}>
        {title}
      </h3>

      {description && (
        <p className="text-sm text-muted mt-1 max-w-sm">{description}</p>
      )}

      {(action || secondaryAction) && (
        <div className="mt-4 flex items-center gap-3">
          {action && (
            <Button variant="ghost"
              onClick={action.onClick}
              className={
                action.variant === 'secondary'
                  ? 'px-4 py-2 text-sm font-medium rounded-control surface border border-default text-text-secondary hover:bg-surface-raised transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500'
                  : 'px-4 py-2 text-sm font-medium rounded-control bg-indigo-600 text-white hover:bg-indigo-700 shadow-e1 transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500'
              }
            >
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="ghost"
              onClick={secondaryAction.onClick}
              className="px-4 py-2 text-sm font-medium rounded-control text-muted hover:text-text-primary transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
