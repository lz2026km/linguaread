/**
 * Payment integration bridge.
 *
 * PricingPage/BillingPage are owned by another workstream. Mount this bridge
 * there (or on a gated route) to activate FeatureGate, PricingCard and
 * UpgradeModal.
 */
import React, { useState } from 'react';
import { FeatureGate } from './FeatureGate';
import { PricingCard } from './PricingCard';
import { UpgradeModal } from './UpgradeModal';
import { useTranslation } from 'react-i18next';
import type { SubscriptionTier } from '../../types/auth';

const PLANS: Array<{
  name: string;
  tier: SubscriptionTier;
  price: number;
  yearlyPrice?: number;
  features: string[];
  isPopular?: boolean;
}> = [
  { name: 'Free', tier: 'free', price: 0, features: ['Read articles', 'Basic vocabulary'] },
  { name: 'Plus', tier: 'plus', price: 9, yearlyPrice: 90, features: ['Offline reading', 'Unlimited reviews'], isPopular: true },
  { name: 'Pro', tier: 'pro', price: 19, yearlyPrice: 190, features: ['AI tutor', 'Speaking lab', 'Advanced analytics'] },
];

const PaymentBridge: React.FC = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<SubscriptionTier>('free');

  return (
    <section data-testid="payment-bridge" className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => (
          <PricingCard
            key={plan.tier}
            {...plan}
            isCurrent={selected === plan.tier}
            onSelect={setSelected}
          />
        ))}
      </div>
      <FeatureGate feature="offline-reading" fallback={<p className="text-sm text-text-muted">{t('payment.upgradeOffline', 'Upgrade to unlock offline reading.')}</p>}>
        <p className="text-sm">{t('payment.offlineAvailable', 'Offline reading is available on your plan.')}</p>
      </FeatureGate>
      <UpgradeModal feature="ai-tutor">
        <span className="inline-block px-4 py-2 text-sm rounded-control bg-indigo-600 text-white">
          {t('payment.unlockAiTutor', 'Unlock AI tutor')}
        </span>
      </UpgradeModal>
    </section>
  );
};

export default PaymentBridge;
