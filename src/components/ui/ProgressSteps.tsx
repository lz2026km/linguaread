import React from 'react';
import { Check } from 'lucide-react';

interface ProgressStepsProps {
  steps: string[];
  currentStep: number;
  /** @deprecated The app already scopes dark styles with the `.dark` class.
   *  Kept for backwards compatibility; it only widens dark variants locally. */
  darkMode?: boolean;
}

const ProgressSteps: React.FC<ProgressStepsProps> = ({ steps, currentStep, darkMode = false }) => {
  const safeStep = Math.min(Math.max(currentStep, 0), Math.max(steps.length - 1, 0));

  return (
    <div className={darkMode ? 'dark' : ''}>
      <ol className="flex w-full items-center" aria-label="步骤">
        {steps.map((label, i) => {
          const completed = i < safeStep;
          const active = i === safeStep;
          return (
            <React.Fragment key={i}>
              <li
                className="flex flex-col items-center"
                aria-current={active ? 'step' : undefined}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-all duration-base ${
                    completed
                      ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-glow'
                      : active
                        ? 'border-2 border-violet-500 bg-violet-50 text-violet-600 shadow-e1 ring-4 ring-violet-500/10 dark:bg-violet-900/30 dark:text-violet-300'
                        : 'border-2 border-gray-300 text-text-muted dark:border-gray-600'
                  }`}
                >
                  {completed ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span className="sr-only">已完成</span>
                    </>
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className={`mt-1.5 whitespace-nowrap text-xs ${
                    active
                      ? 'font-medium text-text-primary'
                      : 'text-text-muted'
                  }`}
                >
                  {label}
                </span>
              </li>
              {i < steps.length - 1 && (
                <li
                  aria-hidden="true"
                  className={`mx-1 mb-5 h-0.5 flex-1 rounded-full ${
                    completed ? 'bg-gradient-to-r from-indigo-500 to-violet-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </div>
  );
};

export default ProgressSteps;
