import React from 'react';
import { Loader2 } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'soft';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Variant contrast notes (WCAG AA, normal text):
 * - primary  indigo-600 (#4f46e5) on white 6.3:1
 * - secondary gray-900 on white / gray-900 on gray-100 in dark
 * - outline / ghost use gray-700 / gray-300 text, never gray-400
 * - danger  red-600 on white 4.8:1
 * - success green-700 on white 5.0:1
 * - soft    indigo-600 on indigo-50 6.1:1 / indigo-300 on indigo-950 in dark
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-600 bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-e1 shadow-indigo-500/20 hover:shadow-glow focus-visible:ring-indigo-400 dark:bg-indigo-600 dark:hover:bg-indigo-500 motion-safe:hover:-translate-y-0.5',
  secondary:
    'bg-gray-900 text-white hover:bg-gray-800 active:bg-gray-950 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white shadow-e1 focus-visible:ring-gray-500 motion-safe:hover:-translate-y-0.5',
  outline:
    'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-violet-300 dark:hover:border-violet-700 active:bg-gray-100 dark:active:bg-gray-700 focus-visible:ring-gray-400 hover:shadow-e1',
  ghost:
    'text-gray-600 dark:text-gray-300 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 active:bg-gray-200 dark:active:bg-gray-700 focus-visible:ring-gray-400',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-e1 focus-visible:ring-red-500 motion-safe:hover:-translate-y-0.5',
  success:
    'bg-green-700 text-white hover:bg-green-800 active:bg-green-900 shadow-e1 focus-visible:ring-green-600 motion-safe:hover:-translate-y-0.5',
  soft:
    'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 active:bg-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-300 dark:hover:bg-indigo-900/60 dark:active:bg-indigo-900/80 focus-visible:ring-indigo-400 hover:shadow-e1',
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'h-7 px-2.5 text-xs gap-1 rounded-lg',
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-control',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-control',
};

const iconSizeClasses: Record<ButtonSize, string> = {
  xs: '[&>svg]:w-3 [&>svg]:h-3',
  sm: '[&>svg]:w-3.5 [&>svg]:h-3.5',
  md: '[&>svg]:w-4 [&>svg]:h-4',
  lg: '[&>svg]:w-5 [&>svg]:h-5',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
  children,
  // Default to the non-destructive outline style: primary (indigo) is reserved
  // for genuine calls-to-action, so a missing variant can never paint a wall of
  // saturated indigo buttons.
  variant = 'outline',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  disabled,
  className = '',
  ...rest
}, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={twMerge(
        'inline-flex select-none items-center justify-center font-medium transition-all duration-fast ease-out active:scale-[0.98] active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:pointer-events-none disabled:opacity-60 disabled:active:scale-100',
        variantClasses[variant],
        sizeClasses[size],
        iconSizeClasses[size],
        fullWidth ? 'w-full' : '',
        className
      )}
      {...rest}
    >
      {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : icon}
      {children}
      {iconRight}
    </button>
  );
});
Button.displayName = 'Button';

export default Button;
