import Button from '../components/ui/Button';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import PaymentBridge from '../components/payment/PaymentBridge';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useSubscription } from '../context/useSubscription';
import { useAuth } from '../context/useAuth';
import { SubscriptionTier } from '../types/auth';
import { stripeService } from '../services/payment/stripeService';

const PLANS = [
  {
    tier: 'plus' as SubscriptionTier,
    name: 'Plus',
    monthlyPrice: 9.99,
    yearlyPrice: 95.88,
    color: 'from-indigo-500 to-indigo-600',
    features: [
      'Unlimited articles per day',
      'Advanced vocabulary tools',
      'Offline reading mode',
      'Export highlights',
      'Priority support',
    ],
    articleLimit: null,
  },
  {
    tier: 'pro' as SubscriptionTier,
    name: 'Pro',
    monthlyPrice: 19.99,
    yearlyPrice: 191.88,
    color: 'from-violet-500 to-violet-600',
    popular: true,
    features: [
      'Everything in Plus',
      'AI-powered translations',
      'Custom learning paths',
      'Grammar explanations',
      'Audio pronunciation',
      'API access',
    ],
    articleLimit: null,
  },
  {
    tier: 'max' as SubscriptionTier,
    name: 'Max',
    monthlyPrice: 29.99,
    yearlyPrice: 287.88,
    color: 'from-amber-500 to-orange-600',
    features: [
      'Everything in Pro',
      'Unlimited AI tutor',
      'Custom article creation',
      'Team workspace',
      'Advanced analytics',
      'White-label options',
    ],
    articleLimit: null,
  },
];

const FAQ = [
  { q: 'Can I change plans anytime?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately.' },
  { q: 'Is there a free trial?', a: 'All paid plans come with a 14-day free trial. No credit card required.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and Apple Pay.' },
  { q: 'Can I cancel my subscription?', a: 'Yes, you can cancel anytime. Your access continues until the end of the billing period.' },
  { q: 'Do you offer refunds?', a: 'We offer a 30-day money-back guarantee for all new subscriptions.' },
];

export function PricingPage() {
  const { t } = useTranslation();
  const { user, loginAsGuest } = useAuth();
  const { upgrade, subscription, isLoading } = useSubscription();
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [checkoutStatus, setCheckoutStatus] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpgrade = async (tier: SubscriptionTier) => {
    if (isProcessing) return;
    if (!user) loginAsGuest();

    const plan = PLANS.find((item) => item.tier === tier);
    const amount = isYearly ? plan?.yearlyPrice ?? 0 : plan?.monthlyPrice ?? 0;

    setIsProcessing(true);
    setCheckoutStatus(null);
    try {
      const intent = await stripeService.createPaymentIntent(amount, 'USD');
      const result = await stripeService.confirmPayment(intent.clientSecret);
      if (result.status !== 'succeeded') {
        setCheckoutStatus('支付未完成，请重试');
        return;
      }
      await upgrade(tier, isYearly ? 'yearly' : 'monthly');
      setCheckoutStatus(
        `已开通 ${plan?.name ?? tier} 套餐（沙箱模拟支付，未产生真实扣款）`
      );
    } catch {
      setCheckoutStatus('支付服务暂不可用，请稍后重试');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header showBack title={t('pricing.pageTitle', '价格方案')} />
      <PaymentBridge />
      <PageContainer width="wide">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <PageHeader
            title={t('pricing.title', 'Simple, transparent pricing')}
            subtitle={t('pricing.subtitle', 'Choose the plan that fits your learning goals')}
            icon={<Crown className="w-5 h-5" />}
          />
          <p className="mt-3 text-center text-xs font-medium text-amber-700 dark:text-amber-300">
            沙箱模拟结账：不会产生真实扣款
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-full p-1 shadow-lg flex">
            <Button
              variant={!isYearly ? 'primary' : 'ghost'}
              onClick={() => setIsYearly(false)}
              className="px-6 py-2 rounded-full text-sm font-medium transition"
            >
              {t('pricing.monthly', 'Monthly')}
            </Button>
            <Button
              variant={isYearly ? 'primary' : 'ghost'}
              onClick={() => setIsYearly(true)}
              className="px-6 py-2 rounded-full text-sm font-medium transition"
            >
              {t('pricing.yearly', 'Yearly')}
              <span className="ml-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                -20%
              </span>
            </Button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 dark:text-gray-300 mb-4">
          当前为沙箱模拟支付模式，仅演示结账流程，不会产生真实扣款
        </p>

        {checkoutStatus && (
          <div
            role="status"
            className="max-w-xl mx-auto mb-8 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center text-sm text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300 xl:max-w-5xl 2xl:max-w-[1400px]"
          >
            {checkoutStatus}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {PLANS.map((plan, index) => {
            const price = isYearly ? plan.yearlyPrice / 12 : plan.monthlyPrice;
            const isCurrentPlan = subscription?.tier === plan.tier;

            return (
              <motion.div
                key={plan.tier}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 ${
                  plan.popular ? 'ring-2 ring-violet-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-violet-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      {t('pricing.mostPopular', 'Most Popular')}
                    </span>
                  </div>
                )}
                <div className={`h-2 rounded-full bg-gradient-to-r ${plan.color} mb-6`} />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">${price.toFixed(2)}</span>
                  <span className="text-gray-500 dark:text-gray-300">/{t('pricing.month', 'mo')}</span>
                  {isYearly && (
                    <p className="text-sm text-green-600 mt-1">
                      ${plan.yearlyPrice.toFixed(2)} {t('pricing.perYear', 'per year')}
                    </p>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="ghost"
                  onClick={() => handleUpgrade(plan.tier)}
                  disabled={isLoading || isProcessing || isCurrentPlan}
                  className={`w-full py-3 rounded-lg font-medium transition ${
                    isCurrentPlan
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                      : plan.popular
                      ? 'bg-violet-600 text-white hover:bg-violet-700'
                      : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90'
                  } disabled:opacity-50`}
                >
                  {isCurrentPlan
                    ? t('pricing.currentPlan', 'Current Plan')
                    : isProcessing
                      ? '处理中...'
                      : t('pricing.getStarted', 'Get Started')}
                </Button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            {t('pricing.faq.title', 'Frequently Asked Questions')}
          </h2>
          <div className="space-y-4">
            {FAQ.map((item, index) => (
              <div key={item.q} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <Button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                  variant="ghost"
                  className="w-full h-auto px-6 py-4 justify-between rounded-xl"
                  iconRight={<ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />}
                >
                  <span className="font-medium text-gray-900 dark:text-white">{item.q}</span>
                </Button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-4 text-gray-600 dark:text-gray-300">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </PageContainer>
    </div>
  );
}

export default PricingPage;


