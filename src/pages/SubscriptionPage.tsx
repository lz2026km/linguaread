import Button from '../components/ui/Button';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useSubscription } from '../context/useSubscription';
import { subscriptionManager } from '../services/payment/subscriptionManager';
import { SubscriptionTier } from '../types/auth';
import BackButton from '../components/ui/BackButton';

const STATUS_LABELS: Record<string, string> = {
  active: '生效中',
  trialing: '试用中',
  past_due: '逾期未付',
  canceled: '已取消',
  expired: '已过期',
};

const TIER_ORDER: SubscriptionTier[] = ['free', 'plus', 'pro', 'max'];

export function SubscriptionPage() {
  const { t } = useTranslation();
  const { subscription, currentPlan, invoices, cancelSubscription, downgrade, isLoading } = useSubscription();
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [isActing, setIsActing] = useState(false);

  const handleDowngrade = async () => {
    if (!subscription) return;
    const currentIndex = TIER_ORDER.indexOf(subscription.tier);
    if (currentIndex <= 0) return;
    const targetTier = TIER_ORDER[currentIndex - 1];
    const targetPlan = subscriptionManager.getPlanByTier(targetTier);
    setIsActing(true);
    setActionMessage(null);
    try {
      await downgrade(targetTier);
      setActionMessage(`已降级至 ${targetPlan.name} 套餐，下个计费周期生效`);
    } catch {
      setActionMessage('降级失败，请稍后重试');
    } finally {
      setIsActing(false);
    }
  };

  const handleCancel = async () => {
    setIsActing(true);
    setActionMessage(null);
    try {
      await cancelSubscription();
      setActionMessage('已取消订阅，权益将持续到当前计费周期结束');
    } catch {
      setActionMessage('取消订阅失败，请稍后重试');
    } finally {
      setIsActing(false);
    }
  };

  if (!subscription || !currentPlan) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header showBack title={t('subscription.pageTitle', '订阅管理')} />
        <PageContainer width="default">
          <PageHeader
            title={t('subscription.noPlan', 'No Active Subscription')}
            subtitle={t('subscription.upgradePrompt', 'Upgrade to unlock premium features')}
            icon={<CreditCard className="w-5 h-5" />}
            actions={<BackButton fallback="/settings" />}
          />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-10">
            <Link to="/pricing" className="inline-flex h-12 items-center justify-center rounded-xl bg-indigo-600 px-6 text-base font-medium text-white shadow-sm transition-colors hover:bg-indigo-700">
              {t('subscription.viewPlans', 'View Plans')}
            </Link>
          </motion.div>
        </PageContainer>
      </div>
    );
  }

  const trialDaysRemaining = subscription.trialEndsAt
    ? Math.max(0, Math.ceil((new Date(subscription.trialEndsAt).getTime() - Date.now()) / 86400000))
    : 0;

  const renewalAmount =
    subscription.billingCycle === 'yearly' ? currentPlan.yearlyPrice : currentPlan.monthlyPrice;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header showBack title={t('subscription.pageTitle', '订阅管理')} />
      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('subscription.title', 'Your Subscription')}
          subtitle={t('subscription.subtitle', '管理你的套餐与支付方式')}
          icon={<CreditCard className="w-5 h-5" />}
          actions={<BackButton fallback="/settings" />}
        />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{currentPlan.name}</h2>
            <p className="text-gray-500 dark:text-gray-400">{STATUS_LABELS[subscription.status] ?? subscription.status}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            subscription.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' :
            subscription.status === 'trialing' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300' :
            'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
          }`}>
            {STATUS_LABELS[subscription.status] ?? subscription.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <span className="text-gray-500">{t('subscription.billingCycle', 'Billing Cycle')}</span>
            <p className="font-medium text-gray-900 dark:text-white capitalize">{subscription.billingCycle}</p>
          </div>
          <div>
            <span className="text-gray-500">{t('subscription.nextBilling', 'Next Billing')}</span>
            <p className="font-medium text-gray-900 dark:text-white">
              {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              续费金额 ${renewalAmount.toFixed(2)}
            </p>
          </div>
        </div>

        {subscription.trialEndsAt && (
          <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg mb-4">
            <p className="text-sm text-indigo-700 dark:text-indigo-300">
              {t('subscription.trialEnds', 'Trial ends')} {new Date(subscription.trialEndsAt).toLocaleDateString()}
              {trialDaysRemaining > 0 ? ` · 剩余 ${trialDaysRemaining} 天` : ''}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Link to="/pricing" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
            {t('subscription.changePlan', 'Change Plan')}
          </Link>
          {subscription.tier !== 'free' && (
            <Button
              onClick={handleDowngrade}
              disabled={isLoading || isActing}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              {t('subscription.downgrade', 'Downgrade')}
            </Button>
          )}
          <Button
            onClick={handleCancel}
            disabled={isLoading || isActing || subscription.status === 'canceled'}
            className="px-4 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50"
          >
            {t('subscription.cancel', 'Cancel Subscription')}
          </Button>
        </div>

        {actionMessage && (
          <div
            role="status"
            className="mt-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 px-4 py-3 text-sm text-gray-700 dark:text-gray-200"
          >
            {actionMessage}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
      >
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          {t('subscription.features.title', 'Included Features')}
        </h2>
        <ul className="space-y-2">
          {currentPlan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      </motion.div>

      {invoices.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('subscription.invoices.title', 'Recent Invoices')}
          </h2>
          <div className="space-y-3">
            {invoices.slice(0, 5).map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{invoice.description}</p>
                  <p className="text-xs text-gray-500">{new Date(invoice.date).toLocaleDateString()}</p>
                </div>
                <span className={`text-sm font-medium ${invoice.status === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
                  ${invoice.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      </PageContainer>
    </div>
  );
}

export default SubscriptionPage;

