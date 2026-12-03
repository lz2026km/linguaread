import React, { useState, useMemo, useEffect } from 'react';
import { Play, Clock, Users, CalendarDays } from 'lucide-react';
import Header from '../components/Header';
import {

  createBooking,
  cancelBooking,
  getBookings,
  type Booking,
  type TimeSlot,
} from '../services/live/bookingService';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';

interface LiveNow {
  id: string;
  title: string;
  teacher: string;
  avatar: string;
  level: string;
  viewers: number;
  duration: number;
}

interface Lesson {
  id: string;
  dayOffset: number;
  time: string;
  title: string;
  teacher: string;
  avatar: string;
  level: string;
  duration: number;
  seatsLeft: number;
  type: '免费' | '会员';
}

const FILTERS = ['全部', '免费', '会员'] as const;
type LessonFilter = (typeof FILTERS)[number];

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

const LIVE_NOW: LiveNow[] = [
  {
    id: 'live1',
    title: '日常口语高频表达',
    teacher: 'Emma Wilson',
    avatar: '👩‍🏫',
    level: '初级',
    viewers: 328,
    duration: 60,
  },
  {
    id: 'live2',
    title: '雅思口语 Part 3 高分策略',
    teacher: 'James Smith',
    avatar: '👨‍🏫',
    level: '高级',
    viewers: 156,
    duration: 45,
  },
];

const LESSONS: Lesson[] = [
  { id: 'l1', dayOffset: 0, time: '14:00', title: '零基础自然拼读入门', teacher: 'Olivia Brown', avatar: '👩', level: '初级', duration: 45, seatsLeft: 12, type: '免费' },
  { id: 'l2', dayOffset: 0, time: '16:30', title: '商务英语邮件写作', teacher: 'Sophie Taylor', avatar: '👩‍💼', level: '中级', duration: 60, seatsLeft: 8, type: '会员' },
  { id: 'l3', dayOffset: 0, time: '19:00', title: '雅思口语 Part 2 万能素材', teacher: 'James Smith', avatar: '👨‍🏫', level: '高级', duration: 60, seatsLeft: 5, type: '会员' },
  { id: 'l4', dayOffset: 0, time: '20:30', title: '美剧地道口语精讲', teacher: 'Emma Wilson', avatar: '👩‍🏫', level: '中级', duration: 50, seatsLeft: 20, type: '免费' },
  { id: 'l5', dayOffset: 1, time: '09:30', title: '少儿英语启蒙儿歌', teacher: 'Lily Garcia', avatar: '👩‍🎨', level: '初级', duration: 30, seatsLeft: 15, type: '免费' },
  { id: 'l6', dayOffset: 1, time: '15:00', title: '托福阅读长难句突破', teacher: 'Daniel Lee', avatar: '🧑‍🏫', level: '高级', duration: 60, seatsLeft: 6, type: '会员' },
  { id: 'l7', dayOffset: 1, time: '19:30', title: '面试英语实战演练', teacher: 'Michael Chen', avatar: '🧑', level: '中级', duration: 45, seatsLeft: 10, type: '会员' },
  { id: 'l8', dayOffset: 2, time: '10:00', title: '英语发音纠正训练营', teacher: 'Ryan Walker', avatar: '🧑‍🎤', level: '初级', duration: 40, seatsLeft: 18, type: '免费' },
  { id: 'l9', dayOffset: 2, time: '18:00', title: '雅思写作 Task 1 图表描述', teacher: 'Grace Kim', avatar: '👩‍🔬', level: '高级', duration: 60, seatsLeft: 4, type: '会员' },
  { id: 'l10', dayOffset: 3, time: '11:00', title: '旅行英语实用会话', teacher: 'Olivia Brown', avatar: '👩', level: '初级', duration: 45, seatsLeft: 25, type: '免费' },
  { id: 'l11', dayOffset: 3, time: '20:00', title: '商务谈判英语进阶', teacher: 'Sophie Taylor', avatar: '👩‍💼', level: '高级', duration: 60, seatsLeft: 0, type: '会员' },
  { id: 'l12', dayOffset: 4, time: '09:00', title: '小学英语语法趣味课', teacher: 'Lily Garcia', avatar: '👩‍🎨', level: '初级', duration: 35, seatsLeft: 22, type: '免费' },
  { id: 'l13', dayOffset: 4, time: '16:00', title: '托福听力笔记法', teacher: 'Daniel Lee', avatar: '🧑‍🏫', level: '中级', duration: 50, seatsLeft: 9, type: '会员' },
  { id: 'l14', dayOffset: 5, time: '14:30', title: '英语角自由会话', teacher: 'Emma Wilson', avatar: '👩‍🏫', level: '中级', duration: 60, seatsLeft: 30, type: '免费' },
  { id: 'l15', dayOffset: 5, time: '19:00', title: '雅思全科备考答疑', teacher: 'James Smith', avatar: '👨‍🏫', level: '中级', duration: 45, seatsLeft: 11, type: '会员' },
  { id: 'l16', dayOffset: 6, time: '10:30', title: '经典英文歌曲学唱', teacher: 'Ryan Walker', avatar: '🧑‍🎤', level: '初级', duration: 40, seatsLeft: 16, type: '免费' },
  { id: 'l17', dayOffset: 6, time: '17:00', title: '商务演示英语技巧', teacher: 'Michael Chen', avatar: '🧑', level: '高级', duration: 50, seatsLeft: 6, type: '会员' },
];

const levelBadge = (level: string) => {
  if (level === '初级') return 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400';
  if (level === '中级') return 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400';
  return 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400';
};

const LiveLessonPage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState(0);
  const [filter, setFilter] = useState<LessonFilter>('全部');
  const [reserved, setReserved] = useState<string[]>([]);
  const [joined, setJoined] = useState<string[]>([]);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);

  const lessonBookingKey = (lessonId: string) => `live-lesson:${lessonId}`;

  const refreshBookings = () => {
    const all = getBookings().filter(b => b.notes?.startsWith('live-lesson:'));
    setMyBookings(all);
    setReserved(all.filter(b => b.status !== 'cancelled').map(b => (b.notes || '').slice('live-lesson:'.length)));
  };

  useEffect(() => {
    refreshBookings();
  }, []);

  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const label = i === 0 ? '今天' : i === 1 ? '明天' : WEEKDAYS[date.getDay()];
      return { offset: i, label, date: `${date.getMonth() + 1}/${date.getDate()}` };
    });
  }, []);

  const dayLessons = useMemo(() => {
    return LESSONS.filter(
      lesson => lesson.dayOffset === selectedDay && (filter === '全部' || lesson.type === filter)
    );
  }, [selectedDay, filter]);

  const toggleReserve = (lesson: Lesson) => {
    const existing = myBookings.find(
      b => b.notes === lessonBookingKey(lesson.id) && b.status !== 'cancelled'
    );
    if (existing) {
      cancelBooking(existing.id);
      setReserved(prev => prev.filter(item => item !== lesson.id));
      setMyBookings(prev => prev.filter(b => b.id !== existing.id));
      return;
    }
    const date = new Date();
    date.setDate(date.getDate() + lesson.dayOffset);
    const slot: TimeSlot = {
      id: `live-slot-${lesson.id}`,
      tutorId: 'live-lesson',
      date: date.toISOString().split('T')[0],
      startTime: lesson.time,
      endTime: lesson.time,
      isAvailable: true,
      isBooked: false,
      price: lesson.type === '免费' ? 0 : 30,
      currency: 'CNY',
    };
    createBooking('live-lesson', 'me', slot, lessonBookingKey(lesson.id));
    setReserved(prev => [...prev, lesson.id]);
    refreshBookings();
  };

  const toggleJoin = (id: string) => {
    setJoined(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="直播课" />
      <PageContainer width="default">

      <div className="pt-20 pb-24 px-3 sm:px-4 xl:px-8 max-w-3xl mx-auto">
        {/* 日期选择 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {days.map(day => (
            <Button variant="ghost"
              key={day.offset}
              onClick={() => setSelectedDay(day.offset)}
              className={`flex-shrink-0 flex flex-col items-center px-4 py-2 rounded-card border transition-colors ${
                selectedDay === day.offset
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-text-muted hover:border-indigo-300 dark:hover:border-indigo-500/50'
              }`}
            >
              <span className="text-xs font-semibold">{day.label}</span>
              <span className={`text-2xs mt-0.5 ${selectedDay === day.offset ? 'text-indigo-100' : 'text-text-muted'}`}>
                {day.date}
              </span>
            </Button>
          ))}
        </div>

        {/* 正在直播 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inline-flex w-full h-full rounded-full bg-red-500 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-red-500" />
            </span>
            <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100">正在直播</h2>
            <span className="text-xs text-text-muted">{LIVE_NOW.length} 场</span>
          </div>
          <div className="space-y-3">
            {LIVE_NOW.map(live => (
              <div
                key={live.id}
                className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-red-100 dark:border-red-500/30 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-control bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-2xl flex-shrink-0">
                    {live.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500 text-white text-2xs font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        LIVE
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-2xs font-medium ${levelBadge(live.level)}`}>
                        {live.level}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{live.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
                      <span>{live.teacher}</span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {live.viewers} 人观看
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {live.duration} 分钟
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost"
                    onClick={() => toggleJoin(live.id)}
                    className={`flex-shrink-0 flex items-center gap-1 px-3 py-2 rounded-control text-xs font-medium transition-colors ${
                      joined.includes(live.id)
                        ? 'bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400'
                        : 'bg-red-500 text-white dark:text-white hover:bg-red-600'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    {joined.includes(live.id) ? '已进入' : '进入课堂'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 筛选标签 */}
        <div className="flex gap-2 mb-4">
          {FILTERS.map(item => (
            <Button variant="ghost"
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === item
                  ? 'bg-indigo-600 text-white dark:text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-text-muted border border-gray-200 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-700'
              }`}
            >
              {item}
            </Button>
          ))}
        </div>

        {/* 课程列表 */}
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays className="w-4 h-4 text-indigo-500" />
          <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100">
            {days[selectedDay].label}的课程
          </h2>
          <span className="ml-auto text-xs text-text-muted">{dayLessons.length} 节</span>
        </div>

        <div className="space-y-3">
          {dayLessons.map(lesson => (
            <div
              key={lesson.id}
              className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="w-14 flex-shrink-0 text-center pt-0.5">
                  <p className="text-base font-bold text-indigo-600 dark:text-indigo-400">{lesson.time}</p>
                  <p className="text-2xs text-text-muted">{lesson.duration} 分钟</p>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1 truncate">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-text-muted mb-2">
                    {lesson.avatar} {lesson.teacher}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`px-1.5 py-0.5 rounded text-2xs font-medium ${levelBadge(lesson.level)}`}>
                      {lesson.level}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-2xs font-medium ${
                        lesson.type === '免费'
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400'
                          : 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400'
                      }`}
                    >
                      {lesson.type}
                    </span>
                    <span className={`text-text-muted ${lesson.seatsLeft <= 5 ? 'text-red-500 dark:text-red-400' : ''}`}>
                      {lesson.seatsLeft > 0 ? `剩余 ${lesson.seatsLeft} 名额` : '名额已满'}
                    </span>
                  </div>
                </div>
                <Button variant="ghost"
                  onClick={() => toggleReserve(lesson)}
                  disabled={lesson.seatsLeft === 0}
                  className={`flex-shrink-0 px-4 py-2 rounded-control text-xs font-medium transition-colors ${
                    lesson.seatsLeft === 0
                      ? 'bg-gray-100 text-text-muted dark:bg-gray-700 dark:text-text-muted cursor-not-allowed'
                      : reserved.includes(lesson.id)
                        ? 'bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
                >
                  {lesson.seatsLeft === 0 ? '已满' : reserved.includes(lesson.id) ? '已预约' : '预约'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {dayLessons.length === 0 && (
          <div className="text-center py-10 text-text-muted">
            <p className="text-3xl mb-2">🗓️</p>
            <p className="text-sm">当天暂无符合筛选条件的课程</p>
          </div>
        )}

        {/* 我的直播课预约（bookingService） */}
        {myBookings.length > 0 && (
          <section className="mt-8 bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
            <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-3 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-indigo-500" />我的预约
            </h2>
            <div className="space-y-2">
              {myBookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-200">
                    {booking.date} {booking.startTime} · {LESSONS.find(l => lessonBookingKey(l.id) === booking.notes)?.title ?? '直播课'}
                  </span>
                  <Button variant="ghost"
                    onClick={() => {
                      cancelBooking(booking.id);
                      refreshBookings();
                    }}
                    className="text-xs text-red-500 hover:underline"
                  >
                    取消
                  </Button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

    
      </PageContainer>
    </div>
  );
};

export default LiveLessonPage;
