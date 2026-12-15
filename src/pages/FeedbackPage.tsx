import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageSquare, Star, ThumbsUp, Send, BookOpen, Palette, Brain, Zap, HeartHandshake } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { safeGet, safeSet } from '../utils/storage';
import { useToast } from '../components/ui/useToast';

const FEEDBACK_KEY = 'linguaread_feedback';
const LIKES_KEY = 'linguaread_feedback_likes';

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
  const { toast } = useToast();
  const [feedback, setFeedback] = useState<FeedbackItem>({ rating: 0, category: '', message: '', email: '' });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [likes, setLikes] = useState<Record<number, number>>(() => {
    const saved = safeGet<Record<number, number>>(`${LIKES_KEY}_counts`, {});
    return Object.fromEntries(recentFeedback.map((item) => [item.id, saved[item.id] ?? item.likes]));
  });
  const [liked, setLiked] = useState<number[]>(() => safeGet<number[]>(LIKES_KEY, []));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const items = safeGet<Array<FeedbackItem & { id: string; submittedAt: string }>>(FEEDBACK_KEY, []);
      items.push({ ...feedback, id: `fb-${Date.now()}`, submittedAt: new Date().toISOString() });
      if (!safeSet(FEEDBACK_KEY, items)) throw new Error('Storage unavailable');
      setSubmitted(true);
      toast({ description: t('feedback.submitSuccessLocal', '反馈已保存在本地浏览器（未发送到服务器）'), variant: 'success' });
    } catch (error) {
      console.error('[FeedbackPage] Could not save feedback:', error);
      toast({ description: t('feedback.submitError', 'Could not save your feedback. Please try again.'), variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = (id: number) => {
    const alreadyLiked = liked.includes(id);
    const nextLiked = alreadyLiked ? liked.filter((x) => x !== id) : [...liked, id];
    const nextLikes = {
      ...likes,
      [id]: Math.max(0, (likes[id] ?? 0) + (alreadyLiked ? -1 : 1)),
    };
    setLiked(nextLiked);
    setLikes(nextLikes);
    if (!safeSet(LIKES_KEY, nextLiked) || !safeSet(`${LIKES_KEY}_counts`, nextLikes)) {
      toast({ description: t('feedback.likeError', 'Could not save your like'), variant: 'error' });
    }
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
            <p className="text-gray-500 dark:text-gray-300 mb-6" role="status" aria-live="polite">{t('feedback.thanksHintLocal', '反馈已保存在本地浏览器，未发送到服务器；可通过数据管理导出。')}</p>
            <Button variant="ghost" onClick={() => { setSubmitted(false); setFeedback({ rating: 0, category: '', message: '', email: '' }); }}>
              {t('feedback.submitMore', 'Submit More Feedback')}
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 p-6 space-y-6 transition-shadow hover:shadow-md">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{t('feedbackForm.shareExperience', 'Share Your Experience')}</h2>

                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('feedbackForm.rateApp', 'How would you rate LinguaRead?')}</label>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Button key={star} type="button" variant="ghost" size="sm" className="!px-0.5 transition-transform hover:scale-110" onClick={() => setFeedback((prev) => ({ ...prev, rating: star }))} onMouseEnter={() => setHoveredStar(star)} onMouseLeave={() => setHoveredStar(0)} aria-label={t('feedback.rateStar', { star, defaultValue: 'Rate {{star}} stars' })}>
                        <Star className={`w-8 h-8 ${(hoveredStar || feedback.rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600 dark:text-gray-300 dark:text-gray-600'}`} />
                      </Button>
                    ))}
                    {feedback.rating > 0 && <span className="ml-2 text-sm text-gray-500 dark:text-gray-300">{feedback.rating}/5</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('feedbackForm.category', 'Category')}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {feedbackCategories.map((cat) => (
                      <Button aria-label={t('feedbackForm.selectCategory', 'Select feedback category')} key={cat.id} type="button" variant={feedback.category === cat.id ? 'soft' : 'outline'} size="sm" className="!h-auto !py-2.5 !rounded-xl !justify-start" icon={<cat.icon className="w-4 h-4" />} onClick={() => setFeedback((prev) => ({ ...prev, category: cat.id }))}>
                        {t('feedbackForm.categories.' + cat.id, cat.label)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('feedbackForm.yourFeedback', 'Your Feedback *')}</label>
                  <textarea required value={feedback.message} onChange={(e) => setFeedback((prev) => ({ ...prev, message: e.target.value }))} placeholder={t('feedbackForm.feedbackPlaceholder', 'Tell us what you think...')} rows={4} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('feedbackForm.emailOptional', 'Email (optional)')}</label>
                  <input type="email" value={feedback.email} onChange={(e) => setFeedback((prev) => ({ ...prev, email: e.target.value }))} placeholder={t('feedbackForm.emailPlaceholder', 'your@email.com')} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none" />
                </div>

                <Button aria-label={t('feedbackForm.submitAria', 'Submit feedback')} variant="ghost" type="submit" loading={isSubmitting} disabled={!feedback.message.trim() || feedback.rating === 0} size="lg" fullWidth icon={<Send className="w-4 h-4" />}>
                  {t('feedback.submit', 'Submit Feedback')}
                </Button>
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 p-6 transition-shadow hover:shadow-md">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{t('feedbackForm.recentCommunity', 'Recent Community Feedback')}</h2>
                <div className="space-y-4">
                  {recentFeedback.map((item) => (
                    <div key={item.id} className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-800 dark:text-white">{item.user}</span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${s <= item.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600 dark:text-gray-300 dark:text-gray-600'}`} />)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{item.message}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{item.date}</span>
                        <Button
                          variant="ghost"
                          size="xs"
                          className="!text-xs"
                          icon={<ThumbsUp className={`w-3 h-3 ${liked.includes(item.id) ? 'fill-indigo-500 text-indigo-500' : ''}`} />}
                          aria-label={t('feedback.like', '点赞')}
                          aria-pressed={liked.includes(item.id)}
                          onClick={() => handleLike(item.id)}
                        >
                          {likes[item.id] ?? item.likes}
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
