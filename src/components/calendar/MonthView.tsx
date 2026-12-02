import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface CalendarEvent {
  id: string;
  date: string;
  title: string;
  type: 'lesson' | 'goal' | 'streak' | 'milestone';
  completed?: boolean;
}

interface MonthViewProps {
  year: number;
  month: number;
  events: CalendarEvent[];
  onDateClick?: (date: string) => void;
}

const typeColors: Record<string, string> = {
  lesson: 'bg-indigo-500',
  goal: 'bg-emerald-500',
  streak: 'bg-amber-500',
  milestone: 'bg-violet-500',
};

export default function MonthView({ year, month, events, onDateClick }: MonthViewProps) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const days = useMemo(() => {
    const result: Array<{ date: string; day: number; isCurrentMonth: boolean; events: CalendarEvent[] }> = [];

    // Previous month's trailing days
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      const date = new Date(year, month - 1, day).toISOString().split('T')[0];
      result.push({ date, day, isCurrentMonth: false, events: events.filter(e => e.date === date) });
    }

    // Current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day).toISOString().split('T')[0];
      result.push({ date, day, isCurrentMonth: true, events: events.filter(e => e.date === date) });
    }

    // Next month's leading days
    const remaining = 42 - result.length;
    for (let day = 1; day <= remaining; day++) {
      const date = new Date(year, month + 1, day).toISOString().split('T')[0];
      result.push({ date, day, isCurrentMonth: false, events: events.filter(e => e.date === date) });
    }

    return result;
  }, [year, month, events, daysInMonth, firstDayOfMonth]);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-white">
          {new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h2>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          {Object.entries(typeColors).map(([type, color]) => (
            <span key={type} className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${color}`} />
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs text-gray-500 py-2 font-medium">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map(({ date, day, isCurrentMonth, events: dayEvents }) => {
          const isToday = date === todayStr;

          return (
            <motion.button
              key={date}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDateClick?.(date)}
              className={`relative aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-colors ${
                !isCurrentMonth
                  ? 'text-gray-400 dark:text-gray-600'
                  : isToday
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span>{day}</span>

              {/* Event Dots */}
              {dayEvents.length > 0 && (
                <div className="absolute bottom-1 flex gap-0.5">
                  {dayEvents.slice(0, 3).map((event, i) => (
                    <span
                      key={i}
                      className={`w-1 h-1 rounded-full ${typeColors[event.type]}`}
                    />
                  ))}
                </div>
              )}

              {/* Streak indicator */}
              {isCurrentMonth && dayEvents.some(e => e.type === 'streak') && (
                <span className="absolute top-0.5 right-0.5 text-[8px]">🔥</span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
