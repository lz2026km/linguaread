import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Star, ThumbsUp, Send, Mail } from 'lucide-react';
import BackButton from '../components/ui/BackButton';

interface FeedbackItem {
  rating: number;
  category: string;
  message: string;
  email: string;
}

const feedbackCategories = [
  { id: 'general', label: 'General Feedback', icon: '💬' },
  { id: 'content', label: 'Content Quality', icon: '📚' },
  { id: 'ui', label: 'User Interface', icon: '🎨' },
  { id: 'learning', label: 'Learning Experience', icon: '🧠' },
  { id: 'performance', label: 'Performance', icon: '⚡' },
];

const recentFeedback = [
  { id: 1, user: 'Alex M.', rating: 5, message: 'The listening exercises are incredibly helpful. The transcripts make it easy to follow along.', date: '2026-08-20', likes: 24 },
  { id: 2, user: 'Li Wei', rating: 4, message: 'Great app for English learning. Would love to see more advanced grammar exercises.', date: '2026-08-18', likes: 18 },
  { id: 3, user: 'Maria S.', rating: 5, message: 'The bilingual reader feature is amazing. It helps me understand context while learning new words.', date: '2026-08-15', likes: 31 },
  { id: 4, user: 'John D.', rating: 4, message: 'Love the gamification system. The streaks keep me motivated to study every day.', date: '2026-08-12', likes: 15 },
];

export default function FeedbackPage() {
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
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <BackButton fallback="/settings" iconOnly className="mb-1 -ml-1" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Feedback</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Help us improve LinguaRead</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
            <div className="text-6xl mb-4">🙏</div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Thank You!</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Your feedback helps us make LinguaRead better for everyone.</p>
            <button onClick={() => { setSubmitted(false); setFeedback({ rating: 0, category: '', message: '', email: '' }); }} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors">Submit More Feedback</button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Share Your Experience</h2>

                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">How would you rate LinguaRead?</label>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setFeedback((prev) => ({ ...prev, rating: star }))} onMouseEnter={() => setHoveredStar(star)} onMouseLeave={() => setHoveredStar(0)} className="p-0.5 transition-transform hover:scale-110">
                        <Star className={`w-8 h-8 ${(hoveredStar || feedback.rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
                      </button>
                    ))}
                    {feedback.rating > 0 && <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">{feedback.rating}/5</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {feedbackCategories.map((cat) => (
                      <button key={cat.id} type="button" onClick={() => setFeedback((prev) => ({ ...prev, category: cat.id }))} className={`flex items-center gap-2 p-2.5 rounded-lg border text-sm transition-all ${feedback.category === cat.id ? 'border-blue-500 bg-blue-500/10 text-gray-800 dark:text-white' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                        <span>{cat.icon}</span> {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Your Feedback *</label>
                  <textarea required value={feedback.message} onChange={(e) => setFeedback((prev) => ({ ...prev, message: e.target.value }))} placeholder="Tell us what you think..." rows={4} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 focus:outline-none resize-none" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Email (optional)</label>
                  <input type="email" value={feedback.email} onChange={(e) => setFeedback((prev) => ({ ...prev, email: e.target.value }))} placeholder="your@email.com" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 focus:outline-none" />
                </div>

                <button type="submit" disabled={isSubmitting || !feedback.message.trim() || feedback.rating === 0} className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-200 disabled:text-gray-400 dark:disabled:bg-gray-700 dark:disabled:text-gray-500 text-white rounded-xl font-medium transition-colors">
                  {isSubmitting ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> Submit Feedback</>}
                </button>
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
                        <button className="flex items-center gap-1 hover:text-blue-400 transition-colors"><ThumbsUp className="w-3 h-3" /> {item.likes}</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
