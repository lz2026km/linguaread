import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';

interface CalendarEvent { date: string; title: string; color?: string; }
interface CalendarGridProps {
  events?: CalendarEvent[];
  onDateClick?: (date: string) => void;
  highlightedDates?: string[];
  /** BCP-47 locale for month/weekday labels. Defaults to zh-CN. */
  locale?: string;
  className?: string;
}

function getDaysInMonth(year: number, month: number) { return new Date(year, month + 1, 0).getDate(); }
function getFirstDayOfMonth(year: number, month: number) { return new Date(year, month, 1).getDay(); }

function getMonthNames(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { month: 'long' });
  return Array.from({ length: 12 }, (_, month) => formatter.format(new Date(2024, month, 1)));
}

function getDayNames(locale: string): string[] {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  return Array.from({ length: 7 }, (_, day) => formatter.format(new Date(2024, 0, 7 + day)));
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  events = [],
  onDateClick,
  highlightedDates = [],
  locale = 'zh-CN',
  className = '',
}) => {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const monthNames = getMonthNames(locale);
  const dayNames = getDayNames(locale);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const prevMonth = () => { if (currentMonth === 0) { setCurrentYear(currentYear - 1); setCurrentMonth(11); } else setCurrentMonth(currentMonth - 1); };
  const nextMonth = () => { if (currentMonth === 11) { setCurrentYear(currentYear + 1); setCurrentMonth(0); } else setCurrentMonth(currentMonth + 1); };

  const dateKey = (day: number) => `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const isToday = (day: number) => day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  const isHighlighted = (day: number) => highlightedDates.includes(dateKey(day));
  const getEventsForDay = (day: number) => events.filter((e) => e.date === dateKey(day));

  return (
    <div className={`rounded-card border border-subtle bg-white p-4 shadow-e1 dark:bg-gray-800 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <Button variant="ghost" onClick={prevMonth} aria-label="上个月" className="h-9 w-9 rounded-lg p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </Button>
        <h3 className="font-semibold text-text-primary" aria-live="polite">{currentYear} {monthNames[currentMonth]}</h3>
        <Button variant="ghost" onClick={nextMonth} aria-label="下个月" className="h-9 w-9 rounded-lg p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1" aria-label="日历">
        {dayNames.map((d) => (
          <div key={d} aria-hidden="true" className="py-2 text-center text-xs font-medium text-text-muted">{d}</div>
        ))}
        {cells.map((day, i) => (
          <div key={i} className="aspect-square">
            {day !== null && (
              <Button
                variant="ghost"
                onClick={() => onDateClick?.(dateKey(day))}
                aria-label={`${new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(currentYear, currentMonth, day))}${getEventsForDay(day).length ? `，${getEventsForDay(day).length} 个事件` : ''}`}
                aria-current={isToday(day) ? 'date' : undefined}
                className={`flex h-full w-full flex-col items-center justify-center rounded-lg p-0 text-sm transition-colors ${
                  isToday(day)
                    ? 'bg-indigo-600 font-bold text-white hover:bg-indigo-700'
                    : isHighlighted(day)
                      ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-300 dark:hover:bg-indigo-900/60'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {day}
                {getEventsForDay(day).length > 0 && (
                  <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true" />
                )}
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;
