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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isDisabled) ctx.onValueChange(value);
    }
  };

  const radioInput = (
    <span
      className={`flex items-center justify-center w-5 h-5 rounded-full border-2 transition-all duration-200
        ${isSelected ? 'border-primary' : 'border-gray-300 dark:border-gray-600'}
        ${isDisabled ? 'opacity-50' : 'cursor-pointer hover:border-primary/70'}`}
    >
      {isSelected && (
        <span className="w-2.5 h-2.5 rounded-full bg-primary animate-scale-in" />
      )}
    </span>
  );

  if (card) {
    return (
      <label
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`
          flex items-start gap-3 p-4 rounded-control border-2 transition-all duration-200
          ${isSelected ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}
          ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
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
          className="sr-only"
        />
        {radioInput}
        <div className="flex-1">{children}</div>
      </label>
    );
  }

  return (
    <label
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`
        inline-flex items-center gap-2
        ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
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
        className="sr-only"
      />
      {radioInput}
      <span className="text-sm font-medium text-gray-700 dark:text-text-muted">{children}</span>
    </label>
  );
};

export default RadioGroup;
