import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import Button from './Button';


interface Step { id: string; title: string; titleZh?: string; content: React.ReactNode; }
interface WizardProps { steps: Step[]; onComplete?: (data: Record<string, unknown>) => void; }

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const isLast = currentStep === steps.length - 1;

  // This wizard is display-only: steps provide their own content and controls,
  // so there is no form data to collect. Keep the callback signature stable.
  const next = () => { if (isLast) { onComplete?.({}); } else setCurrentStep(currentStep + 1); };
  const prev = () => { if (currentStep > 0) setCurrentStep(currentStep - 1); };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-card shadow-e1 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center p-4 border-b border-gray-100 dark:border-gray-700 overflow-x-auto">
        {steps.map((step, i) => (
          <React.Fragment key={step.id}>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i < currentStep ? 'bg-green-500 text-white' : i === currentStep ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-600 text-text-muted'}`}>
                {i < currentStep ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-sm whitespace-nowrap ${i === currentStep ? 'font-semibold text-indigo-600' : 'text-text-muted'}`}>{step.titleZh || step.title}</span>
            </div>
            {i < steps.length - 1 && <div className="w-8 h-px bg-gray-300 dark:bg-gray-600 mx-2 flex-shrink-0" />}
          </React.Fragment>
        ))}
      </div>
      <div className="p-6">{steps[currentStep].content}</div>
      <div className="flex items-center justify-between p-4 border-t border-gray-100 dark:border-gray-700">
        <Button variant="ghost" onClick={prev} disabled={currentStep === 0} className="px-4 py-2 text-sm text-gray-600 dark:text-text-muted disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">上一步</Button>
        <Button variant="ghost" onClick={next} className="flex items-center gap-1 px-6 py-2 bg-indigo-600 text-white dark:text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
          {isLast ? '完成' : '下一步'} <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default Wizard;