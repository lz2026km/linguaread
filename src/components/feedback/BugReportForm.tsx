import Button from '../ui/Button';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bug, Send, Monitor, Globe, Smartphone } from 'lucide-react';
import { safeGet, safeSet } from '../../utils/storage';
import { useToast } from '../ui/useToast';
import { useTranslation } from 'react-i18next';

const BUG_REPORTS_KEY = 'linguaread_bug_reports';

interface BugReportData {
  title: string;
  description: string;
  steps: string;
  expectedBehavior: string;
  actualBehavior: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  browser: string;
  device: string;
  os: string;
  email: string;
  screenshot?: string;
}

interface BugReportFormProps {
  onSubmit?: (data: BugReportData) => Promise<void>;
}

const severityOptions = [
  { id: 'low' as const, labelKey: 'bugReportForm.low', descKey: 'bugReportForm.lowDesc', fallback: 'Low', color: 'bg-gray-500' },
  { id: 'medium' as const, labelKey: 'bugReportForm.medium', descKey: 'bugReportForm.mediumDesc', fallback: 'Medium', color: 'bg-yellow-500' },
  { id: 'high' as const, labelKey: 'bugReportForm.high', descKey: 'bugReportForm.highDesc', fallback: 'High', color: 'bg-orange-500' },
  { id: 'critical' as const, labelKey: 'bugReportForm.critical', descKey: 'bugReportForm.criticalDesc', fallback: 'Critical', color: 'bg-red-500' },
];

function detectBrowser(): string {
  if (typeof navigator === 'undefined') return 'Unknown';
  const ua = navigator.userAgent;
  if (ua.includes('Firefox/')) return 'Firefox';
  if (ua.includes('Edg/')) return 'Edge';
  if (ua.includes('Chrome/')) return 'Chrome';
  if (ua.includes('Safari/')) return 'Safari';
  return 'Other';
}

function detectOS(): string {
  if (typeof navigator === 'undefined') return 'Unknown';
  const ua = navigator.userAgent;
  if (ua.includes('Windows')) return 'Windows';
  if (ua.includes('Mac OS')) return 'macOS';
  if (ua.includes('Linux')) return 'Linux';
  if (ua.includes('Android')) return 'Android';
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS';
  return 'Other';
}

export default function BugReportForm({ onSubmit }: BugReportFormProps) {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [submitError, setSubmitError] = useState('');
  const [data, setData] = useState<BugReportData>({
    title: '',
    description: '',
    steps: '',
    expectedBehavior: '',
    actualBehavior: '',
    severity: 'medium',
    browser: detectBrowser(),
    device: typeof navigator !== 'undefined' ? navigator.userAgent.includes('Mobile') ? 'Mobile' : 'Desktop' : 'Unknown',
    os: detectOS(),
    email: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // No backend is wired up: persist the report locally so it is still
        // captured and can be exported with the rest of the user's data.
        const reports = safeGet<Array<BugReportData & { id: string; submittedAt: string }>>(BUG_REPORTS_KEY, []);
        reports.push({ ...data, id: `bug-${Date.now()}`, submittedAt: new Date().toISOString() });
        if (!safeSet(BUG_REPORTS_KEY, reports)) throw new Error('Storage unavailable');
      }
      setSubmitted(true);
      toast({
        description: onSubmit
          ? t('bugReportForm.submittedToast', 'Bug report submitted. Thank you!')
          : t('bugReportForm.savedToast', 'Report saved in this browser (not sent to a server). Export it from Data Management.'),
        variant: 'success',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : t('bugReportForm.submitFailed', 'Submission failed');
      setSubmitError(message);
      toast({ description: t('bugReportForm.submitFailedToast', { message, defaultValue: 'Could not submit bug report: {{message}}' }), variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-5xl mb-4">🐛</div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{t('bugReportForm.submittedTitle', 'Report saved (locally)')}</h3>
        <p className="text-gray-500 dark:text-gray-300 mb-6">{t('bugReportForm.submittedHint', 'Thanks! Without a backend the report is stored in this browser only and can be exported from Data Management.')}</p>
        <Button variant="ghost" size="sm" onClick={() => { setSubmitted(false); setData({ ...data, title: '', description: '', steps: '', expectedBehavior: '', actualBehavior: '' }); }} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white dark:text-white rounded-lg transition-colors">{t('bugReportForm.submitAnother', 'Submit Another Report')}</Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-red-500/10 rounded-lg"><Bug className="w-6 h-6 text-red-400" /></div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{t('bugReportForm.headerTitle', 'Report a Bug')}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-300">{t('bugReportForm.headerSubtitle', 'Help us fix issues in LinguaRead')}</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('bugReportForm.severityLevel', 'Severity Level')}</label>
        <div className="grid grid-cols-2 gap-2">
          {severityOptions.map((s) => (
            <Button variant="outline" size="sm" key={s.id} type="button" onClick={() => setData((prev) => ({ ...prev, severity: s.id }))} className={`p-3 rounded-xl border text-left transition-all ${data.severity === s.id ? 'border-indigo-500 bg-indigo-500/10' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
              <div className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${s.color}`} /><span className="font-medium text-gray-800 dark:text-white text-sm">{t(s.labelKey, s.fallback)}</span></div>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">{t(s.descKey)}</p>
            </Button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('bugReportForm.bugTitle', 'Bug Title *')}</label>
        <input type="text" required value={data.title} onChange={(e) => setData((prev) => ({ ...prev, title: e.target.value }))} placeholder={t('bugReportForm.titlePlaceholder', 'e.g., Flashcard flip animation stuck')} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('bugReportForm.description', 'Description *')}</label>
        <textarea required value={data.description} onChange={(e) => setData((prev) => ({ ...prev, description: e.target.value }))} placeholder={t('bugReportForm.descriptionPlaceholder', 'Describe the bug in detail...')} rows={3} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('bugReportForm.steps', 'Steps to Reproduce *')}</label>
        <textarea required value={data.steps} onChange={(e) => setData((prev) => ({ ...prev, steps: e.target.value }))} placeholder={t('bugReportForm.stepsPlaceholder', '1. Go to flashcard page\n2. Click on a card\n3. Swipe right')} rows={3} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none font-mono text-sm" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('bugReportForm.expected', 'Expected Behavior')}</label>
          <textarea value={data.expectedBehavior} onChange={(e) => setData((prev) => ({ ...prev, expectedBehavior: e.target.value }))} placeholder={t('bugReportForm.expectedPlaceholder', 'What should happen?')} rows={2} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('bugReportForm.actual', 'Actual Behavior')}</label>
          <textarea value={data.actualBehavior} onChange={(e) => setData((prev) => ({ ...prev, actualBehavior: e.target.value }))} placeholder={t('bugReportForm.actualPlaceholder', 'What actually happens?')} rows={2} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
        </div>
      </div>

      <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700">
        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{t('bugReportForm.systemInfo', 'System Information')}</h4>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-300"><Globe className="w-4 h-4" /><span>{data.browser}</span></div>
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-300"><Monitor className="w-4 h-4" /><span>{data.os}</span></div>
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-300"><Smartphone className="w-4 h-4" /><span>{data.device}</span></div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t('bugReportForm.emailFollowUp', 'Email (for follow-up)')}</label>
        <input type="email" value={data.email} onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))} placeholder={t('bugReportForm.emailPlaceholder', 'your@email.com')} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none" />
      </div>

      {submitError && (
        <p role="alert" className="p-3 rounded-lg bg-red-50 dark:bg-red-900/30 text-sm text-red-600 dark:text-red-400">
          {submitError}
        </p>
      )}

      <Button variant="ghost" size="sm" type="submit" disabled={isSubmitting || !data.title.trim() || !data.description.trim() || !data.steps.trim()} className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 hover:bg-red-500 disabled:bg-gray-200 disabled:text-gray-600 dark:disabled:bg-gray-700 dark:disabled:text-gray-500 text-white dark:text-white rounded-xl font-medium transition-colors">
        {isSubmitting ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> {t('bugReportForm.submit', 'Submit Bug Report')}</>}
      </Button>
    </form>
  );
}
