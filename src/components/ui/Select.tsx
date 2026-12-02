import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown, Check } from 'lucide-react';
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
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === value);

  const filteredOptions = searchable
    ? options.filter((o) =>
        o.label.toLowerCase().includes(search.toLowerCase()) ||
        o.value.toLowerCase().includes(search.toLowerCase())
      )
    : options;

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
      const item = listRef.current.children[highlightedIndex] as HTMLElement;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, isOpen]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0) {
            const opt = filteredOptions[highlightedIndex];
            if (opt && !opt.disabled) {
              onValueChange?.(opt.value);
              setIsOpen(false);
              setSearch('');
            }
          } else if (!isOpen) {
            setIsOpen(true);
          }
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          } else {
            setHighlightedIndex((prev) => {
              let next = prev + 1;
              while (next < filteredOptions.length && filteredOptions[next]?.disabled) next++;
              return next < filteredOptions.length ? next : prev;
            });
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex((prev) => {
            let next = prev - 1;
            while (next >= 0 && filteredOptions[next]?.disabled) next--;
            return next >= 0 ? next : prev;
          });
          break;
        case 'Escape':
          setIsOpen(false);
          setSearch('');
          break;
        case 'Backspace':
          if (clearable && value) {
            onValueChange?.('');
          }
          break;
      }
    },
    [isOpen, highlightedIndex, filteredOptions, onValueChange, disabled, clearable, value]
  );

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onValueChange?.('');
    setSearch('');
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button variant="outline"
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className={`flex items-center justify-between w-full rounded-lg border bg-white dark:bg-gray-800 transition-colors
          ${sizeClasses[size]}
          ${isOpen ? 'border-primary ring-2 ring-primary/20' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          focus:outline-none`}
      >
        <div className="flex items-center gap-2 truncate">
          {selectedOption?.icon}
          <span className={`truncate ${selectedOption ? 'text-gray-900 dark:text-gray-100' : 'text-text-muted'}`}>
            {selectedOption?.label || placeholder}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {clearable && value && !disabled && (
            <Button variant="ghost"
              onClick={handleClear}
              className="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <span className="text-text-muted text-xs">&times;</span>
            </Button>
          )}
          <ChevronDown
            className={`h-4 w-4 text-text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </Button>

      {isOpen && (
        <div
          ref={listRef}
          className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control shadow-lg overflow-hidden animate-scale-in max-h-60 overflow-y-auto"
        >
          {searchable && (
            <div className="p-2 border-b border-gray-100 dark:border-gray-700">
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setHighlightedIndex(0); }}
                placeholder="搜索..."
                className="w-full px-2 py-1 text-sm rounded border border-gray-200 dark:border-gray-600 bg-transparent focus:outline-none focus:border-primary"
              />
            </div>
          )}

          {filteredOptions.length === 0 ? (
            <div className="p-4 text-center text-sm text-text-muted">无结果</div>
          ) : (
            filteredOptions.map((option, index) => (
              <Button variant="primary"
                key={option.value}
                type="button"
                onClick={() => {
                  if (!option.disabled) {
                    onValueChange?.(option.value);
                    setIsOpen(false);
                    setSearch('');
                  }
                }}
                onMouseEnter={() => setHighlightedIndex(index)}
                disabled={option.disabled}
                className={`flex items-center gap-2 w-full px-3 py-2 text-left text-sm transition-colors
                  ${option.value === value ? 'bg-primary/10 text-primary' : 'text-gray-700 dark:text-text-muted'}
                  ${highlightedIndex === index ? 'bg-gray-50 dark:bg-gray-700' : ''}
                  ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              >
                {option.icon && <span className="flex-shrink-0">{option.icon}</span>}
                <div className="flex-1 min-w-0">
                  <div className="truncate">{option.label}</div>
                  {option.description && (
                    <div className="text-xs text-text-muted truncate">{option.description}</div>
                  )}
                </div>
                {option.value === value && <Check className="h-4 w-4 flex-shrink-0 text-primary" />}
              </Button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Select;
