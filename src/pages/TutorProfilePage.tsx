import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { getTutorById } from '../data/tutors/mockTutors';
import { getAvailableSlots, createBooking } from '../services/live/bookingService';
import type { TimeSlot } from '../services/live/bookingService';
import BackButton from '../components/ui/BackButton';
import BottomNav from '../components/BottomNav';

interface Props {
  tutorId?: string;
}

export default function TutorProfilePage({ tutorId }: Props) {
  const { t } = useTranslation();
  const { id: routeId } = useParams<{ id: string }>();
  const id = tutorId || routeId || 'tutor-1';
  const tutor = getTutorById(id);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'schedule'>('about');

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

  useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      setSelectedDate(availableDates[0]);
    }
  }, [availableDates, selectedDate]);

  const handleBook = () => {
    if (!selectedSlot || !tutor) return;
    createBooking(tutor.id, 'current-user', selectedSlot);
    setBookingConfirmed(true);
    setTimeout(() => setBookingConfirmed(false), 3000);
  };

  if (!tutor) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-800 dark:text-white">
        <p>{t('tutors.notFound', 'Tutor not found')}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="max-w-4xl mx-auto px-4 pt-6 pb-24">
        {/* 返回按钮 */}
        <div className="mb-2">
          <BackButton fallback="/tutors" />
        </div>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 mb-6"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative">
              <img
                src={tutor.avatar}
                alt={tutor.name}
                className="w-28 h-28 rounded-full bg-gray-50 dark:bg-gray-800/50"
              />
              {tutor.verified && (
                <span className="absolute bottom-0 right-0 text-2xl">✅</span>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold">{tutor.name}</h1>
                {tutor.featured && (
                  <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded text-sm">
                    ⭐ Featured
                  </span>
                )}
              </div>

              <p className="text-gray-500 dark:text-gray-400 mb-3">{tutor.nationality}</p>

              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span className="text-yellow-400">⭐ {tutor.rating}</span>
                <span>({tutor.reviewCount} reviews)</span>
                <span>{tutor.experience} years exp</span>
                <span>{tutor.totalStudents} students</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {tutor.specializations.map(spec => (
                  <span key={spec} className="px-3 py-1 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300 rounded-full text-xs">
                    {spec}
                  </span>
                ))}
              </div>

              <div className="text-3xl font-bold text-emerald-400">
                ${tutor.hourlyRate}
                <span className="text-sm text-gray-500 dark:text-gray-400 font-normal">/hour</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white dark:bg-gray-800 p-1 rounded-xl">
          {(['about', 'reviews', 'schedule'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t(`tutorProfile.tab.${tab}`, tab.charAt(0).toUpperCase() + tab.slice(1))}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'about' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-3">{t('tutorProfile.about', 'About')}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{tutor.bio}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('tutorProfile.languages', 'Languages')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.languagesSpoken.map(lang => (
                    <span key={lang} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 rounded text-xs">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('tutorProfile.teachingStyle', 'Teaching Style')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.teachingStyle.map(style => (
                    <span key={style} className="px-2 py-0.5 bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-300 rounded text-xs">
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('tutorProfile.certifications', 'Certifications')}</h4>
                <div className="flex flex-wrap gap-1">
                  {tutor.certifications.map(cert => (
                    <span key={cert} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-300 rounded text-xs">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <h4 className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('tutorProfile.availability', 'Availability')}</h4>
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
            ].map((review, i) => (
              <div key={i} className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-800 dark:text-white">{review.name}</span>
                  <span className="text-yellow-400">{'⭐'.repeat(review.rating)}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{review.text}</p>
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
            <div className="flex gap-2 overflow-x-auto pb-2">
              {availableDates.map(date => (
                <button
                  key={date}
                  onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                    selectedDate === date
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </button>
              ))}
            </div>

            {slotsForDate.length > 0 && (
              <>
                <h3 className="text-lg font-semibold mt-4">{t('tutorProfile.selectTime', 'Select a Time')}</h3>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                  {slotsForDate.map(slot => (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 rounded-lg text-sm transition-colors ${
                        selectedSlot?.id === slot.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {slot.startTime}
                    </button>
                  ))}
                </div>
              </>
            )}

            {selectedSlot && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl mt-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {new Date(selectedSlot.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedSlot.startTime} - {selectedSlot.endTime}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-emerald-400">${selectedSlot.price}</p>
                    <button
                      onClick={handleBook}
                      className="mt-2 px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors"
                    >
                      {t('tutorProfile.bookLesson', 'Book Lesson')}
                    </button>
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
            className="fixed bottom-6 right-6 p-4 bg-emerald-600 text-white rounded-xl shadow-lg z-50"
          >
            ✅ {t('tutorProfile.bookingConfirmed', 'Lesson booked successfully!')}
          </motion.div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
