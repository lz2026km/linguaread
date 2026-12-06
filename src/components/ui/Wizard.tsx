import React, { useId, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import Button from './Button';

interface Step { id: string; title: string; titleZh?: string; content: React.ReactNode; }
interface WizardProps { steps: Step[]; onComplete?: (data: Record<string, unknown>) => void; }

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const baseId = useId();

  if (steps.length === 0) return null;

  const safeStep = Math.min(currentStep, steps.length - 1);
  const step = steps[safeStep];
  const isLast = safeStep === steps.length - 1;

  // This wizard is display-only: steps provide their own content and controls,
  // so there is no form data to collect. Keep the callback signature stable.
  const next = () => { if (isLast) { onComplete?.({}); } else setCurrentStep(safeStep + 1); };
  const prev = () => { if (safeStep > 0) setCurrentStep(safeStep - 1); };

  return (
    <div className="rounded-card border border-subtle bg-white shadow-e1 dark:bg-gray-800">
      <ol className="flex items-center overflow-x-auto border-b border-subtle p-4" aria-label="向导步骤">
        {steps.map((s, i) => {
          const completed = i < safeStep;
          const active = i === safeStep;
          return (
            <React.Fragment key={s.id}>
              <li className="flex flex-shrink-0 items-center gap-2" aria-current={active ? 'step' : undefined}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  completed
                    ? 'bg-green-600 text-white'
                    : active
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-text-muted dark:bg-gray-600'
                }`}>
                  {completed ? <><Check className="h-4 w-4" aria-hidden="true" /><span className="sr-only">已完成</span></> : i + 1}
                </div>
                <span
                  id={`${baseId}-step-${s.id}`}
                  className={`whitespace-nowrap text-sm ${active ? 'font-semibold text-indigo-600 dark:text-indigo-400' : 'text-text-muted'}`}
                >
                  {s.titleZh || s.title}
                </span>
              </li>
              {i < steps.length - 1 && <li aria-hidden="true" className="mx-2 h-px w-8 flex-shrink-0 bg-gray-300 dark:bg-gray-600" />}
            </React.Fragment>
          );
        })}
      </ol>
      <div
        id={`${baseId}-panel`}
        role="region"
        aria-labelledby={`${baseId}-step-${step.id}`}
        className="p-6"
      >
        {step.content}
      </div>
      <div className="flex items-center justify-between border-t border-subtle p-4">
        <Button variant="ghost" onClick={prev} disabled={safeStep === 0}>
          上一步
        </Button>
        <Button variant="primary" onClick={next} iconRight={<ChevronRight className="h-4 w-4" aria-hidden="true" />}>
          {isLast ? '完成' : '下一步'}
        </Button>
      </div>
    </div>
  );
};

export default Wizard;
