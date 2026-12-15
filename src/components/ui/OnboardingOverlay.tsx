import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { safeGet, safeSet } from '../../utils/storage';
import Button from './Button';
import { useTranslation } from 'react-i18next';


interface Step {
  id: string;
  title: string;
  description: string;
  target: string;
}

const STEPS: Step[] = [
  { id: 'welcome', title: 'Welcome', description: 'This is the header where you can search and access settings.', target: '[data-onboard="header"]' },
  { id: 'navigation', title: 'Navigation', description: 'Use the bottom nav to switch between Home, Library, and Profile.', target: '[data-onboard="bottomnav"]' },
  { id: 'level', title: 'Your Level', description: 'Your current reading level is displayed here.', target: '[data-onboard="levelcard"]' },
  { id: 'articles', title: 'Articles', description: 'Tap an article to start reading and learning.', target: '[data-onboard="articlecard"]' },
  { id: 'settings', title: 'Settings', description: 'Access settings to customize your experience.', target: '[data-onboard="settings"]' },
];

const STORAGE_KEY = 'linguaread_onboarding_complete';

function getRect(selector: string): DOMRect | null {
  const el = document.querySelector(selector);
  return el ? el.getBoundingClientRect() : null;
}

const OnboardingOverlay: React.FC = () => {
  const { t } = useTranslation();
  const titleId = React.useId();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!safeGet(STORAGE_KEY, null)) setVisible(true);
  }, []);

  const updatePosition = useCallback(() => {
    setTargetRect(getRect(STEPS[step].target));
  }, [step]);

  useEffect(() => {
    if (!visible) return;
    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [visible, updatePosition]);

  const complete = () => {
    safeSet(STORAGE_KEY, '1');
    setVisible(false);
  };

  if (!visible) return null;

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const top = targetRect ? targetRect.top + targetRect.height + 12 : 200;
  // Keep the 288px-wide popover fully inside the viewport. The framer-motion
  // transform overrides Tailwind's -translate-x-1/2, so `left` is the popover's
  // left edge, not its centre.
  const popoverWidth = Math.min(288, window.innerWidth - 16);
  const left = Math.min(
    Math.max(
      targetRect ? targetRect.left + targetRect.width / 2 - popoverWidth / 2 : (window.innerWidth - popoverWidth) / 2,
      8
    ),
    Math.max(8, window.innerWidth - popoverWidth - 8)
  );

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/50" onClick={complete} aria-hidden="true" />
      {targetRect && (
        <div
          className="absolute rounded-lg ring-2 ring-indigo-500 bg-transparent pointer-events-none"
          style={{ top: targetRect.top - 4, left: targetRect.left - 4, width: targetRect.width + 8, height: targetRect.height + 8 }}
        />
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-labelledby={titleId}
          className="absolute z-10 w-72 max-w-[calc(100vw-2rem)] rounded-control bg-white p-4 shadow-xl dark:bg-gray-800"
          style={{ top, left }}
        >
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-white dark:bg-gray-800" aria-hidden="true" />
          <div className="flex items-center justify-between mb-2">
            <h3 id={titleId} className="font-semibold text-gray-900 dark:text-gray-100">
              {t(`onboarding.overlay.${current.id}.title`, current.title)}
            </h3>
            <Button variant="ghost" onClick={complete} aria-label="关闭引导" className="text-text-muted hover:text-gray-600"><X size={16} aria-hidden="true" /></Button>
          </div>
          <p className="text-sm text-gray-600 dark:text-text-muted mb-4">
            {t(`onboarding.overlay.${current.id}.description`, current.description)}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted">{step + 1}/{STEPS.length}</span>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={complete} className="text-sm text-text-muted hover:text-gray-700 dark:text-text-muted">{t('common.skip', 'Skip')}</Button>
              <Button variant="primary"
                onClick={() => (isLast ? complete() : setStep((s) => s + 1))}
                className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors"
              >
                {isLast ? t('common.done', 'Done') : t('common.next', 'Next')}
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default OnboardingOverlay;
