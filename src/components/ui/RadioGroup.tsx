import React, { createContext, useContext, useId } from 'react';

interface RadioGroupContextType {
  value: string;
  onValueChange: (value: string) => void;
  disabled: boolean;
  name: string;
}

const RadioGroupContext = createContext<RadioGroupContextType | null>(null);

interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  name?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  'aria-label'?: string;
  children: React.ReactNode;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  value,
  defaultValue = '',
  onValueChange,
  disabled = false,
  name,
  className = '',
  orientation = 'vertical',
  'aria-label': ariaLabel,
  children,
}) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const generatedId = useId();
  // `useId` is stable across renders and SSR; Math.random() names changed on
  // every render and could break radio grouping after hydration.
  const groupName = name || generatedId;
  // A supplied value makes the group controlled; otherwise it owns its state.
  const currentValue = value !== undefined ? value : internalValue;

  const handleChange = (newValue: string) => {
    setInternalValue(newValue);
    onValueChange?.(newValue);
  };

  return (
    <RadioGroupContext.Provider
      value={{
        value: currentValue,
        onValueChange: handleChange,
        disabled,
        name: groupName,
      }}
    >
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-orientation={orientation}
        className={`
          ${orientation === 'horizontal' ? 'flex flex-wrap gap-2' : 'flex flex-col gap-2'}
          ${className}
        `}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
};

interface RadioGroupItemProps {
  value: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  card?: boolean;
}

export const RadioGroupItem: React.FC<RadioGroupItemProps> = ({
  value,
  disabled: itemDisabled = false,
  className = '',
  children,
  card = false,
}) => {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) throw new Error('RadioGroupItem must be used within RadioGroup');

  const isDisabled = ctx.disabled || itemDisabled;
  const isSelected = ctx.value === value;

  // Native radios already implement roving tabindex and arrow-key selection
  // inside a same-name group, so no custom tabIndex/key handler is needed.
  const radioInput = (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-900
        ${isSelected ? 'border-indigo-600' : 'border-gray-300 dark:border-gray-600'}
        ${isDisabled ? 'opacity-50' : isSelected ? '' : 'group-hover:border-indigo-500/70'}`}
    >
      {isSelected && (
        <span className="h-2.5 w-2.5 animate-scale-in rounded-full bg-indigo-600" />
      )}
    </span>
  );

  if (card) {
    return (
      <label
        className={`
          group flex items-start gap-3 rounded-control border-2 p-4 transition-all duration-200
          ${isSelected ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-900/20' : 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'}
          ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
          ${className}
        `}
      >
        <input
          type="radio"
          name={ctx.name}
          value={value}
          checked={isSelected}
          onChange={() => !isDisabled && ctx.onValueChange(value)}
          disabled={isDisabled}
          className="peer sr-only"
        />
        {radioInput}
        <div className="flex-1 text-sm text-text-primary">{children}</div>
      </label>
    );
  }

  return (
    <label
      className={`
        group inline-flex items-center gap-2
        ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${className}
      `}
    >
      <input
        type="radio"
        name={ctx.name}
        value={value}
        checked={isSelected}
        onChange={() => !isDisabled && ctx.onValueChange(value)}
        disabled={isDisabled}
        className="peer sr-only"
      />
      {radioInput}
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{children}</span>
    </label>
  );
};

export default RadioGroup;
