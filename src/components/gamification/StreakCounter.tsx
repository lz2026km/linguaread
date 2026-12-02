import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Shield, Flame } from 'lucide-react';

interface StreakCounterProps {
  streak: number;
  lastCheckIn: string;
  insuranceDays?: number;
}

export default function StreakCounter({ streak, lastCheckIn, insuranceDays = 0 }: StreakCounterProps) {
  const calendarDays = useMemo(() => {
    const days: { date: Date; checked: boolean; isToday: boolean }[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const checkInDate = new Date(lastCheckIn);
      checkInDate.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
      const checked = i < diffDays || (i === 0 && diffDays >= 0);
      days.push({
        date,
        checked: i <= Math.min(streak - 1, 6),
        isToday: i === 0,
      });
    }
    return days;
  }, [streak, lastCheckIn]);

  const encouragement = useMemo(() => {
    if (streak === 0) return 'Start your streak today!';
    if (streak < 3) return 'Keep it up!';
    if (streak < 7) return 'Great progress!';
    if (streak < 14) return 'Amazing streak!';
    return 'Incredible dedication!';
  }, [streak]);

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.span
            key={streak}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="text-3xl"
          >
      <Flame className="w-5 h-5 text-orange-500" aria-hidden="true" />
          </motion.span>
          <div>
            <motion.p
              key={streak}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold text-gray-900 dark:text-white"
            >
              {streak}
            </motion.p>
            <p className="text-xs text-text-muted">
              Day Streak
            </p>
          </div>
        </div>

        {insuranceDays > 0 && (
          <div className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 dark:bg-indigo-900/30">
            <Shield className="h-3.5 w-3.5 text-indigo-500" />
            <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              {insuranceDays} day{insuranceDays > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-1">
        {calendarDays.map((day, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className="text-2xs text-text-muted">
              {day.date.toLocaleDateString('en', { weekday: 'short' }).charAt(0)}
            </span>
            <motion.div
              initial={day.isToday ? { scale: 0 } : false}
              animate={{ scale: 1 }}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                day.checked
                  ? 'bg-amber-500 text-white'
                  : day.isToday
                  ? 'border-2 border-amber-500 text-amber-500'
                  : 'bg-gray-100 text-text-muted dark:bg-gray-700 dark:text-text-muted'
              }`}
            >
              {day.date.getDate()}
            </motion.div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-xs font-medium text-text-muted">
        {encouragement}
      </p>
    </div>
  );
}
