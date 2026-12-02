import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Star, ThumbsUp, Send, BookOpen, Palette, Brain, Zap, HeartHandshake } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';

interface FeedbackItem {
  rating: number;
  category: string;
  message: string;
  email: string;
}

const feedbackCategories = [
  { id: 'general', label: 'General Feedback', icon: MessageSquare },
  { id: 'content', label: 'Content Quality', icon: BookOpen },
  { id: 'ui', label: 'User Interface', icon: Palette },
  { id: 'learning', label: 'Learning Experience', icon: Brain },
  { id: 'performance', label: 'Performance', icon: Zap },
];

const recentFeedback = [
  { id: 1, user: 'Alex M.', rating: 5, message: 'The listening exercises are incredibly helpful. The transcripts make it easy to follow along.', date: '2026-08-20', likes: 24 },
  { id: 2, user: 'Li Wei', rating: 4, message: 'Great app for English learning. Would love to see more advanced grammar exercises.', date: '2026-08-18', likes: 18 },
  { id: 3, user: 'Maria S.', rating: 5, message: 'The bilingual reader feature is amazing. It helps me understand context while learning new words.', date: '2026-08-15', likes: 31 },
  { id: 4, user: 'John D.', rating: 4, message: 'Love the gamification system. The streaks keep me motivated to study every day.', date: '2026-08-12', likes: 15 },
];

export default function FeedbackPage() {
  const { t } = useTranslation();
  const [feedback, setFeedback] = useState<FeedbackItem>({ rating: 0, category: '', message: '', email: '' });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header showBack title={t('feedback.title', '意见反馈')} />

      <PageContainer width="default">
        <PageHeader title={t('feedback.heading', '意见反馈')} subtitle={t('feedback.subtitle', '分享你的使用体验')} icon={<MessageSquare />} />
        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
            <HeartHandshake className="w-16 h-16 mx-auto mb-4 text-indigo-500" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('feedback.thanks', 'Thank You!')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6" role="status" aria-live="polite">{t('feedback.thanksHint', 'Your feedback helps us make LinguaRead better for everyone.')}</p>
            <Button onClick={() => { setSubmitted(false); setFeedback({ rating: 0, category: '', message: '', email: '' }); }}>
              {t('feedback.submitMore', 'Submit More Feedback')}
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Share Your Experience</h2>

                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">How would you rate LinguaRead?</label>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Button key={star} type="button" variant="ghost" size="sm" className="!px-0.5 transition-transform hover:scale-110" onClick={() => setFeedback((prev) => ({ ...prev, rating: star }))} onMouseEnter={() => setHoveredStar(star)} onMouseLeave={() => setHoveredStar(0)} aria-label={t('feedback.rateStar', '评分 ' + star + ' 星')}>
                        <Star className={`w-8 h-8 ${(hoveredStar || feedback.rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
                      </Button>
                    ))}
                    {feedback.rating > 0 && <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">{feedback.rating}/5</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {feedbackCategories.map((cat) => (
                      <Button key={cat.id} type="button" variant={feedback.category === cat.id ? 'soft' : 'outline'} size="sm" className="!h-auto !py-2.5 !rounded-xl !justify-start" icon={<cat.icon className="w-4 h-4" />} onClick={() => setFeedback((prev) => ({ ...prev, category: cat.id }))}>
                        {t('feedback.category.' + cat.id, cat.label)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Your Feedback *</label>
                  <textarea required value={feedback.message} onChange={(e) => setFeedback((prev) => ({ ...prev, message: e.target.value }))} placeholder="Tell us what you think..." rows={4} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Email (optional)</label>
                  <input type="email" value={feedback.email} onChange={(e) => setFeedback((prev) => ({ ...prev, email: e.target.value }))} placeholder="your@email.com" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none" />
                </div>

                <Button type="submit" loading={isSubmitting} disabled={!feedback.message.trim() || feedback.rating === 0} size="lg" fullWidth icon={<Send className="w-4 h-4" />}>
                  {t('feedback.submit', 'Submit Feedback')}
                </Button>
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Community Feedback</h2>
                <div className="space-y-4">
                  {recentFeedback.map((item) => (
                    <div key={item.id} className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-800 dark:text-white">{item.user}</span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${s <= item.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{item.message}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{item.date}</span>
                        <Button variant="ghost" size="xs" className="!text-xs" icon={<ThumbsUp className="w-3 h-3" />} aria-label={t('feedback.like', '点赞')}>
                          {item.likes}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </PageContainer>
    </div>
  );
}
