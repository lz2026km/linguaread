import React from 'react';
import { Plus, Minus } from 'lucide-react';
import Button from './Button';


interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Accessible name for the numeric input. */
  label?: string;
}

const sizeConfig = {
  sm: {
    button: 'w-7 h-7',
    input: 'w-12 h-7 text-xs',
    icon: 'h-3 w-3',
  },
  md: {
    button: 'w-9 h-9',
    input: 'w-16 h-9 text-sm',
    icon: 'h-4 w-4',
  },
  lg: {
    button: 'w-11 h-11',
    input: 'w-20 h-11 text-base',
    icon: 'h-5 w-5',
  },
};

export const Stepper: React.FC<StepperProps> = ({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  disabled = false,
  className = '',
  size = 'md',
  label = '数值',
}) => {
  const config = sizeConfig[size];
  const isMin = value <= min;
  const isMax = value >= max;

  const increment = () => {
    if (!disabled && !isMax) {
      onChange(Math.min(max, value + step));
    }
  };

  const decrement = () => {
    if (!disabled && !isMin) {
      onChange(Math.max(min, value - step));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    if (!isNaN(newValue)) {
      onChange(Math.min(max, Math.max(min, newValue)));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      increment();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      decrement();
    }
  };

  return (
    <div className={`inline-flex items-center ${className}`} role="group" aria-label={label}>
      <Button variant="ghost"
        type="button"
        onClick={decrement}
        disabled={disabled || isMin}
        aria-label="减少"
        className={`flex items-center justify-center rounded-l-lg border border-r-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors
          ${config.button}
          ${disabled || isMin ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <Minus className={config.icon} />
      </Button>

      <input
        type="number"
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        min={min}
        max={Number.isFinite(max) ? max : undefined}
        step={step}
        disabled={disabled}
        aria-label={label}
        inputMode="numeric"
        className={`${config.input} text-center border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
      />

      <Button variant="ghost"
        type="button"
        onClick={increment}
        disabled={disabled || isMax}
        aria-label="增加"
        className={`flex items-center justify-center rounded-r-lg border border-l-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors
          ${config.button}
          ${disabled || isMax ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <Plus className={config.icon} />
      </Button>
    </div>
  );
};

export default Stepper;
