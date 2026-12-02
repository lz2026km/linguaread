import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useSubscription } from '../../context/useSubscription';
import Button from '../ui/Button';
import { Crown } from 'lucide-react';


interface UpgradeModalProps {
  children: React.ReactNode;
  feature?: string;
}

const TIER_FEATURES: Record<string, { tier: string; name: string }[]> = {
  'ai-translations': [{ tier: 'pro', name: 'Pro' }],
  'offline-reading': [{ tier: 'plus', name: 'Plus' }],
  'grammar-explanations': [{ tier: 'pro', name: 'Pro' }],
  'audio-pronunciation': [{ tier: 'pro', name: 'Pro' }],
  'custom-learning-paths': [{ tier: 'pro', name: 'Pro' }],
  'unlimited-articles': [{ tier: 'plus', name: 'Plus' }],
  'export-highlights': [{ tier: 'plus', name: 'Plus' }],
  'ai-tutor': [{ tier: 'max', name: 'Max' }],
  'team-workspace': [{ tier: 'max', name: 'Max' }],
};

export function UpgradeModal({ children, feature }: UpgradeModalProps) {
  const { t } = useTranslation();
  const { upgrade } = useSubscription();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const requiredTier = feature ? TIER_FEATURES[feature]?.[0] : null;

  const handleUpgrade = async () => {
    setIsLoading(true);
    try {
      await upgrade((requiredTier?.tier as 'plus' | 'pro' | 'max') || 'plus', 'monthly');
      setIsOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="cursor-pointer inline-block">
        {children}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-gray-800 rounded-card shadow-2xl p-6 max-w-sm w-full"
            >
              <Button variant="ghost"
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 text-text-muted hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>

              <div className="text-center">
                <Crown className="w-12 h-12 mb-3 mx-auto text-amber-500" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('upgrade.title', 'Upgrade Required')}
                </h3>
                <p className="text-text-muted mb-6">
                  {feature
                    ? t('upgrade.featureGated', 'This feature requires a {{tier}} plan', { tier: requiredTier?.name || 'paid' })
                    : t('upgrade.description', 'Upgrade to unlock premium features')}
                </p>
                <Button variant="ghost"
                  onClick={handleUpgrade}
                  disabled={isLoading}
                  className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50"
                >
                  {isLoading
                    ? t('upgrade.processing', 'Processing...')
                    : t('upgrade.upgradeNow', 'Upgrade Now')}
                </Button>
                <Button variant="ghost"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 text-sm text-text-muted hover:underline"
                >
                  {t('upgrade.notNow', 'Not now')}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

