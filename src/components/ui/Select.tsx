import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { ChevronDown, Check, X } from 'lucide-react';
import Button from './Button';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  description?: string;
}

interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  searchable?: boolean;
  clearable?: boolean;
  /** Accessible name when there is no visible <label> pointing at the control. */
  'aria-label'?: string;
}

const sizeClasses = {
  sm: 'h-8 text-xs px-2',
  md: 'h-10 text-sm px-3',
  lg: 'h-12 text-base px-4',
};

export const Select: React.FC<SelectProps> = ({
  value,
  onValueChange,
  options,
  placeholder = '请选择',
  disabled = false,
  className = '',
  size = 'md',
  searchable = false,
  clearable = false,
  'aria-label': ariaLabel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const optionId = (index: number) => `${listboxId}-option-${index}`;

  const selectedOption = options.find((o) => o.value === value);

  const filteredOptions = searchable
    ? options.filter((o) =>
        o.label.toLowerCase().includes(search.toLowerCase()) ||
        o.value.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  const firstEnabledIndex = (list: SelectOption[]) => list.findIndex((o) => !o.disabled);

  const open = useCallback(() => {
    if (disabled) return;
    setIsOpen(true);
    const selectedIndex = filteredOptions.findIndex((o) => o.value === value && !o.disabled);
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : firstEnabledIndex(filteredOptions));
  }, [disabled, filteredOptions, value]);

  const close = useCallback((focusTrigger = false) => {
    setIsOpen(false);
    setSearch('');
    setHighlightedIndex(-1);
    if (focusTrigger) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable) {
      searchInputRef.current?.focus();
    }
  }, [isOpen, searchable]);

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && listRef.current) {
      const item = listRef.current.querySelector<HTMLElement>(`[data-option-index="${highlightedIndex}"]`);
      // jsdom (tests) and older browsers do not implement scrollIntoView.
      if (typeof item?.scrollIntoView === 'function') {
        item.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex, isOpen]);

  const moveHighlight = (direction: 1 | -1) => {
    if (filteredOptions.length === 0) return;
    setHighlightedIndex((prev) => {
      const start = prev < 0 ? (direction === 1 ? -1 : 0) : prev;
      let next = start;
      for (let i = 0; i < filteredOptions.length; i += 1) {
        next = (next + direction + filteredOptions.length) % filteredOptions.length;
        if (!filteredOptions[next]?.disabled) return next;
      }
      return prev;
    });
  };

  const selectOption = (option: SelectOption) => {
    if (option.disabled) return;
    onValueChange?.(option.value);
    close(true);
  };

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0) {
            const opt = filteredOptions[highlightedIndex];
            if (opt) selectOption(opt);
          } else if (!isOpen) {
            open();
          }
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen) open();
          else moveHighlight(1);
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (!isOpen) open();
          else moveHighlight(-1);
          break;
        case 'Home':
          if (isOpen) {
            e.preventDefault();
            setHighlightedIndex(firstEnabledIndex(filteredOptions));
          }
          break;
        case 'End':
          if (isOpen) {
            e.preventDefault();
            setHighlightedIndex(
              filteredOptions.map((o) => !o.disabled).lastIndexOf(true)
            );
          }
          break;
        case 'Escape':
          if (isOpen) {
            e.preventDefault();
            close(true);
          }
          break;
        case 'Tab':
          if (isOpen) close();
          break;
        case 'Backspace':
          if (!search && clearable && value) {
            onValueChange?.('');
          }
          break;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isOpen, highlightedIndex, filteredOptions, onValueChange, disabled, clearable, value, search]
  );

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onValueChange?.('');
    setSearch('');
    triggerRef.current?.focus();
  };

  const activeDescendant =
    isOpen && highlightedIndex >= 0 ? optionId(highlightedIndex) : undefined;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button
        ref={triggerRef}
        variant="outline"
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={searchable ? undefined : activeDescendant}
        aria-disabled={disabled || undefined}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className={`flex w-full items-center justify-between rounded-lg bg-white text-left dark:bg-gray-800 ${
          sizeClasses[size]
        } ${
          isOpen
            ? 'border-indigo-500 ring-2 ring-indigo-500/20'
            : 'border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500'
        } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${
          clearable && value && !disabled ? 'pr-12' : ''
        } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500`}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {selectedOption?.icon}
          <span className={`truncate ${selectedOption ? 'text-gray-900 dark:text-gray-100' : 'text-text-muted'}`}>
            {selectedOption?.label || placeholder}
          </span>
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </Button>

      {/* Sibling, not a child: a <button> inside a <button> is invalid HTML. */}
      {clearable && value && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="清除选择"
          className="absolute right-8 top-1/2 -translate-y-1/2 rounded p-1 text-text-muted transition-colors hover:bg-gray-100 hover:text-text-primary dark:hover:bg-gray-700"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}

      {isOpen && (
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel || placeholder}
          className="absolute z-popover mt-1 max-h-60 w-full animate-scale-in overflow-y-auto rounded-control border border-subtle bg-white shadow-e2 dark:bg-gray-800"
        >
          {searchable && (
            <div className="border-b border-subtle p-2">
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setHighlightedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                role="combobox"
                aria-expanded={isOpen}
                aria-controls={listboxId}
                aria-activedescendant={activeDescendant}
                aria-autocomplete="list"
                aria-label="搜索选项"
                placeholder="搜索..."
                className="w-full rounded border border-gray-200 bg-transparent px-2 py-1 text-sm text-text-primary focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600"
              />
            </div>
          )}

          {filteredOptions.length === 0 ? (
            <div className="p-4 text-center text-sm text-text-muted" role="status">无结果</div>
          ) : (
            filteredOptions.map((option, index) => {
              const selected = option.value === value;
              const highlighted = highlightedIndex === index;
              return (
                <div
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={option.disabled || undefined}
                  data-option-index={index}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectOption(option)}
                  onMouseEnter={() => !option.disabled && setHighlightedIndex(index)}
                  className={`flex items-center gap-2 px-3 py-2 text-left text-sm transition-colors ${
                    selected ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-200'
                  } ${highlighted ? 'bg-gray-50 dark:bg-gray-700' : ''} ${
                    option.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{option.label}</div>
                    {option.description && (
                      <div className="truncate text-xs text-text-muted">{option.description}</div>
                    )}
                  </div>
                  {selected && <Check className="h-4 w-4 flex-shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default Select;
