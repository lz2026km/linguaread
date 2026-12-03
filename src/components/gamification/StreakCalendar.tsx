import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { getCheckInDatesByMonth } from '../../utils/storage';
import Button from '../ui/Button';


interface StreakCalendarProps {
  currentStreak?: number;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function StreakCalendar({ currentStreak = 0 }: StreakCalendarProps) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const monthName = new Date(viewYear, viewMonth).toLocaleString('default', { month: 'long' });

  const checkInDates = useMemo(
    () => getCheckInDatesByMonth(viewYear, viewMonth + 1),
    [viewYear, viewMonth]
  );

  const checkInSet = useMemo(() => new Set(checkInDates), [checkInDates]);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const calendarDays = useMemo(() => {
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  }, [firstDay, daysInMonth]);

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const checkedInCount = checkInDates.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Streak Calendar
          </h3>
        </div>
        {currentStreak > 0 && (
          <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 rounded-full">
            <Flame className="w-3 h-3" />
            {currentStreak} days
          </span>
        )}
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-3">
        <Button variant="ghost"
          onClick={goToPrevMonth}
          aria-label="上个月"
          className="p-1.5 text-text-muted hover:text-gray-600 dark:hover:text-text-muted rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
          {monthName} {viewYear}
        </span>
        <Button variant="ghost"
          onClick={goToNextMonth}
          aria-label="下个月"
          className="p-1.5 text-text-muted hover:text-gray-600 dark:hover:text-text-muted rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
          <div key={i} className="text-center text-2xs font-medium text-text-muted py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} />;
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isCheckedIn = checkInSet.has(dateStr);
          const isToday =
            day === now.getDate() &&
            viewMonth === now.getMonth() &&
            viewYear === now.getFullYear();

          return (
            <motion.div
              key={day}
              initial={isCheckedIn ? { scale: 0 } : false}
              animate={{ scale: 1 }}
              transition={{ delay: day * 0.01 }}
              className={`relative flex items-center justify-center aspect-square rounded-lg text-xs ${
                isCheckedIn
                  ? 'bg-orange-500 text-white font-medium'
                  : isToday
                    ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium'
                    : 'text-gray-600 dark:text-text-muted'
              }`}
            >
              {day}
              {isCheckedIn && (
                <div className="absolute -bottom-0.5 w-1 h-1 bg-white rounded-full" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs text-text-muted">
        <span>
          {checkedInCount} check-ins this month
        </span>
        <span>
          {Math.round((checkedInCount / daysInMonth) * 100)}% attendance
        </span>
      </div>
    </motion.div>
  );
}
