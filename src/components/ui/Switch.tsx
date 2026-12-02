import React from 'react';
import Button from './Button';


interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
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
}) => {
  const config = sizeConfig[size];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!disabled) onCheckedChange(!checked);
    }
  };

  const switchElement = (
    <Button variant="ghost"
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onCheckedChange(!checked)}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-gray-800
        ${config.track}
        ${checked ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}`}
    >
      <span
        className={`absolute left-0.5 top-0.5 rounded-full bg-white shadow-e1 transition-transform duration-200
          ${config.thumb}
          ${checked ? config.translate : 'translate-x-0'}`}
      />
    </Button>
  );

  if (label) {
    return (
      <label className={`inline-flex items-center gap-2 ${disabled ? 'opacity-50' : 'cursor-pointer'}`}>
        {switchElement}
        <span className="text-sm font-medium text-gray-700 dark:text-text-muted">{label}</span>
      </label>
    );
  }

  return switchElement;
};

export default Switch;
