import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import Button from './Button';


interface DatePickerProps {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  className?: string;
  /** BCP-47 locale used for month/weekday names. Defaults to zh-CN. */
  locale?: string;
}

interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface DateRangePickerProps extends Omit<DatePickerProps, 'value' | 'onChange'> {
  value?: DateRange | null;
  onChange?: (range: DateRange) => void;
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isDateInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  return date >= start && date <= end;
}

function getMonthNames(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { month: 'long' });
  return Array.from({ length: 12 }, (_, month) => formatter.format(new Date(2024, month, 1)));
}

function getDayNames(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  // 2024-01-07 is a Sunday.
  return Array.from({ length: 7 }, (_, day) => formatter.format(new Date(2024, 0, 7 + day)));
}

function formatDayAria(year: number, month: number, day: number, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(year, month, day));
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = '选择日期',
  minDate,
  maxDate,
  disabled = false,
  className = '',
  locale = 'zh-CN',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value || new Date());
  const containerRef = useRef<HTMLDivElement>(null);
  const monthNames = getMonthNames(locale);
  const dayNames = getDayNames(locale);
  const today = new Date();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const handlePrevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const handleDayClick = (day: number) => {
    const selected = new Date(year, month, day);
    onChange?.(selected);
    setIsOpen(false);
  };

  const isDisabled = (day: number): boolean => {
    const date = new Date(year, month, day);
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button variant="outline"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={value ? `选择的日期：${value.toLocaleDateString(locale)}` : placeholder}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="flex w-full items-center gap-2 border border-gray-300 bg-white px-3 py-2 text-sm transition-colors hover:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
      >
        <Calendar className="h-4 w-4 text-text-muted" aria-hidden="true" />
        <span className={value ? '' : 'text-text-muted'}>
          {value ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` : placeholder}
        </span>
      </Button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={`${year} ${monthNames[month]}`}
          className="absolute z-popover mt-1 w-72 animate-scale-in rounded-control border border-subtle bg-white p-3 shadow-e2 dark:bg-gray-800"
        >
          <div className="mb-3 flex items-center justify-between">
            <Button variant="ghost" onClick={handlePrevMonth} aria-label="上个月" className="h-9 w-9 rounded p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="text-sm font-medium" aria-live="polite">{year} {monthNames[month]}</span>
            <Button variant="ghost" onClick={handleNextMonth} aria-label="下个月" className="h-9 w-9 rounded p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mb-1 grid grid-cols-7 gap-0.5">
            {dayNames.map((d) => (
              <div key={d} aria-hidden="true" className="py-1 text-center text-xs font-medium text-text-muted">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5" aria-label="日期">
            {days.map((day, i) =>
              day === null ? (
                <div key={`empty-${i}`} />
              ) : (
                <Button variant="ghost"
                  key={day}
                  onClick={() => handleDayClick(day)}
                  disabled={isDisabled(day)}
                  aria-label={formatDayAria(year, month, day, locale)}
                  aria-current={isSameDay(new Date(year, month, day), today) ? 'date' : undefined}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors
                    ${value && isSameDay(new Date(year, month, day), value)
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'}
                    ${isDisabled(day) ? 'cursor-not-allowed opacity-30' : 'cursor-pointer'}`}
                >
                  {day}
                </Button>
              )
            )}
          </div>

          <div className="mt-2 flex justify-between border-t border-subtle pt-2">
            <Button variant="ghost"
              onClick={() => { onChange?.(new Date()); setIsOpen(false); }}
              className="text-xs text-indigo-600 hover:underline dark:text-indigo-400"
            >
              今天
            </Button>
            <Button variant="ghost"
              onClick={() => { onChange?.(null); setIsOpen(false); }}
              className="text-xs text-text-muted hover:text-text-primary"
            >
              清除
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  onChange,
  placeholder = '选择日期范围',
  minDate,
  maxDate,
  disabled = false,
  className = '',
  locale = 'zh-CN',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const [selecting, setSelecting] = useState<'start' | 'end'>('start');
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const monthNames = getMonthNames(locale);
  const dayNames = getDayNames(locale);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const handleDayClick = (day: number) => {
    const clicked = new Date(year, month, day);

    if (selecting === 'start') {
      onChange?.({ start: clicked, end: null });
      setSelecting('end');
    } else {
      if (value?.start && clicked < value.start) {
        onChange?.({ start: clicked, end: value.start });
      } else {
        onChange?.({ start: value?.start || null, end: clicked });
      }
      setSelecting('start');
      setIsOpen(false);
    }
  };

  const formatRange = (): string => {
    if (!value?.start) return placeholder;
    const start = `${value.start.getMonth() + 1}/${value.start.getDate()}`;
    if (!value.end) return `${start} - ...`;
    const end = `${value.end.getMonth() + 1}/${value.end.getDate()}`;
    return `${start} - ${end}`;
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button variant="ghost"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={value?.start ? `选择的日期范围：${formatRange()}` : placeholder}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="flex w-full items-center gap-2 border border-gray-300 bg-white px-3 py-2 text-sm transition-colors hover:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
      >
        <Calendar className="h-4 w-4 text-text-muted" aria-hidden="true" />
        <span className={value?.start ? '' : 'text-text-muted'}>{formatRange()}</span>
      </Button>

      {isOpen && (
        <div
          role="dialog"
          aria-label={`${year} ${monthNames[month]} 日期范围`}
          className="absolute z-popover mt-1 w-72 animate-scale-in rounded-control border border-subtle bg-white p-3 shadow-e2 dark:bg-gray-800"
        >
          <div className="mb-3 flex items-center justify-between">
            <Button variant="ghost" onClick={() => setViewDate(new Date(year, month - 1, 1))} aria-label="上个月" className="h-9 w-9 rounded p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="text-sm font-medium" aria-live="polite">{year} {monthNames[month]}</span>
            <Button variant="ghost" onClick={() => setViewDate(new Date(year, month + 1, 1))} aria-label="下个月" className="h-9 w-9 rounded p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mb-1 grid grid-cols-7 gap-0.5">
            {dayNames.map((d) => (
              <div key={d} aria-hidden="true" className="py-1 text-center text-xs font-medium text-text-muted">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5" aria-label="日期">
            {days.map((day, i) => {
              if (day === null) return <div key={`empty-${i}`} />;
              const date = new Date(year, month, day);
              const outOfRange = (minDate && date < minDate) || (maxDate && date > maxDate);
              return (
                <Button variant="ghost"
                  key={day}
                  onClick={() => handleDayClick(day)}
                  disabled={Boolean(outOfRange)}
                  aria-label={formatDayAria(year, month, day, locale)}
                  onMouseEnter={() => setHoverDate(date)}
                  onMouseLeave={() => setHoverDate(null)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors
                    ${(value?.start && isSameDay(date, value.start)) ||
                      (value?.end && isSameDay(date, value.end))
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : value?.start && value?.end && isDateInRange(date, value.start, value.end)
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                      : value?.start && !value.end && hoverDate && isDateInRange(date, value.start, hoverDate)
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'}
                    ${outOfRange ? 'cursor-not-allowed opacity-30' : 'cursor-pointer'}`}
                >
                  {day}
                </Button>
              );
            })}
          </div>

          <div className="mt-2 flex justify-between border-t border-subtle pt-2">
            <span className="text-xs text-text-muted">
              {selecting === 'start' ? '选择开始日期' : '选择结束日期'}
            </span>
            <Button variant="ghost"
              onClick={() => { onChange?.({ start: null, end: null }); setIsOpen(false); setSelecting('start'); }}
              className="text-xs text-text-muted hover:text-text-primary"
            >
              清除
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
