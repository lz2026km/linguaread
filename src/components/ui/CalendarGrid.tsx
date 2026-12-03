import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';


interface CalendarEvent { date: string; title: string; color?: string; }
interface CalendarGridProps { events?: CalendarEvent[]; onDateClick?: (date: string) => void; highlightedDates?: string[]; }

const DAYS = ['日', '一', '二', '三', '四', '五', '六'];
const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

function getDaysInMonth(year: number, month: number) { return new Date(year, month + 1, 0).getDate(); }
function getFirstDayOfMonth(year: number, month: number) { return new Date(year, month, 1).getDay(); }

const CalendarGrid: React.FC<CalendarGridProps> = ({ events = [], onDateClick, highlightedDates = [] }) => {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const prevMonth = () => { if (currentMonth === 0) { setCurrentYear(currentYear - 1); setCurrentMonth(11); } else setCurrentMonth(currentMonth - 1); };
  const nextMonth = () => { if (currentMonth === 11) { setCurrentYear(currentYear + 1); setCurrentMonth(0); } else setCurrentMonth(currentMonth + 1); };

  const isToday = (day: number) => day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  const isHighlighted = (day: number) => highlightedDates.includes(`${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
  const getEventsForDay = (day: number) => events.filter((e) => e.date === `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" onClick={prevMonth} aria-label="上个月" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><ChevronLeft className="w-5 h-5" aria-hidden="true" /></Button>
        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{currentYear}年 {MONTHS[currentMonth]}</h3>
        <Button variant="ghost" onClick={nextMonth} aria-label="下个月" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><ChevronRight className="w-5 h-5" aria-hidden="true" /></Button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (<div key={d} className="text-center text-xs font-medium text-text-muted py-2">{d}</div>))}
        {cells.map((day, i) => (
          <div key={i} className="aspect-square">
            {day !== null && (
              <Button variant="ghost" onClick={() => onDateClick?.(`${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`)} className={`w-full h-full rounded-lg flex flex-col items-center justify-center text-sm transition-colors ${isToday(day) ? 'bg-indigo-600 text-white dark:text-white font-bold' : isHighlighted(day) ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-text-muted'}`}>
                {day}
                {getEventsForDay(day).length > 0 && <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-0.5" />}
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;