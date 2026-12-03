import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Vote, Lightbulb, ClipboardList } from 'lucide-react';
import FeatureRequest from '../components/feedback/FeatureRequest';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';

export default function FeatureRequestPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header showBack title={t('featureRequest.title', '功能建议')} />

      <PageContainer width="default">
        <PageHeader
          title={t('featureRequest.heading', '功能建议')}
          subtitle={t('featureRequest.subtitle', '投票、提议并跟踪新功能')}
          icon={<Lightbulb />}
        />
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          演示数据：建议与投票仅保存在本机浏览器，不会同步到真实服务
        </p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 p-6 shadow-sm transition-shadow hover:shadow-md">
          <FeatureRequest />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-card border border-gray-100 dark:border-gray-700 p-4 text-center shadow-sm">
            <Vote className="w-6 h-6 mx-auto mb-2 text-indigo-500" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">{t('featureRequest.vote', 'Vote')}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-300">{t('featureRequest.voteDesc', '为你希望实现的想法投票')}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-card border border-gray-100 dark:border-gray-700 p-4 text-center shadow-sm">
            <Lightbulb className="w-6 h-6 mx-auto mb-2 text-amber-500" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">{t('featureRequest.propose', 'Propose')}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-300">{t('featureRequest.proposeDesc', '提交带有详细描述的新功能创意')}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-card border border-gray-100 dark:border-gray-700 p-4 text-center shadow-sm">
            <ClipboardList className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1">{t('featureRequest.track', 'Track')}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-300">{t('featureRequest.trackDesc', '跟踪功能从想法到上线的状态')}</p>
          </div>
        </motion.div>
      </PageContainer>
    </div>
  );
}
