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
  sm: 'h-12 w-12 mb-3 [&>svg]:w-6 [&>svg]:h-6',
  md: 'h-16 w-16 mb-4 [&>svg]:w-8 [&>svg]:h-8',
  lg: 'h-20 w-20 mb-4 [&>svg]:w-10 [&>svg]:h-10',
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
      className={`flex flex-col items-center justify-center text-center ${sizeClasses[size]} ${className}`}
    >
      {illustration ? (
        <div className="mb-4" aria-hidden="true">{illustration}</div>
      ) : icon ? (
        <div
          aria-hidden="true"
          className={`flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-500 ring-1 ring-inset ring-indigo-100/70 dark:from-indigo-900/30 dark:to-violet-900/20 dark:text-indigo-300 dark:ring-indigo-800/30 ${iconSizes[size]}`}
        >
          {icon}
        </div>
      ) : null}

      <h3 className={`${titleSizes[size]} font-bold leading-zh tracking-normal text-balance text-text-primary`}>
        {title}
      </h3>

      {description && (
        <p className="mt-2 max-w-sm text-pretty text-sm leading-zh text-text-muted">
          {description}
        </p>
      )}

      {(action || secondaryAction) && (
        <div className="mt-4 flex items-center gap-3">
          {action && (
            <Button
              variant={action.variant === 'secondary' ? 'outline' : 'primary'}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="ghost" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
