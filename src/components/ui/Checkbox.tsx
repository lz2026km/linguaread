import React from 'react';
import { Check, Minus } from 'lucide-react';
import Button from './Button';


type CheckState = 'checked' | 'unchecked' | 'indeterminate';

interface CheckboxProps {
  checked: CheckState | boolean;
  onCheckedChange: (checked: CheckState) => void;
  disabled?: boolean;
  className?: string;
  label?: string;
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
}) => {
  const state = getCheckState(checkedProp);

  const handleClick = () => {
    if (disabled) return;
    const nextState: CheckState =
      state === 'unchecked' ? 'checked' : state === 'checked' ? 'indeterminate' : 'unchecked';
    onCheckedChange(nextState);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const checkboxElement = (
    <Button variant="ghost"
      type="button"
      role="checkbox"
      aria-checked={state === 'indeterminate' ? 'mixed' : state === 'checked'}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 dark:focus:ring-offset-gray-800
        ${state === 'checked' || state === 'indeterminate'
          ? 'bg-primary border-primary text-white'
          : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-primary'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}`}
    >
      {state === 'checked' && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
      {state === 'indeterminate' && <Minus className="w-3.5 h-3.5" strokeWidth={3} />}
    </Button>
  );

  if (label) {
    return (
      <label className={`inline-flex items-center gap-2 ${disabled ? 'opacity-50' : 'cursor-pointer'}`}>
        {checkboxElement}
        <span className="text-sm font-medium text-gray-700 dark:text-text-muted">{label}</span>
      </label>
    );
  }

  return checkboxElement;
};

export default Checkbox;
