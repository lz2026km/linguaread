import { motion } from "framer-motion";

interface TimelineStep {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  current?: boolean;
  icon?: React.ReactNode;
  date?: string;
}

interface ProgressTimelineProps {
  steps: TimelineStep[];
  orientation?: "vertical" | "horizontal";
  className?: string;
}

export function ProgressTimeline({
  steps,
  orientation = "vertical",
  className = "",
}: ProgressTimelineProps) {
  if (orientation === "horizontal") {
    return (
      <div className={`flex items-center gap-0 overflow-x-auto py-4 ${className}`}>
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  step.completed
                    ? "bg-indigo-500 border-indigo-500 text-white"
                    : step.current
                      ? "bg-white border-indigo-500 text-indigo-500"
                      : "bg-white border-gray-300 text-gray-400"
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {step.completed ? (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-sm font-bold">{index + 1}</span>
                )}
              </motion.div>
              <span className="mt-2 text-xs font-medium text-gray-700 dark:text-gray-300 text-center max-w-[80px]">
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <motion.div
                className={`h-0.5 w-16 mx-2 ${step.completed ? "bg-indigo-500" : "bg-gray-300 dark:bg-gray-600"}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: index * 0.1 + 0.05 }}
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
      <div className="space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="relative flex items-start gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="relative z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  step.completed
                    ? "bg-indigo-500 border-indigo-500 text-white"
                    : step.current
                      ? "bg-white border-indigo-500 text-indigo-500 ring-4 ring-indigo-100 dark:ring-indigo-900"
                      : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {step.completed ? (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                ) : step.icon ? (
                  <span className="text-lg">{step.icon}</span>
                ) : (
                  <span className="text-sm font-bold">{index + 1}</span>
                )}
              </div>
            </div>
            <div className="flex-1 pb-6">
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{step.title}</h4>
              {step.description && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{step.description}</p>
              )}
              {step.date && (
                <span className="mt-1 inline-block text-xs text-gray-400">{step.date}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
