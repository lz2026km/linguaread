import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CreditCard, FileText, Plus } from 'lucide-react';
import Header from '../components/Header';
import PaymentBridge from '../components/payment/PaymentBridge';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { useSubscription } from '../context/useSubscription';
import { stripeService } from '../services/payment/stripeService';
import BackButton from '../components/ui/BackButton';

export function BillingPage() {
  const { t } = useTranslation();
  const { paymentMethods, addPaymentMethod, removePaymentMethod, setDefaultPaymentMethod, invoices, isLoading } = useSubscription();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCard, setNewCard] = useState({ last4: '', type: 'visa' as const, expiryMonth: 1, expiryYear: 2027 });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAdd = async () => {
    if (!newCard.last4) return;
    setIsProcessing(true);
    setStatusMessage(null);
    try {
      const method = await addPaymentMethod({ ...newCard, isDefault: paymentMethods.length === 0 });
      setShowAddForm(false);
      setNewCard({ last4: '', type: 'visa', expiryMonth: 1, expiryYear: 2027 });
      setStatusMessage(`已添加支付方式 •••• ${method.last4}`);
    } catch {
      setStatusMessage('添加支付方式失败，请稍后重试');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemove = async (id: string) => {
    setStatusMessage(null);
    try {
      await removePaymentMethod(id);
      setStatusMessage('已移除该支付方式');
    } catch {
      setStatusMessage('移除支付方式失败，请稍后重试');
    }
  };

  const handleSetDefault = async (id: string) => {
    setStatusMessage(null);
    try {
      await setDefaultPaymentMethod(id);
      setStatusMessage('已设为默认支付方式');
    } catch {
      setStatusMessage('设置默认支付方式失败，请稍后重试');
    }
  };

  const handleTestCheckout = async () => {
    setIsProcessing(true);
    setStatusMessage(null);
    try {
      const intent = await stripeService.createPaymentIntent(9.99, 'USD');
      const result = await stripeService.confirmPayment(intent.clientSecret);
      if (result.status === 'succeeded') {
        setStatusMessage('沙箱支付验证成功，未产生真实扣款');
      } else {
        setStatusMessage('沙箱支付验证失败，请重试');
      }
    } catch {
      setStatusMessage('支付服务暂不可用，请稍后重试');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header showBack title={t('billing.pageTitle', '账单')} />
      <PaymentBridge />
      <PageContainer width="default" className="!max-w-3xl xl:!max-w-5xl 2xl:!max-w-6xl !pt-6 space-y-6">
        <div className="mb-2">
          <BackButton fallback="/subscription" />
        </div>
        <PageHeader
          title={t('billing.title', 'Billing & Payments')}
          subtitle={t('billing.subtitle', '管理支付方式与账单记录')}
          icon={<CreditCard />}
        />
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          沙箱模拟：支付与账单数据仅用于本地演示，不会产生真实扣款
        </p>

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300"
        >
          {statusMessage}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {t('billing.paymentMethods', 'Payment Methods')}
          </h2>
          <div className="flex items-center gap-3">
            {paymentMethods.length > 0 && (
              <Button
                onClick={handleTestCheckout}
                disabled={isProcessing}
                variant="ghost"
                size="sm"
                className="!text-emerald-600 dark:!text-emerald-400"
              >
                {t('billing.testPayment', '模拟支付测试')}
              </Button>
            )}
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              variant="soft"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
            >
              {t('billing.addNew', 'Add New')}
            </Button>
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-300 mb-4">
          {t('billing.sandboxHint', 'Stripe 沙箱模式：可模拟支付验证，配置密钥后启用真实支付')}
        </p>

        {showAddForm && (
          <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-3">
            <input
              type="text"
              placeholder={t('billing.cardNumberPlaceholder', 'Card number (last 4 digits)')}
              maxLength={4}
              value={newCard.last4}
              onChange={(e) => setNewCard({ ...newCard, last4: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
            <div className="flex gap-2">
              <select
                value={newCard.expiryMonth}
                onChange={(e) => setNewCard({ ...newCard, expiryMonth: Number(e.target.value) })}
                className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, '0')}</option>
                ))}
              </select>
              <select
                value={newCard.expiryYear}
                onChange={(e) => setNewCard({ ...newCard, expiryYear: Number(e.target.value) })}
                className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={2026 + i} value={2026 + i}>{2026 + i}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={handleAdd} disabled={isLoading || isProcessing || !newCard.last4} size="sm">
                {t('common.save', 'Save')}
              </Button>
              <Button onClick={() => setShowAddForm(false)} variant="outline" size="sm">
                {t('common.cancel', 'Cancel')}
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {isLoading ? (
            <div className="space-y-3" aria-busy="true">
              {[0, 1].map((i) => <Skeleton key={`payment-skeleton-${i}`} className="h-16 w-full rounded-xl" />)}
            </div>
          ) : paymentMethods.length === 0 ? (
            <EmptyState
              size="sm"
              icon={<CreditCard />}
              title={t('billing.noMethods', 'No payment methods added yet')}
              description={t('billing.noMethodsHint', '添加支付方式以管理订阅')}
              action={{ label: t('billing.addNew', 'Add New'), onClick: () => setShowAddForm(true) }}
            />
          ) : (
            paymentMethods.map((method) => (
              <div key={method.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-6 bg-indigo-100 dark:bg-indigo-900 rounded flex items-center justify-center text-xs font-bold text-indigo-600">
                    {method.type.toUpperCase().slice(0, 4)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      •••• {method.last4}
                    </p>
                    <p className="text-xs text-gray-500">
                      {String(method.expiryMonth).padStart(2, '0')}/{method.expiryYear}
                    </p>
                  </div>
                  {method.isDefault && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{t('billing.defaultBadge', 'Default')}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  {!method.isDefault && (
                    <Button onClick={() => handleSetDefault(method.id)} variant="ghost" size="xs">
                      {t('billing.setDefault', 'Set Default')}
                    </Button>
                  )}
                  <Button onClick={() => handleRemove(method.id)} variant="ghost" size="xs" className="!text-red-600 dark:!text-red-400">
                    {t('billing.remove', 'Remove')}
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
      >
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          {t('billing.invoices', 'Invoice History')}
        </h2>
        {invoices.length === 0 ? (
          <EmptyState size="sm" icon={<FileText />} title={t('billing.noInvoices', 'No invoices yet')} description={t('billing.noInvoicesHint', '订阅后账单会显示在这里')} />
        ) : (
          <div className="space-y-2">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{invoice.description}</p>
                  <p className="text-xs text-gray-500">{new Date(invoice.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">${invoice.amount.toFixed(2)}</p>
                  <p className={`text-xs ${invoice.status === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
                    {invoice.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
      </PageContainer>
    </div>
  );
}

export default BillingPage;

