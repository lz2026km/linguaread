import React from 'react';
import { Check } from 'lucide-react';

interface ProgressStepsProps {
  steps: string[];
  currentStep: number;
  darkMode?: boolean;
}

const ProgressSteps: React.FC<ProgressStepsProps> = ({ steps, currentStep, darkMode = false }) => {
  return (
    <div className="flex items-center w-full">
      {steps.map((label, i) => {
        const completed = i < currentStep;
        const active = i === currentStep;
        return (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                  completed
                    ? 'bg-indigo-600 text-white'
                    : active
                      ? `border-2 border-indigo-600 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`
                      : `border-2 ${darkMode ? 'border-gray-600 text-text-muted' : 'border-gray-300 text-text-muted'}`
                }`}
              >
                {completed ? <Check size={16} /> : i + 1}
              </div>
              <span
                className={`mt-1.5 text-xs whitespace-nowrap ${
                  active ? (darkMode ? 'text-gray-100' : 'text-gray-900') : darkMode ? 'text-text-muted' : 'text-text-muted'
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-1 mb-5 ${
                  completed ? 'bg-indigo-600' : darkMode ? 'bg-gray-700' : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ProgressSteps;
