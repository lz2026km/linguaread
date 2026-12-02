import { useTranslation } from 'react-i18next';
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Star, Clock, Users, X, GraduationCap, MessageCircle, Radio, Headphones } from 'lucide-react';
import Header from '../components/Header';
import PageHeader from '../components/ui/PageHeader';
import PageContainer from '../components/ui/PageContainer';
import {
  getBookingsByStudent,
  createBooking,
  cancelBooking,
  getAvailableSlots,
} from '../services/live/bookingService';
import Button from '../components/ui/Button';

const CURRENT_STUDENT_ID = 'current-user';

interface TutorReview {
  user: string;
  avatar: string;
  rating: number;
  content: string;
  date: string;
}

interface Tutor {
  id: string;
  name: string;
  avatar: string;
  country: string;
  flag: string;
  rating: number;
  lessons: number;
  students: number;
  price: number;
  specialties: string[];
  bio: string;
  education: string;
  online: boolean;
  reviews: TutorReview[];
}

const FILTERS = ['全部', '口语', '雅思', '托福', '商务', '少儿'];

const TUTORS: Tutor[] = [
  {
    id: 't1',
    name: 'Emma Wilson',
    avatar: '👩‍🏫',
    country: '美国',
    flag: '🇺🇸',
    rating: 4.9,
    lessons: 1280,
    students: 356,
    price: 180,
    specialties: ['口语', '雅思'],
    bio: '拥有 8 年英语教学经验，课堂氛围轻松有趣，擅长帮助学员克服开口恐惧，快速提升口语流利度与表达自信。',
    education: '剑桥大学 英语教育学硕士',
    online: true,
    reviews: [
      { user: '小明', avatar: '🧑', rating: 5, content: 'Emma 老师非常有耐心，课堂互动很多，一个月口语提升明显！', date: '2026-08-28' },
      { user: 'Lily', avatar: '👧', rating: 5, content: '课程节奏很好，老师会及时纠正发音，强烈推荐。', date: '2026-08-15' },
      { user: '张伟', avatar: '👨', rating: 4, content: '讲解很细致，就是约课有点难，老师太受欢迎了。', date: '2026-07-30' },
    ],
  },
  {
    id: 't2',
    name: 'James Smith',
    avatar: '👨‍🏫',
    country: '英国',
    flag: '🇬🇧',
    rating: 4.8,
    lessons: 960,
    students: 284,
    price: 200,
    specialties: ['雅思', '商务'],
    bio: '前雅思考官，熟悉评分标准，擅长帮助学员在短期内突破口语与写作瓶颈，累计辅导学员超过 280 人。',
    education: '伦敦大学学院 应用语言学博士',
    online: true,
    reviews: [
      { user: 'Cindy', avatar: '👩', rating: 5, content: '老师给的雅思口语模板非常实用，考试直接用上了。', date: '2026-09-02' },
      { user: '王强', avatar: '🧔', rating: 4, content: '对评分标准讲解得很透彻，干货满满。', date: '2026-08-20' },
    ],
  },
  {
    id: 't3',
    name: 'Olivia Brown',
    avatar: '👩',
    country: '澳大利亚',
    flag: '🇦🇺',
    rating: 4.9,
    lessons: 1520,
    students: 412,
    price: 160,
    specialties: ['口语', '少儿'],
    bio: '亲和力十足，擅长用游戏和故事引导孩子开口说英语，同时也能帮助成人学员提升日常会话能力。',
    education: '墨尔本大学 对外英语教学硕士',
    online: true,
    reviews: [
      { user: '乐乐妈妈', avatar: '👩‍🦰', rating: 5, content: '孩子特别喜欢 Olivia 老师的课，每次都主动要求上课。', date: '2026-08-25' },
      { user: 'Tom', avatar: '🧑‍💻', rating: 5, content: '日常口语练习很实用，交流自然不尴尬。', date: '2026-08-10' },
      { user: '安然', avatar: '👩', rating: 4, content: '课程生动，对孩子很有耐心。', date: '2026-07-22' },
    ],
  },
  {
    id: 't4',
    name: 'Daniel Lee',
    avatar: '🧑‍🏫',
    country: '加拿大',
    flag: '🇨🇦',
    rating: 4.7,
    lessons: 830,
    students: 196,
    price: 150,
    specialties: ['托福', '口语'],
    bio: '工科背景出身，逻辑清晰，擅长将复杂语法与长难句拆解成简单结构，帮助学员高效提分。',
    education: '多伦多大学 教育学学士',
    online: false,
    reviews: [
      { user: 'Kevin', avatar: '🧑', rating: 5, content: '托福阅读从 20 提到 28，老师的方法非常好用。', date: '2026-08-18' },
      { user: '晓雯', avatar: '👩', rating: 4, content: '讲解耐心，作业批改很认真。', date: '2026-08-01' },
    ],
  },
  {
    id: 't5',
    name: 'Sophie Taylor',
    avatar: '👩‍💼',
    country: '英国',
    flag: '🇬🇧',
    rating: 5.0,
    lessons: 2100,
    students: 530,
    price: 260,
    specialties: ['商务', '雅思'],
    bio: '曾任跨国公司培训总监，擅长商务谈判、邮件写作与职场汇报，帮助职场人士用英语自信表达。',
    education: '曼彻斯特大学 MBA',
    online: true,
    reviews: [
      { user: '李先生', avatar: '👨‍💼', rating: 5, content: '商务邮件课程非常实用，工作中马上就能用上。', date: '2026-09-05' },
      { user: 'Grace', avatar: '👩‍💻', rating: 5, content: '老师经验丰富，模拟谈判场景练习收获很大。', date: '2026-08-27' },
      { user: '陈晨', avatar: '🧑', rating: 5, content: '五星好评，专业度满分。', date: '2026-08-12' },
    ],
  },
  {
    id: 't6',
    name: 'Michael Chen',
    avatar: '🧑',
    country: '美国',
    flag: '🇺🇸',
    rating: 4.8,
    lessons: 740,
    students: 178,
    price: 190,
    specialties: ['托福', '商务'],
    bio: '硅谷工作多年，擅长科技与商务英语，能用真实案例帮助学员掌握面试与职场沟通技巧。',
    education: '斯坦福大学 计算机科学硕士',
    online: false,
    reviews: [
      { user: 'Jason', avatar: '👨‍💻', rating: 5, content: '面试英语辅导非常到位，帮我拿到了外企 offer。', date: '2026-08-30' },
      { user: '刘洋', avatar: '🧑', rating: 4, content: '案例丰富，课堂节奏适中。', date: '2026-08-08' },
    ],
  },
  {
    id: 't7',
    name: 'Lily Garcia',
    avatar: '👩‍🎨',
    country: '美国',
    flag: '🇺🇸',
    rating: 4.9,
    lessons: 1180,
    students: 305,
    price: 170,
    specialties: ['少儿', '口语'],
    bio: '儿童英语启蒙专家，擅长自然拼读与绘本阅读，课堂活泼有趣，让孩子在快乐中建立英语语感。',
    education: '哥伦比亚大学 教育学硕士',
    online: true,
    reviews: [
      { user: '果果爸爸', avatar: '👨', rating: 5, content: '孩子从抗拒英语到每天期待上课，变化很大。', date: '2026-09-01' },
      { user: 'Amy', avatar: '👧', rating: 5, content: '自然拼读教得很好，孩子现在能自己读绘本了。', date: '2026-08-19' },
    ],
  },
  {
    id: 't8',
    name: 'Ryan Walker',
    avatar: '🧑‍🎤',
    country: '澳大利亚',
    flag: '🇦🇺',
    rating: 4.6,
    lessons: 560,
    students: 142,
    price: 140,
    specialties: ['口语', '少儿'],
    bio: '幽默风趣的课堂风格，擅长发音纠正与地道表达，喜欢用歌曲和影视片段让学习变得轻松。',
    education: '悉尼大学 语言学学士',
    online: true,
    reviews: [
      { user: '小鱼', avatar: '🐟', rating: 5, content: '发音课太有意思了，跟着唱歌就能练语调。', date: '2026-08-22' },
      { user: '大鹏', avatar: '🧑', rating: 4, content: '课堂气氛很好，就是内容偏轻松。', date: '2026-08-03' },
    ],
  },
  {
    id: 't9',
    name: 'Grace Kim',
    avatar: '👩‍🔬',
    country: '加拿大',
    flag: '🇨🇦',
    rating: 4.8,
    lessons: 990,
    students: 236,
    price: 210,
    specialties: ['雅思', '托福'],
    bio: '语言考试提分专家，独创"结构化解题法"，帮助学员在阅读与写作中快速定位答案、理清逻辑。',
    education: '不列颠哥伦比亚大学 应用语言学硕士',
    online: false,
    reviews: [
      { user: '小周', avatar: '🧑', rating: 5, content: '雅思写作从 5.5 提到 7 分，方法真的有效。', date: '2026-08-29' },
      { user: 'Nina', avatar: '👩', rating: 5, content: '讲义整理得非常系统，复习效率高。', date: '2026-08-14' },
      { user: '老赵', avatar: '🧔', rating: 4, content: '老师要求严格，但确实能提分。', date: '2026-07-28' },
    ],
  },
];

const LiveTutorPage: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('全部');
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);
  const [bookedTutors, setBookedTutors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      const existing = getBookingsByStudent(CURRENT_STUDENT_ID);
      const map: Record<string, string> = {};
      existing.forEach(booking => {
        if (booking.status === 'confirmed') {
          map[booking.tutorId] = booking.id;
        }
      });
      setBookedTutors(map);
    } catch (error) {
      console.error('[LiveTutor] Could not load bookings:', error);
      setBookedTutors({});
      setToast('预约记录读取失败，请稍后刷新重试');
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredTutors = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return TUTORS.filter(tutor => {
      const matchFilter = filter === '全部' || tutor.specialties.includes(filter);
      const matchSearch =
        keyword === '' ||
        tutor.name.toLowerCase().includes(keyword) ||
        tutor.country.includes(keyword) ||
        tutor.specialties.some(tag => tag.includes(keyword));
      return matchFilter && matchSearch;
    });
  }, [search, filter]);

  const handleBook = (tutor: Tutor) => {
    const existingBookingId = bookedTutors[tutor.id];

    if (existingBookingId) {
      try {
        cancelBooking(existingBookingId);
      } catch (error) {
        console.error('[LiveTutor] Could not cancel booking:', error);
        setToast('取消预约服务不可用，仅更新了本地显示，请稍后重试');
      }
      setBookedTutors(prev => {
        const next = { ...prev };
        delete next[tutor.id];
        return next;
      });
      setToast('已取消预约');
      return;
    }

    try {
      const slot = getAvailableSlots(tutor.id)[0];
      if (slot) {
        const booking = createBooking(tutor.id, CURRENT_STUDENT_ID, slot);
        setBookedTutors(prev => ({ ...prev, [tutor.id]: booking.id }));
        setToast(`预约成功！${booking.date} ${booking.startTime}-${booking.endTime}`);
        return;
      }
    } catch (error) {
      console.error('[LiveTutor] Booking service unavailable:', error);
    }
    setBookedTutors(prev => ({ ...prev, [tutor.id]: 'local-only' }));
    setToast('预约服务暂不可用，仅记录了本地预约状态，请稍后重试');
  };

  const onlineBadge = (online: boolean) =>
    online
      ? 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400'
      : 'bg-gray-100 text-text-muted dark:bg-gray-700 dark:text-text-muted';

  const levelBadge = (tag?: string) =>
    tag
      ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400'
      : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-text-muted';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title={t('liveTutor.title', '直播导师')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('liveTutor.title', '直播导师')}
          subtitle={t('liveTutor.subtitle', '1 对 1 在线直播授课，随时随地开口说英语')}
          icon={<Radio className="w-5 h-5" />}
        />
        {/* 顶部横幅 */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-card p-5 mb-5 shadow-lg">
          <div className="flex items-center gap-2 mb-1">
            <Headphones className="w-6 h-6 text-white" />
            <h2 className="text-xl font-bold text-white">{t('liveTutor.banner', '找一位专属外教')}</h2>
          </div>
          <p className="text-sm text-indigo-100 mb-4">{t('liveTutor.bannerDesc', '与外教实时互动，快速提升口语流利度')}</p>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="搜索导师姓名、国家或专长..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-control bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-white/70"
            />
          </div>
        </div>

        {/* 筛选标签 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {FILTERS.map(item => (
            <Button variant="outline"
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                filter === item
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-text-muted border border-gray-200 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-700'
              }`}
            >
              {item}
            </Button>
          ))}
        </div>

        <p className="text-sm text-text-muted mb-4">共 {filteredTutors.length} 位导师</p>

        {/* 导师列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredTutors.map(tutor => (
            <div
              key={tutor.id}
              onClick={() => setSelectedTutor(tutor)}
              className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-500/50 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-gray-700 flex items-center justify-center text-2xl">
                    {tutor.avatar}
                  </div>
                  <span
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800 ${
                      tutor.online ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-500'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-100 truncate">
                      {tutor.name}
                    </h3>
                    <span className={`px-1.5 py-0.5 rounded-full text-2xs font-medium ${onlineBadge(tutor.online)}`}>
                      {tutor.online ? '在线' : '离线'}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted mt-0.5">
                    {tutor.flag} {tutor.country}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-base font-bold text-orange-500">¥{tutor.price}</p>
                  <p className="text-2xs text-text-muted">/小时</p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-3 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  {tutor.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {tutor.lessons} 课时
                </span>
              </div>

              <div className="flex flex-wrap gap-1 mt-3">
                {tutor.specialties.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full text-2xs bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button variant="ghost"
                onClick={e => {
                  e.stopPropagation();
                  handleBook(tutor);
                }}
                className={`mt-3 w-full py-2 rounded-control text-xs font-medium transition-colors ${
                  bookedTutors[tutor.id]
                    ? 'bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                {bookedTutors[tutor.id] ? '已预约' : '立即预约'}
              </Button>
            </div>
          ))}
        </div>

        {filteredTutors.length === 0 && (
          <div className="text-center py-12 text-text-muted">
            <p className="text-3xl mb-2">🔍</p>
            <p className="text-sm">没有找到符合条件的导师</p>
          </div>
        )}
      </PageContainer>

      {/* 导师详情弹窗 */}
      {selectedTutor && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setSelectedTutor(null)}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-card p-5"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-16 h-16 rounded-full bg-indigo-50 dark:bg-gray-700 flex items-center justify-center text-4xl flex-shrink-0">
                {selectedTutor.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 truncate">
                    {selectedTutor.name}
                  </h2>
                  <span className={`px-1.5 py-0.5 rounded-full text-2xs font-medium ${onlineBadge(selectedTutor.online)}`}>
                    {selectedTutor.online ? '在线' : '离线'}
                  </span>
                </div>
                <p className="text-xs text-text-muted mt-0.5">
                  {selectedTutor.flag} {selectedTutor.country}
                </p>
                <div className="flex items-center gap-2 mt-1.5 text-xs text-text-muted">
                  <span className="flex items-center gap-1 font-medium text-yellow-500">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    {selectedTutor.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedTutor.lessons} 课时
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {selectedTutor.students} 学员
                  </span>
                </div>
              </div>
              <Button variant="ghost"
                onClick={() => setSelectedTutor(null)}
                aria-label="关闭"
                className="p-1.5 rounded-full text-text-muted hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1.5">导师简介</h4>
              <p className="text-sm text-gray-600 dark:text-text-muted leading-relaxed">{selectedTutor.bio}</p>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1.5">教育背景</h4>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-text-muted">
                <GraduationCap className="w-4 h-4 text-indigo-500" />
                <span>{selectedTutor.education}</span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">擅长领域</h4>
              <div className="flex flex-wrap gap-1">
                {selectedTutor.specialties.map(tag => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      tag === '口语' || tag === '雅思' || tag === '托福' || tag === '商务' || tag === '少儿'
                        ? levelBadge(selectedTutor.specialties[0])
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-text-muted'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <h4 className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">
                <MessageCircle className="w-4 h-4 text-indigo-500" />
                学员评价
              </h4>
              <div className="space-y-2">
                {selectedTutor.reviews.map((review, index) => (
                  <div key={index} className="p-3 rounded-control bg-gray-50 dark:bg-gray-700/50">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{review.avatar}</span>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-200">{review.user}</span>
                      <span className="flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </span>
                      <span className="ml-auto text-2xs text-text-muted">{review.date}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-text-muted leading-relaxed">{review.content}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <p className="text-lg font-bold text-orange-500">¥{selectedTutor.price}</p>
                <p className="text-2xs text-text-muted">/小时</p>
              </div>
              <Button variant="ghost"
                onClick={() => handleBook(selectedTutor)}
                className={`flex-1 py-3 rounded-control text-sm font-semibold transition-colors ${
                  bookedTutors[selectedTutor.id]
                    ? 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                {bookedTutors[selectedTutor.id] ? '已预约' : '立即预约'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-full shadow-lg text-sm font-medium bg-gray-900/90 text-white dark:bg-white/90 dark:text-gray-900">
          {toast}
        </div>
      )}

    </div>
  );
};

export default LiveTutorPage;
