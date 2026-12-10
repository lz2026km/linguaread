import Button from '../ui/Button';
import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Send } from 'lucide-react';

interface FeedbackData {
  category: 'bug' | 'feature' | 'improvement' | 'other';
  title: string;
  description: string;
  email: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
}

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  { id: 'bug' as const, label: 'Bug Report', icon: '🐛', description: 'Report a problem or error' },
  { id: 'feature' as const, label: 'Feature Request', icon: '💡', description: 'Suggest a new feature' },
  { id: 'improvement' as const, label: 'Improvement', icon: '🔧', description: 'Suggest an improvement' },
  { id: 'other' as const, label: 'Other', icon: '💬', description: 'General feedback' },
];

const severities = [
  { id: 'low' as const, label: 'Low', color: 'text-gray-600 dark:text-gray-300' },
  { id: 'medium' as const, label: 'Medium', color: 'text-yellow-400' },
  { id: 'high' as const, label: 'High', color: 'text-orange-400' },
  { id: 'critical' as const, label: 'Critical', color: 'text-red-400' },
];

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const [step, setStep] = useState<'category' | 'details' | 'submitted'>('category');
  const [data, setData] = useState<FeedbackData>({
    category: 'bug',
    title: '',
    description: '',
    email: '',
    severity: 'medium',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitting(false);
    setStep('submitted');
    setTimeout(() => {
      onClose();
      setStep('category');
      setData({ category: 'bug', title: '', description: '', email: '', severity: 'medium' });
    }, 2000);
  };

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep('category');
      setData({ category: 'bug', title: '', description: '', email: '', severity: 'medium' });
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-modal-title"
            className="relative w-full max-w-lg bg-gray-900 rounded-card border border-white/10 shadow-2xl overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" />
                <h2 id="feedback-modal-title" className="text-lg font-semibold text-white">Send Feedback</h2>
              </div>
              <Button aria-label="关闭反馈" variant="ghost" size="sm" onClick={handleClose} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </Button>
            </div>

            <div className="p-4">
              {step === 'category' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">What type of feedback would you like to share?</p>
                  {categories.map((cat) => (
                    <Button variant="outline" size="sm"
                      key={cat.id}
                      onClick={() => {
                        setData((prev) => ({ ...prev, category: cat.id }));
                        setStep('details');
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                        data.category === cat.id
                          ? 'border-indigo-500 bg-indigo-500/10'
                          : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                      }`}
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <div>
                        <div className="font-medium text-white">{cat.label}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">{cat.description}</div>
                      </div>
                    </Button>
                  ))}
                </motion.div>
              )}

              {step === 'details' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <Button variant="soft" size="sm" onClick={() => setStep('category')} className="text-sm text-indigo-400 hover:text-indigo-300">
                    ← Back
                  </Button>

                  {data.category === 'bug' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Severity</label>
                      <div className="flex gap-2">
                        {severities.map((s) => (
                          <Button variant="outline" size="sm"
                            key={s.id}
                            onClick={() => setData((prev) => ({ ...prev, severity: s.id }))}
                            className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${
                              data.severity === s.id
                                ? 'border-indigo-500 bg-indigo-500/10 text-white'
                                : 'border-white/10 text-gray-600 dark:text-gray-300 hover:border-white/20'
                            }`}
                          >
                            {s.label}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Title</label>
                    <input
                      type="text"
                      value={data.title}
                      onChange={(e) => setData((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder="Brief summary of your feedback"
                      className="w-full px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Description</label>
                    <textarea
                      value={data.description}
                      onChange={(e) => setData((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Please describe in detail..."
                      rows={4}
                      className="w-full px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Email (optional)</label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <Button variant="ghost" size="sm"
                    onClick={handleSubmit}
                    disabled={!data.title.trim() || !data.description.trim() || isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 text-white dark:text-white rounded-xl font-medium transition-colors"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Feedback
                      </>
                    )}
                  </Button>
                </motion.div>
              )}

              {step === 'submitted' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-lg font-semibold text-white mb-2">Thank you!</h3>
                  <p className="text-gray-600 dark:text-gray-300">Your feedback has been submitted successfully.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
