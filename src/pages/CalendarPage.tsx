import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import MonthView from '../components/calendar/MonthView';
import Header from '../components/Header';
import { getCheckInRecords, getQuizHistory, getReadingHistory, safeGet, safeSet } from '../utils/storage';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import { CalendarDays, List } from 'lucide-react';
import { useToast } from '../components/ui/useToast';


const STORAGE_KEY = 'linguaread_calendar_events';

interface CalendarEvent {
  id: string;
  date: string;
  title: string;
  type: 'lesson' | 'goal' | 'streak' | 'milestone';
  completed?: boolean;
  time?: string;
  description?: string;
}

/** 将真实学习记录（打卡 / 测验 / 阅读）映射为日历事件。 */
function generateRealEvents(): CalendarEvent[] {
  const events: CalendarEvent[] = [];

  getCheckInRecords().forEach(record => {
    events.push({
      id: `checkin-${record.date}`,
      date: record.date,
      title: '每日打卡',
      type: 'streak',
      completed: true,
      description: `打卡时间 ${new Date(record.checkedInAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`,
    });
  });

  getQuizHistory().forEach(quiz => {
    const date = quiz.date.slice(0, 10);
    if (!date) return;
    events.push({
      id: `quiz-${quiz.id}`,
      date,
      title: `测验 ${quiz.correctAnswers}/${quiz.totalQuestions}`,
      type: 'milestone',
      completed: true,
      description: `正确率 ${Math.round((quiz.correctAnswers / Math.max(1, quiz.totalQuestions)) * 100)}%`,
    });
  });

  getReadingHistory().forEach(reading => {
    const date = reading.readAt.slice(0, 10);
    if (!date) return;
    events.push({
      id: `reading-${reading.articleId}-${date}`,
      date,
      title: `阅读 · ${reading.title || reading.titleZh}`,
      type: 'lesson',
      completed: true,
      description: `${reading.level || ''} 级别文章`,
    });
  });

  return events.sort((a, b) => a.date.localeCompare(b.date));
}

function loadEvents(): CalendarEvent[] {
  const custom = safeGet<CalendarEvent[]>(STORAGE_KEY, []);
  return [...generateRealEvents(), ...custom];
}

export default function CalendarPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [events, setEvents] = useState<CalendarEvent[]>(loadEvents);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'month' | 'list'>('month');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventType, setNewEventType] = useState<CalendarEvent['type']>('goal');

  const refreshEvents = () => setEvents(loadEvents());

  const addEvent = () => {
    const title = newEventTitle.trim();
    const date = selectedDate || new Date().toISOString().split('T')[0];
    if (!title) {
      toast({ description: '请输入日程标题', variant: 'warning' });
      return;
    }
    if (title.length > 80) {
      toast({ description: '日程标题不能超过 80 个字符', variant: 'warning' });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date).getTime())) {
      toast({ description: '日期格式无效', variant: 'warning' });
      return;
    }
    const duplicate = events.some(e => e.date === date && e.title === title && e.type === newEventType);
    if (duplicate) {
      toast({ description: '该日期下已存在同名日程', variant: 'warning' });
      return;
    }
    const event: CalendarEvent = {
      id: `custom-${Date.now()}`,
      date,
      title,
      type: newEventType,
      completed: false,
    };
    const custom = safeGet<CalendarEvent[]>(STORAGE_KEY, []);
    safeSet(STORAGE_KEY, [...custom, event]);
    setNewEventTitle('');
    refreshEvents();
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const selectedDateEvents = useMemo(() => {
    if (!selectedDate) return [];
    return events.filter(e => e.date === selectedDate);
  }, [events, selectedDate]);

  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = `${year}-${String(month + 1).padStart(2, '0')}`;

    const totalLessons = events.filter(e => e.type === 'lesson' && e.date.startsWith(thisMonth)).length;
    const completedLessons = events.filter(e => e.type === 'lesson' && e.date.startsWith(thisMonth) && e.completed).length;
    const streakDays = events.filter(e => e.type === 'streak' && e.completed && e.date <= today).length;
    const milestones = events.filter(e => e.type === 'milestone').length;

    return { totalLessons, completedLessons, streakDays, milestones };
  }, [events, year, month]);

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date().toISOString().split('T')[0]);
  };

  const eventTypeIcons: Record<string, string> = {
    lesson: '📚',
    goal: '🎯',
    streak: '🔥',
    milestone: '🏆',
  };

  const eventTypeColors: Record<string, string> = {
    lesson: 'border-indigo-500/30 bg-indigo-500/10',
    goal: 'border-emerald-500/30 bg-emerald-500/10',
    streak: 'border-amber-500/30 bg-amber-500/10',
    milestone: 'border-violet-500/30 bg-violet-500/10',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title="学习日历" />
      <PageContainer width="wide">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 pb-4">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold xl:text-3xl bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-500 bg-clip-text text-transparent">
                {t('calendar.title', 'Study Calendar')}
              </h1>
              <p className="text-sm text-text-muted mt-0.5">
                {t('calendar.subtitle', 'Track your learning journey')}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="primary"
                onClick={() => setViewMode('month')}
                className={`px-3 py-1.5 rounded-lg text-sm ${viewMode === 'month' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted'}`}
              >
                <CalendarDays className="w-4 h-4" />
              </Button>
              <Button variant="primary"
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-lg text-sm ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted'}`}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-control text-center border border-gray-200 dark:border-gray-700 shadow-e1">
              <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stats.totalLessons}</p>
              <p className="text-xs text-text-muted">{t('calendar.lessons', 'Lessons')}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-control text-center border border-gray-200 dark:border-gray-700 shadow-e1">
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.completedLessons}</p>
              <p className="text-xs text-text-muted">{t('calendar.completed', 'Completed')}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-control text-center border border-gray-200 dark:border-gray-700 shadow-e1">
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.streakDays}🔥</p>
              <p className="text-xs text-text-muted">{t('calendar.streak', 'Streak')}</p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-control text-center border border-gray-200 dark:border-gray-700 shadow-e1">
              <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">{stats.milestones}🏆</p>
              <p className="text-xs text-text-muted">{t('calendar.milestones', 'Milestones')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Calendar */}
          <div className="flex-1">
            {/* Navigation */}
            <div className="flex items-center justify-between mb-4">
              <Button variant="outline"
                onClick={goToPrevMonth}
                className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                ←
              </Button>
              <Button variant="ghost"
                onClick={goToToday}
                className="px-4 py-2 bg-indigo-50 text-indigo-600 dark:bg-indigo-600/20 dark:text-indigo-400 rounded-lg text-sm hover:bg-indigo-100 dark:hover:bg-indigo-600/30 transition-colors"
              >
                {t('calendar.today', 'Today')}
              </Button>
              <Button variant="outline"
                onClick={goToNextMonth}
                className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                →
              </Button>
            </div>

            {viewMode === 'month' ? (
              <MonthView
                year={year}
                month={month}
                events={events}
                onDateClick={setSelectedDate}
              />
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 p-4 max-h-[520px] overflow-y-auto">
                <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                  {year} 年 {month + 1} 月记录
                </h2>
                {events
                  .filter(e => e.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`))
                  .map(event => (
                    <Button variant="ghost"
                      key={event.id}
                      onClick={() => setSelectedDate(event.date)}
                      className="w-full flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left"
                    >
                      <span>{eventTypeIcons[event.type]}</span>
                      <span className="flex-1 text-sm text-gray-700 dark:text-gray-200">{event.title}</span>
                      <span className="text-xs text-text-muted">{event.date}</span>
                      {event.completed && <span className="text-emerald-500">✓</span>}
                    </Button>
                  ))}
                {events.filter(e => e.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length === 0 && (
                  <p className="text-sm text-text-muted text-center py-8">本月暂无学习记录</p>
                )}
              </div>
            )}
          </div>

          {/* Sidebar - Selected Date Details */}
          <div className="w-full lg:w-80">
            <AnimatePresence mode="wait">
              {selectedDate ? (
                <motion.div
                  key={selectedDate}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 p-4"
                >
                  <h3 className="font-bold text-gray-800 dark:text-white mb-1">
                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </h3>
                  <p className="text-xs text-text-muted mb-4">
                    {selectedDateEvents.length} {t('calendar.events', 'events')}
                  </p>

                  {selectedDateEvents.length === 0 ? (
                    <p className="text-sm text-text-muted text-center py-4">
                      {t('calendar.noEvents', 'No events on this day')}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedDateEvents.map(event => (
                        <div
                          key={event.id}
                          className={`p-3 rounded-control border ${eventTypeColors[event.type]}`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{eventTypeIcons[event.type]}</span>
                            <span className="font-medium text-gray-800 dark:text-white text-sm">{event.title}</span>
                            {event.completed && <span className="text-emerald-600 dark:text-emerald-400">✓</span>}
                          </div>
                          {event.time && (
                            <p className="text-xs text-text-muted mt-1 ml-6">{event.time}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 p-6 text-center"
                >
                  <p className="text-4xl mb-3">📅</p>
                  <p className="text-text-muted text-sm">
                    {t('calendar.selectDate', 'Select a date to see details')}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 添加自定义日程 */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 p-4">
              <h3 className="font-bold text-gray-800 dark:text-white mb-3">添加日程</h3>
              <input
                value={newEventTitle}
                onChange={e => setNewEventTitle(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addEvent(); }}
                placeholder={selectedDate ? `${selectedDate} 的计划…` : '计划标题（默认今天）'}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm mb-2"
              />
              <div className="flex gap-2">
                <select
                  value={newEventType}
                  onChange={e => setNewEventType(e.target.value as CalendarEvent['type'])}
                  className="px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm"
                >
                  <option value="goal">目标</option>
                  <option value="lesson">课程</option>
                  <option value="milestone">里程碑</option>
                  <option value="streak">打卡</option>
                </select>
                <Button variant="primary"
                  onClick={addEvent}
                  disabled={!newEventTitle.trim()}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm disabled:opacity-50"
                >
                  添加
                </Button>
              </div>
            </div>

            {/* Upcoming */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-e1 p-4">
              <h3 className="font-bold text-gray-800 dark:text-white mb-3">{t('calendar.upcoming', 'Upcoming')}</h3>
              <div className="space-y-2">
                {events
                  .filter(e => e.date >= new Date().toISOString().split('T')[0] && !e.completed)
                  .slice(0, 5)
                  .map(event => (
                    <div key={event.id} className="flex items-center gap-3 text-sm">
                      <span>{eventTypeIcons[event.type]}</span>
                      <span className="text-gray-600 dark:text-text-muted flex-1">{event.title}</span>
                      <span className="text-xs text-text-muted">
                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    
      </PageContainer>
    </div>
  );
}
