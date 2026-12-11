import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}

/** Status/label badge component. */
const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'sm' }) => {
  const variantClasses: Record<string, string> = {
    default: 'bg-gray-100 text-gray-700 ring-gray-200/70 dark:bg-gray-700 dark:text-text-muted dark:ring-white/10',
    success: 'bg-green-100 text-green-700 ring-green-200/70 dark:bg-green-900 dark:text-green-300 dark:ring-green-700/40',
    warning: 'bg-yellow-100 text-yellow-700 ring-yellow-200/70 dark:bg-yellow-900 dark:text-yellow-300 dark:ring-yellow-700/40',
    error: 'bg-red-100 text-red-700 ring-red-200/70 dark:bg-red-900 dark:text-red-300 dark:ring-red-700/40',
    info: 'bg-indigo-100 text-indigo-700 ring-indigo-200/70 dark:bg-indigo-900 dark:text-indigo-300 dark:ring-indigo-700/40',
  };

  const sizeClasses: Record<string, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span className={`inline-flex items-center rounded-full font-semibold tracking-wide ring-1 ring-inset ${variantClasses[variant]} ${sizeClasses[size]}`}>
      {children}
    </span>
  );
};

export default Badge;
