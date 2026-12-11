import React from 'react';
import { twMerge } from 'tailwind-merge';
import Button, { type ButtonProps } from '../ui/Button';

export interface FilterChipProps extends Omit<ButtonProps, 'variant' | 'size'> {
  /** Selected filter state. Drives both colour and `aria-pressed`. */
  active?: boolean;
  /** `pill` for category filters, `control` for compact tab-like bars. */
  shape?: 'pill' | 'control';
}

/**
 * Shared filter/tab chip: one 44px-tall touch target, consistent indigo/violet
 * active state, and a neutral outline idle state. Reused by list filter bars so
 * hover/focus/pressed feedback does not drift between pages.
 */
const FilterChip = React.forwardRef<HTMLButtonElement, FilterChipProps>(({
  active = false,
  shape = 'pill',
  className = '',
  children,
  ...rest
}, ref) => (
  <Button
    ref={ref}
    variant={active ? 'primary' : 'outline'}
    size="sm"
    aria-pressed={active}
    className={twMerge(
      'min-h-touch !h-auto !rounded-full !px-4 !py-2 !text-sm whitespace-nowrap',
      shape === 'control' && '!rounded-lg !px-3',
      className
    )}
    {...rest}
  >
    {children}
  </Button>
));
FilterChip.displayName = 'FilterChip';

export default FilterChip;
