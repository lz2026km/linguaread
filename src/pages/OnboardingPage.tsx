import Button from '../components/ui/Button';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';
import TourEngine, { type TourStep } from '../services/onboarding/tourEngine';
import GoalStep from '../components/onboarding/GoalStep';
import LevelTestStep from '../components/onboarding/LevelTestStep';
import InterestsStep from '../components/onboarding/InterestsStep';
import ScheduleStep from '../components/onboarding/ScheduleStep';
import ReminderStep from '../components/onboarding/ReminderStep';
import ReadyStep from '../components/onboarding/ReadyStep';
import TourGuideLauncher from '../components/guides/TourGuideLauncher';
import TourGuideBridge from '../components/guides/TourGuideBridge';
import { saveOnboarding, type OnboardingData } from './onboardingStorage';

const TOTAL_STEPS = 6;

const ONBOARDING_TOUR_STEPS: TourStep[] = [
  {
    id: 'onboarding-tour-progress',
    target: '[data-tour="onboarding-progress"]',
    title: '步骤进度',
    content: '这里显示当前完成的步骤，完成全部 6 步即可开始学习。',
    placement: 'bottom',
  },
  {
    id: 'onboarding-tour-content',
    target: '[data-tour="onboarding-content"]',
    title: '填写学习偏好',
    content: '在这里选择学习目标、测试水平、兴趣方向和每日学习时长。',
    placement: 'bottom',
  },
  {
    id: 'onboarding-tour-next',
    target: '[data-tour="onboarding-next"]',
    title: '继续下一步',
    content: '点击“下一步”继续，也可以随时使用右上角“Skip”跳过。',
    placement: 'top',
  },
];

const OnboardingPage: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [tourActive, setTourActive] = useState(false);
  const tourRef = useRef<TourEngine | null>(null);
  const tourButtonsCleanupRef = useRef<(() => void) | null>(null);

  const cleanupTourButtons = () => {
    tourButtonsCleanupRef.current?.();
    tourButtonsCleanupRef.current = null;
  };
  const [data, setData] = useState<OnboardingData>({
    goal: '',
    level: '',
    interests: [],
    dailyMinutes: 15,
    notifications: false,
  });

  const handleStartTour = () => {
    try {
      cleanupTourButtons();
      tourRef.current?.skip();
      const engine = new TourEngine({
        steps: ONBOARDING_TOUR_STEPS,
        onComplete: () => {
          cleanupTourButtons();
          setTourActive(false);
        },
        onSkip: () => {
          cleanupTourButtons();
          setTourActive(false);
        },
        onStepChange: () => {
          // TourEngine re-renders the tooltip on every step. Detach the
          // previous step's listeners before attaching new ones so repeated
          // steps/starts cannot stack duplicate handlers.
          cleanupTourButtons();
          const timeout = window.setTimeout(() => {
            const tooltip = document.querySelector('.tour-tooltip');
            if (!tooltip) return;

            const nextButton = tooltip.querySelector('.tour-next');
            const prevButton = tooltip.querySelector('.tour-prev');
            const skipButton = tooltip.querySelector('.tour-skip');
            const onNext = () => engine.next();
            const onPrev = () => engine.prev();
            const onSkip = () => engine.skip();

            nextButton?.addEventListener('click', onNext);
            prevButton?.addEventListener('click', onPrev);
            skipButton?.addEventListener('click', onSkip);

            tourButtonsCleanupRef.current = () => {
              window.clearTimeout(timeout);
              nextButton?.removeEventListener('click', onNext);
              prevButton?.removeEventListener('click', onPrev);
              skipButton?.removeEventListener('click', onSkip);
            };
          }, 0);
        },
      });
      tourRef.current = engine;
      engine.start();
      setTourActive(true);
    } catch {
      setTourActive(false);
    }
  };

  useEffect(() => {
    return () => {
      cleanupTourButtons();
      try {
        tourRef.current?.skip();
      } catch {
        // ignore
      }
      tourRef.current = null;
    };
  }, []);

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      saveOnboarding(data);
      onComplete?.();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSkip = () => {
    saveOnboarding(data);
    onComplete?.();
  };

  const updateData = (partial: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  };

  const canProceed = () => {
    switch (step) {
      case 1: return data.goal !== '';
      case 2: return data.level !== '';
      case 3: return data.interests.length > 0;
      case 4: return data.dailyMinutes > 0;
      default: return true;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1: return <GoalStep selected={data.goal} onSelect={(g) => updateData({ goal: g })} />;
      case 2: return <LevelTestStep selected={data.level} onSelect={(l) => updateData({ level: l })} />;
      case 3: return <InterestsStep selected={data.interests} onToggle={(i) => {
        const next = data.interests.includes(i)
          ? data.interests.filter((x) => x !== i)
          : [...data.interests, i];
        updateData({ interests: next });
      }} />;
      case 4: return <ScheduleStep minutes={data.dailyMinutes} onChange={(m) => updateData({ dailyMinutes: m })} />;
      case 5: return <ReminderStep enabled={data.notifications} onChange={(n) => updateData({ notifications: n })} />;
      case 6: return <ReadyStep />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <TourGuideBridge />

      {/* 新手引导 / 跳过 */}
      <div className="flex items-center justify-between p-4">
        <Button variant="soft" size="sm"
          onClick={handleStartTour}
          disabled={tourActive}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            tourActive
              ? 'bg-indigo-100 text-indigo-400 dark:bg-indigo-900/30 dark:text-indigo-300 cursor-not-allowed'
              : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
          }`}
        >
          <Compass size={14} />
          {tourActive ? '导览进行中' : '开始导览'}
        </Button>
        {step < TOTAL_STEPS && (
          <Button variant="ghost" size="sm"
            onClick={handleSkip}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-gray-200"
          >
            Skip <X size={14} />
          </Button>
        )}
      </div>

      {/* Progress dots */}
      <div data-tour="onboarding-progress" className="flex justify-center gap-2 mb-8 px-4">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i + 1 <= step
                ? 'bg-indigo-600 w-8'
                : 'bg-gray-300 dark:bg-gray-600 w-4'
            }`}
          />
        ))}
      </div>

      {/* Step content */}
      <div data-tour="onboarding-content" className="max-w-md xl:max-w-lg mx-auto px-4 xl:px-6 min-h-[400px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-md xl:max-w-lg mx-auto flex gap-3">
          {step > 1 && (
            <Button variant="ghost" size="sm"
              onClick={handleBack}
              className="flex items-center gap-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <ArrowLeft size={18} /> Back
            </Button>
          )}
          <motion.button
            data-tour="onboarding-next"
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
              canProceed()
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
                : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-300 cursor-not-allowed'
            }`}
            whileTap={canProceed() ? { scale: 0.98 } : undefined}
          >
            {step === TOTAL_STEPS ? 'Get Started' : 'Next'}
            {step < TOTAL_STEPS && <ArrowRight size={18} />}
          </motion.button>
        </div>
      </div>
      <div className="flex justify-center pb-8">
        <TourGuideLauncher autoStart={false} />
      </div>
    </div>
  );
};

export default OnboardingPage;
