import type { ReactNode } from 'react';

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
        <div className={`${iconSizes[size]} text-gray-400 dark:text-gray-500`}>{icon}</div>
      ) : null}

      <h3 className={`${titleSizes[size]} font-semibold text-gray-900 dark:text-gray-100`}>
        {title}
      </h3>

      {description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-sm">{description}</p>
      )}

      {(action || secondaryAction) && (
        <div className="mt-4 flex items-center gap-3">
          {action && (
            <button
              onClick={action.onClick}
              className={
                action.variant === 'secondary'
                  ? 'px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors'
                  : 'px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors'
              }
            >
              {action.label}
            </button>
          )}
          {secondaryAction && (
            <button
              onClick={secondaryAction.onClick}
              className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            >
              {secondaryAction.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
