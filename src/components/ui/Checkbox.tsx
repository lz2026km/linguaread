import React, { useId } from 'react';
import { Check, Minus } from 'lucide-react';
import Button from './Button';

type CheckState = 'checked' | 'unchecked' | 'indeterminate';

interface CheckboxProps {
  checked: CheckState | boolean;
  onCheckedChange: (checked: CheckState) => void;
  disabled?: boolean;
  className?: string;
  label?: string;
  'aria-label'?: string;
}

function getCheckState(checked: CheckState | boolean): CheckState {
  if (checked === true) return 'checked';
  if (checked === false) return 'unchecked';
  return checked;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked: checkedProp,
  onCheckedChange,
  disabled = false,
  className = '',
  label,
  'aria-label': ariaLabel,
}) => {
  const state = getCheckState(checkedProp);
  const labelId = useId();

  const handleClick = () => {
    if (disabled) return;
    const nextState: CheckState =
      state === 'unchecked' ? 'checked' : state === 'checked' ? 'indeterminate' : 'unchecked';
    onCheckedChange(nextState);
  };

  // Native button: Enter/Space already trigger onClick. A key handler on top
  // would toggle twice (unchecked → checked → indeterminate in one keypress).
  const checkboxElement = (
    <Button
      variant="ghost"
      type="button"
      role="checkbox"
      aria-checked={state === 'indeterminate' ? 'mixed' : state === 'checked'}
      aria-label={label ? undefined : ariaLabel}
      aria-labelledby={label ? labelId : undefined}
      disabled={disabled}
      onClick={handleClick}
      className={`flex h-5 w-5 items-center justify-center rounded border-2 p-0 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900
        ${state === 'checked' || state === 'indeterminate'
          ? 'border-indigo-600 bg-indigo-600 text-white hover:border-indigo-700 hover:bg-indigo-700'
          : 'border-gray-300 bg-white hover:border-indigo-500 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-indigo-400'}
        ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${className}`}
    >
      {state === 'checked' && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
      {state === 'indeterminate' && <Minus className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
    </Button>
  );

  if (label) {
    return (
      <div className={`inline-flex items-center gap-2 ${disabled ? 'opacity-60' : ''}`}>
        {checkboxElement}
        <span
          id={labelId}
          onClick={handleClick}
          className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${disabled ? '' : 'cursor-pointer'}`}
        >
          {label}
        </span>
      </div>
    );
  }

  return checkboxElement;
};

export default Checkbox;
