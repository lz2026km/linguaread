import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { safeGet, safeSet } from '../../utils/storage';
import { defaultSteps, TOUR_KEY, type TourStep } from './tourSteps';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';
import EmojiIcon from '../ui/EmojiIcon';


interface TourGuideProps {
  steps?: TourStep[];
  onComplete?: () => void;
  onSkip?: () => void;
  autoStart?: boolean;
}

export default function TourGuide({ steps = defaultSteps, onComplete, onSkip, autoStart = true }: TourGuideProps) {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (autoStart) {
      const completed = safeGet<string>(TOUR_KEY, '');
      if (!completed) {
        const timer = setTimeout(() => setIsActive(true), 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [autoStart]);

  const handleComplete = useCallback(() => {
    safeSet(TOUR_KEY, 'true');
    setIsActive(false);
    onComplete?.();
  }, [onComplete]);

  const handleNext = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleComplete();
    }
  }, [currentStep, steps.length, handleComplete]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const handleSkip = () => {
    safeSet(TOUR_KEY, 'true');
    setIsActive(false);
    onSkip?.();
  };

  if (!isActive) return null;

  const step = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="功能引导">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleSkip} aria-hidden="true" />

        <motion.div
          key={step.id}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md"
        >
          <div className="bg-gray-900 rounded-card border border-white/10 shadow-2xl overflow-hidden mx-4">
            <div className="h-1 bg-gray-800">
              <motion.div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-text-muted font-medium">Step {currentStep + 1} of {steps.length}</span>
                <Button aria-label="关闭引导" variant="ghost" onClick={handleSkip} className="text-text-muted hover:text-white transition-colors"><X className="w-5 h-5" /></Button>
              </div>

              <div className="text-center mb-6">
                <EmojiIcon emoji={step.icon || '✨'} size={40} className="mb-3 mx-auto" />
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                {step.titleZh && <p className="text-sm text-text-muted">{step.titleZh}</p>}
              </div>

              <p className="text-text-muted text-center leading-relaxed mb-2">{step.content}</p>
              {step.contentZh && <p className="text-text-muted text-sm text-center mb-4">{step.contentZh}</p>}

              <div className="flex items-center gap-2 mt-6">
                {currentStep > 0 && (
                  <Button variant="ghost" onClick={handlePrev} className="flex items-center gap-1 px-4 py-2 text-text-muted hover:text-white transition-colors text-sm">
                    <ChevronLeft className="w-4 h-4" /> {t('miscUi.tourBack', 'Back')}
                  </Button>
                )}
                <div className="flex-1" />
                <Button variant="ghost" onClick={handleSkip} className="px-4 py-2 text-text-muted hover:text-white transition-colors text-sm">{t('miscUi.tourSkip', 'Skip Tour')}</Button>
                <Button variant="ghost" onClick={handleNext} className="flex items-center gap-1 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white dark:text-white rounded-control text-sm font-medium transition-colors">
                  {currentStep === steps.length - 1 ? t('miscUi.tourFinish', 'Finish') : t('miscUi.tourNext', 'Next')} <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
