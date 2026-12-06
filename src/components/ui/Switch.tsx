import React, { useId } from 'react';
import Button from './Button';

interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  'aria-label'?: string;
}

const sizeConfig = {
  sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', translate: 'translate-x-4' },
  md: { track: 'w-10 h-5', thumb: 'w-4 h-4', translate: 'translate-x-5' },
  lg: { track: 'w-12 h-6', thumb: 'w-5 h-5', translate: 'translate-x-6' },
};

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onCheckedChange,
  disabled = false,
  className = '',
  size = 'md',
  label,
  'aria-label': ariaLabel,
}) => {
  const config = sizeConfig[size];
  const labelId = useId();

  // NOTE: no manual key handler. This is a native <button>, so Enter/Space
  // already dispatch a click; handling keys as well toggled the switch twice.
  const switchElement = (
    <Button
      variant="ghost"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label ? undefined : ariaLabel}
      aria-labelledby={label ? labelId : undefined}
      disabled={disabled}
      onClick={() => !disabled && onCheckedChange(!checked)}
      className={`relative inline-flex items-center rounded-full p-0 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900
        ${config.track}
        ${checked ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'}
        ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0.5 top-0.5 rounded-full bg-white shadow-e1 transition-transform duration-200
          ${config.thumb}
          ${checked ? config.translate : 'translate-x-0'}`}
      />
    </Button>
  );

  if (label) {
    return (
      <div className={`inline-flex items-center gap-2 ${disabled ? 'opacity-60' : ''}`}>
        {switchElement}
        <span
          id={labelId}
          onClick={() => !disabled && onCheckedChange(!checked)}
          className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${disabled ? '' : 'cursor-pointer'}`}
        >
          {label}
        </span>
      </div>
    );
  }

  return switchElement;
};

export default Switch;
