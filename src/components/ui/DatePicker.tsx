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

const MONTH_NAMES = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
const DAY_NAMES = ['日', '一', '二', '三', '四', '五', '六'];

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = '选择日期',
  minDate,
  maxDate,
  disabled = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value || new Date());
  const containerRef = useRef<HTMLDivElement>(null);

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
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="flex items-center gap-2 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 transition-colors"
      >
        <Calendar className="h-4 w-4 text-text-muted" />
        <span className={value ? '' : 'text-text-muted'}>
          {value ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` : placeholder}
        </span>
      </Button>

      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control shadow-lg p-3 w-72 animate-scale-in">
          <div className="flex items-center justify-between mb-3">
            <Button variant="ghost" onClick={handlePrevMonth} aria-label="上个月" className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="text-sm font-medium">{year}年 {MONTH_NAMES[month]}</span>
            <Button variant="ghost" onClick={handleNextMonth} aria-label="下个月" className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 mb-1">
            {DAY_NAMES.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-text-muted py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {days.map((day, i) =>
              day === null ? (
                <div key={`empty-${i}`} />
              ) : (
                <Button variant="ghost"
                  key={day}
                  onClick={() => handleDayClick(day)}
                  disabled={isDisabled(day)}
                  className={`h-8 w-8 text-sm rounded-full flex items-center justify-center transition-colors
                    ${value && isSameDay(new Date(year, month, day), value)
                      ? 'bg-primary text-white'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'}
                    ${isDisabled(day) ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {day}
                </Button>
              )
            )}
          </div>

          <div className="flex justify-between mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
            <Button variant="ghost"
              onClick={() => { onChange?.(new Date()); setIsOpen(false); }}
              className="text-xs text-primary hover:underline"
            >
              今天
            </Button>
            <Button variant="ghost"
              onClick={() => { onChange?.(null); setIsOpen(false); }}
              className="text-xs text-text-muted hover:text-gray-600"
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
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const [selecting, setSelecting] = useState<'start' | 'end'>('start');
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="flex items-center gap-2 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 transition-colors"
      >
        <Calendar className="h-4 w-4 text-text-muted" />
        <span className={value?.start ? '' : 'text-text-muted'}>{formatRange()}</span>
      </Button>

      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control shadow-lg p-3 w-72 animate-scale-in">
          <div className="flex items-center justify-between mb-3">
            <Button variant="ghost" onClick={() => setViewDate(new Date(year, month - 1, 1))} aria-label="上个月" className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="text-sm font-medium">{year}年 {MONTH_NAMES[month]}</span>
            <Button variant="ghost" onClick={() => setViewDate(new Date(year, month + 1, 1))} aria-label="下个月" className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 mb-1">
            {DAY_NAMES.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-text-muted py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {days.map((day, i) =>
              day === null ? (
                <div key={`empty-${i}`} />
              ) : (
                <Button variant="ghost"
                  key={day}
                  onClick={() => handleDayClick(day)}
                  onMouseEnter={() => setHoverDate(new Date(year, month, day))}
                  onMouseLeave={() => setHoverDate(null)}
                  className={`h-8 w-8 text-sm rounded-full flex items-center justify-center transition-colors cursor-pointer
                    ${(value?.start && isSameDay(new Date(year, month, day), value.start)) ||
                      (value?.end && isSameDay(new Date(year, month, day), value.end))
                      ? 'bg-primary text-white'
                      : value?.start && value?.end && isDateInRange(new Date(year, month, day), value.start, value.end)
                      ? 'bg-primary/20 text-primary'
                      : value?.start && !value.end && hoverDate && isDateInRange(new Date(year, month, day), value.start, hoverDate)
                      ? 'bg-primary/10 text-primary'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                  {day}
                </Button>
              )
            )}
          </div>

          <div className="flex justify-between mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
            <span className="text-xs text-text-muted">
              {selecting === 'start' ? '选择开始日期' : '选择结束日期'}
            </span>
            <Button variant="ghost"
              onClick={() => { onChange?.({ start: null, end: null }); setIsOpen(false); setSelecting('start'); }}
              className="text-xs text-text-muted hover:text-gray-600"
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
