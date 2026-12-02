import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { SubscriptionTier } from '../../types/auth';
import Button from '../ui/Button';


interface PricingCardProps {
  name: string;
  tier: SubscriptionTier;
  price: number;
  yearlyPrice?: number;
  features: string[];
  isPopular?: boolean;
  isCurrent?: boolean;
  isLoading?: boolean;
  onSelect: (tier: SubscriptionTier) => void;
}

export function PricingCard({
  name,
  tier,
  price,
  features,
  isPopular = false,
  isCurrent = false,
  isLoading = false,
  onSelect,
}: PricingCardProps) {
  const { t } = useTranslation();

  const tierColors: Record<SubscriptionTier, string> = {
    free: 'from-gray-400 to-gray-500',
    plus: 'from-indigo-500 to-indigo-600',
    pro: 'from-violet-500 to-violet-600',
    max: 'from-amber-500 to-orange-600',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative bg-white dark:bg-gray-800 rounded-card shadow-xl p-6 flex flex-col ${
        isPopular ? 'ring-2 ring-violet-500' : ''
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-violet-600 text-white px-3 py-1 rounded-full text-xs font-medium">
            {t('pricing.mostPopular', 'Most Popular')}
          </span>
        </div>
      )}

      <div className={`h-1.5 rounded-full bg-gradient-to-r ${tierColors[tier]} mb-4`} />
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{name}</h3>
      <div className="mb-4">
        <span className="text-3xl font-bold text-gray-900 dark:text-white">${price.toFixed(2)}</span>
        <span className="text-text-muted">/{t('pricing.month', 'mo')}</span>
      </div>

      <ul className="space-y-2 mb-6 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-gray-600 dark:text-text-muted">
            <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <Button variant="ghost"
        onClick={() => onSelect(tier)}
        disabled={isLoading || isCurrent}
        className={`w-full py-2.5 rounded-lg font-medium transition text-sm ${
          isCurrent
            ? 'bg-gray-100 dark:bg-gray-700 text-text-muted cursor-default'
            : isPopular
            ? 'bg-violet-600 text-white hover:bg-violet-700'
            : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90'
        } disabled:opacity-50`}
      >
        {isCurrent
          ? t('pricing.currentPlan', 'Current Plan')
          : t('pricing.select', 'Select Plan')}
      </Button>
    </motion.div>
  );
}
