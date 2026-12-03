import { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { BadgeCheck, Star, UserRound } from 'lucide-react';
import { getTutorById } from '../data/tutors/mockTutors';
import { getAvailableSlots, createBooking } from '../services/live/bookingService';
import type { TimeSlot } from '../services/live/bookingService';
import BackButton from '../components/ui/BackButton';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import DatePicker from '../components/ui/DatePicker';
import { useToast } from '../components/ui/useToast';

interface Props {
  tutorId?: string;
}

export default function TutorProfilePage({ tutorId }: Props) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { id: routeId } = useParams<{ id: string }>();
  const id = tutorId || routeId || 'tutor-1';
  const tutor = getTutorById(id);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'schedule'>('about');
  const confirmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
    };
  }, []);

  const slots = useMemo(() => {
    if (!tutor) return [];
    return getAvailableSlots(tutor.id);
  }, [tutor]);

  const availableDates = useMemo(() => {
    const dates = new Set(slots.map(s => s.date));
    return Array.from(dates).sort().slice(0, 10);
  }, [slots]);

  const slotsForDate = useMemo(() => {
    return slots.filter(s => s.date === selectedDate);
  }, [slots, selectedDate]);

  const handlePickDate = (date: Date | null) => {
    if (!date) return;
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    setSelectedDate(iso);
    setSelectedSlot(null);
    if (!availableDates.includes(iso)) {
      toast({ description: t('tutorProfile.noSlotsForDate', '该日期暂无可预约时段'), variant: 'info' });
    }
  };

  useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      setSelectedDate(availableDates[0]);
    }
  }, [availableDates, selectedDate]);

  const handleBook = () => {
    if (!selectedSlot || !tutor) return;
    try {
      // createBooking writes the reservation to local storage.
      createBooking(tutor.id, 'current-user', selectedSlot);
      setBookingConfirmed(true);
      toast({ description: t('tutorProfile.bookingSaved', '预约已保存，可在课程表中查看'), variant: 'success' });
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
      confirmTimerRef.current = setTimeout(() => setBookingConfirmed(false), 3000);
    } catch {
      toast({ description: t('tutorProfile.bookingFailed', '预约失败，请稍后重试'), variant: 'error' });
    }
  };

  if (!tutor) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
        <PageContainer width="default">
          <EmptyState
            icon={<UserRound className="w-12 h-12" />}
            title={t('tutors.notFound', 'Tutor not found')}
            description={t('tutors.notFoundDesc', 'The tutor you are looking for does not exist')}
          />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <PageContainer width="default">
        <PageHeader
          title={tutor.name}
          subtitle={t('tutors.profileSubtitle', '查看导师资料与可预约时段')}
          icon={<UserRound className="w-5 h-5" />}
          actions={<BackButton fallback="/tutors" />}
        />
        <p role="note" className="mb-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
          {t('tutorProfile.demoNotice', '演示数据：导师资料与学员评价为内置示例；预约与时段保存在本地，不会同步到真实排课系统。')}
        </p>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 mb-6"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative">
              <img
                src={tutor.avatar}
                alt={tutor.name}
                className="w-28 h-28 rounded-full bg-gray-50 dark:bg-gray-800/50"
              />
              {tutor.verified && (
                <BadgeCheck className="absolute bottom-0 right-0 w-8 h-8 text-indigo-500 bg-white rounded-full" aria-label={t('tutors.verified', '已认证')} />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                {tutor.featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-full text-xs">
                    <Star className="w-3 h-3 fill-current" /> {t('tutors.featured', 'Featured')}
                  </span>
                )}
              </div>

              <p className="text-text-muted mb-3">{tutor.nationality}</p>

              <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                <span className="inline-flex items-center gap-1 text-amber-500"><Star className="w-4 h-4 fill-current" /> {tutor.rating}</span>
                <span>({tutor.reviewCount} reviews)</span>
                <span>{tutor.experience} years exp</span>
                <span>{tutor.totalStudents} students</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {tutor.specializations.map(spec => (
                  <span key={spec} className="px-3 py-1 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300 rounded-full text-xs">
                    {spec}
                  </span>
                ))}
              </div>

              <div className="text-3xl font-bold text-emerald-400">
                ${tutor.hourlyRate}
                <span className="text-sm text-text-muted font-normal">/hour</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white dark:bg-gray-800 p-1 rounded-control">
          {(['about', 'reviews', 'schedule'] as const).map(tab => (
            <Button
              variant={activeTab === tab ? 'soft' : 'ghost'}
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {t(`tutorProfile.tab.${tab}`, tab.charAt(0).toUpperCase() + tab.slice(1))}
            </Button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'about' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-3">{t('tutorProfile.about', 'About')}</h3>
              <p className="text-gray-600 dark:text-text-muted leading-relaxed">{tutor.bio}</p>
            </div>

            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-text-muted mb-1">{t('tutorProfile.languages', 'Languages')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.languagesSpoken.map(lang => (
                    <span key={lang} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 rounded text-xs">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-text-muted mb-1">{t('tutorProfile.teachingStyle', 'Teaching Style')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.teachingStyle.map(style => (
                    <span key={style} className="px-2 py-0.5 bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300 rounded text-xs">
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-text-muted mb-1">{t('tutorProfile.certifications', 'Certifications')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.certifications.map(cert => (
                    <span key={cert} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-300 rounded text-xs">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-text-muted mb-1">{t('tutorProfile.availability', 'Availability')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.availability.map(day => (
                    <span key={day} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 rounded text-xs">
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'reviews' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {[
              { name: 'Alex M.', rating: 5, text: 'Excellent tutor! Very patient and explains concepts clearly.' },
              { name: 'Maria S.', rating: 5, text: 'Great lessons, I learned so much in just a few sessions.' },
              { name: 'Yuki T.', rating: 4, text: 'Very professional and prepared. Would recommend.' },
            ].map((review) => (
              <div key={`${review.name}-${review.rating}`} className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-800 dark:text-white">{review.name}</span>
                  <span className="text-yellow-400">{'⭐'.repeat(review.rating)}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-text-muted">{review.text}</p>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'schedule' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold">{t('tutorProfile.selectDate', 'Select a Date')}</h3>
            <DatePicker
              value={selectedDate ? new Date(selectedDate) : null}
              onChange={handlePickDate}
              minDate={new Date()}
              placeholder={t('tutorProfile.pickDate', '选择预约日期')}
              className="max-w-xs"
            />
            <div className="flex gap-2 overflow-x-auto pb-2">
              {availableDates.map(date => (
                <Button variant="ghost"
                  key={date}
                  onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                    selectedDate === date
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </Button>
              ))}
            </div>

            {slotsForDate.length > 0 && (
              <>
                <h3 className="text-lg font-semibold mt-4">{t('tutorProfile.selectTime', 'Select a Time')}</h3>
                <div className="grid grid-cols-3 xl:grid-cols-4 md:grid-cols-4 gap-2">
                  {slotsForDate.map(slot => (
                    <Button variant="ghost"
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 rounded-lg text-sm transition-colors ${
                        selectedSlot?.id === slot.id
                          ? 'bg-indigo-600 text-white dark:text-white'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {slot.startTime}
                    </Button>
                  ))}
                </div>
              </>
            )}

            {selectedSlot && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-control mt-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {new Date(selectedSlot.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="text-sm text-text-muted">{selectedSlot.startTime} - {selectedSlot.endTime}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold xl:text-3xl text-emerald-400">${selectedSlot.price}</p>
                    <Button variant="ghost"
                      onClick={handleBook}
                      className="mt-2 px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors"
                    >
                      {t('tutorProfile.bookLesson', 'Book Lesson')}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Booking Confirmation */}
        {bookingConfirmed && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 flex items-center gap-2 p-4 bg-indigo-600 text-white rounded-card shadow-lg z-50"
          >
            <BadgeCheck className="w-5 h-5" />
            {t('tutorProfile.bookingConfirmed', 'Lesson booked successfully!')}
          </motion.div>
        )}
      </PageContainer>
    </div>
  );
}
