import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Bug, CheckCircle2 } from 'lucide-react';
import BugReportForm from '../components/feedback/BugReportForm';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';

const tips = [
  'Include the exact steps to reproduce the issue',
  'Describe what you expected to happen vs what actually happened',
  'Mention your browser, device, and operating system',
  'Screenshots or screen recordings help us understand the issue faster',
  'Check if the bug has already been reported before submitting',
];

export default function BugReportPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header showBack title={t('bugReport.title', '问题反馈')} />

      <PageContainer width="default">
        <PageHeader
          title={t('bugReport.heading', '提交问题反馈')}
          subtitle={t('bugReport.subtitle', '帮助我们更快地定位和修复问题')}
          icon={<Bug />}
        />
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          演示数据：反馈仅保存在本机浏览器，不会提交到真实工单系统
        </p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 p-6 shadow-sm transition-shadow hover:shadow-md">
          <BugReportForm />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 bg-gray-50 dark:bg-gray-900/50 rounded-card border border-gray-100 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">{t('bugReport.tipsTitle', '撰写高质量反馈的建议')}</h3>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-300">
            {tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{t('bugReport.tip.' + tip, tip)}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </PageContainer>
    </div>
  );
}
