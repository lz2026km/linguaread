import Button from '../ui/Button';
import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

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
  { id: 'bug' as const, labelKey: 'feedbackForm.catBug', descKey: 'feedbackForm.catBugDesc', fallback: 'Bug Report', icon: '🐛' },
  { id: 'feature' as const, labelKey: 'feedbackForm.catFeature', descKey: 'feedbackForm.catFeatureDesc', fallback: 'Feature Request', icon: '💡' },
  { id: 'improvement' as const, labelKey: 'feedbackForm.catImprovement', descKey: 'feedbackForm.catImprovementDesc', fallback: 'Improvement', icon: '🔧' },
  { id: 'other' as const, labelKey: 'feedbackForm.catOther', descKey: 'feedbackForm.catOtherDesc', fallback: 'Other', icon: '💬' },
];

const severities = [
  { id: 'low' as const, key: 'feedbackForm.low', fallback: 'Low', color: 'text-gray-600 dark:text-gray-300' },
  { id: 'medium' as const, key: 'feedbackForm.medium', fallback: 'Medium', color: 'text-yellow-400' },
  { id: 'high' as const, key: 'feedbackForm.high', fallback: 'High', color: 'text-orange-400' },
  { id: 'critical' as const, key: 'feedbackForm.critical', fallback: 'Critical', color: 'text-red-400' },
];

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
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

  const feedbackDialog = useDialogFocus(isOpen, handleClose, {
    labelledBy: 'feedback-modal-title',
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} aria-hidden="true" />

          <motion.div
            ref={feedbackDialog.ref}
            {...feedbackDialog.dialogProps}
            className="relative w-full max-w-lg bg-gray-900 rounded-card border border-white/10 shadow-2xl overflow-hidden outline-none"
            initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { scale: 0.9, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" aria-hidden="true" />
                <h2 id="feedback-modal-title" className="text-lg font-semibold text-white">{t('feedbackForm.modalTitle', 'Send Feedback')}</h2>
              </div>
              <Button aria-label={t('common.close', 'Close')} variant="ghost" size="sm" onClick={handleClose} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" aria-hidden="true" />
              </Button>
            </div>

            <div className="p-4">
              {step === 'category' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{t('feedbackForm.whatType', 'What type of feedback would you like to share?')}</p>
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
                        <div className="font-medium text-white">{t(cat.labelKey, cat.fallback)}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">{t(cat.descKey)}</div>
                      </div>
                    </Button>
                  ))}
                </motion.div>
              )}

              {step === 'details' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <Button variant="soft" size="sm" onClick={() => setStep('category')} className="text-sm text-indigo-400 hover:text-indigo-300">
                    ← {t('feedbackForm.back', 'Back')}
                  </Button>

                  {data.category === 'bug' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('feedbackForm.severity', 'Severity')}</label>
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
                            {t(s.key, s.fallback)}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="feedback-title-input" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('feedbackForm.titleLabel', 'Title')}</label>
                    <input
                      id="feedback-title-input"
                      type="text"
                      value={data.title}
                      onChange={(e) => setData((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder={t('feedbackForm.titlePlaceholder', 'Brief summary of your feedback')}
                      className="w-full px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="feedback-description-input" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('feedbackForm.descriptionLabel', 'Description')}</label>
                    <textarea
                      id="feedback-description-input"
                      value={data.description}
                      onChange={(e) => setData((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder={t('feedbackForm.descriptionPlaceholder', 'Please describe in detail...')}
                      rows={4}
                      className="w-full px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="feedback-email-input" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('feedbackForm.emailOptional', 'Email (optional)')}</label>
                    <input
                      id="feedback-email-input"
                      type="email"
                      value={data.email}
                      onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder={t('feedbackForm.emailPlaceholder', 'your@email.com')}
                      className="w-full px-3 py-2 bg-gray-800 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <Button variant="ghost" size="sm"
                    onClick={handleSubmit}
                    disabled={!data.title.trim() || !data.description.trim() || isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 text-white dark:text-white rounded-xl font-medium transition-colors"
                  >
                    {isSubmitting ? (
                      <div aria-hidden="true" className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        {t('feedbackForm.submitFeedback', 'Submit Feedback')}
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
                  <h3 className="text-lg font-semibold text-white mb-2">{t('feedbackForm.thanks', 'Thank You!')}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{t('feedbackForm.thanksBody', 'Your feedback has been submitted successfully.')}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
