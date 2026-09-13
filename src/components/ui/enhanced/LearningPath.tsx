import { useState } from "react";
import { motion } from "framer-motion";

interface LearningStep {
  id: string;
  title: string;
  description?: string;
  status: "completed" | "current" | "locked";
  progress?: number;
  icon?: React.ReactNode;
}

interface LearningPathProps {
  steps: LearningStep[];
  onStepClick?: (step: LearningStep) => void;
  className?: string;
}

export function LearningPath({ steps, onStepClick, className = "" }: LearningPathProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const completedCount = steps.filter((s) => s.status === "completed").length;
  const overallProgress = (completedCount / steps.length) * 100;

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Learning Path</h3>
        <span className="text-sm text-gray-500">{completedCount}/{steps.length} completed</span>
      </div>

      <div className="mb-6 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${overallProgress}%` }}
          transition={{ duration: 1 }}
        />
      </div>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = step.status === "completed";
            const isCurrent = step.status === "current";
            const isLocked = step.status === "locked";

            return (
              <motion.div
                key={step.id}
                className={`relative flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-colors ${
                  isCurrent
                    ? "bg-indigo-50 dark:bg-indigo-900/20"
                    : hoveredIndex === index
                      ? "bg-gray-50 dark:bg-gray-800/50"
                      : ""
                } ${isLocked ? "opacity-50 cursor-not-allowed" : ""}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => !isLocked && onStepClick?.(step)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isLocked ? 0.5 : 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!isLocked ? { x: 4 } : undefined}
              >
                <div className="relative z-10">
                  <motion.div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                      isCompleted
                        ? "bg-green-500 border-green-500 text-white"
                        : isCurrent
                          ? "bg-indigo-500 border-indigo-500 text-white"
                          : "bg-white border-gray-300 text-gray-400"
                    }`}
                    animate={isCurrent ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {isCompleted ? (
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    ) : step.icon ? (
                      <span className="text-xl">{step.icon}</span>
                    ) : isLocked ? (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                      </svg>
                    ) : (
                      <span className="text-lg font-bold">{index + 1}</span>
                    )}
                  </motion.div>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{step.title}</h4>
                  {step.description && (
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400 truncate">{step.description}</p>
                  )}
                  {step.progress !== undefined && (
                    <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-indigo-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${step.progress}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                    </div>
                  )}
                </div>

                <div className="text-xs text-gray-400">
                  {isCompleted ? "100%" : isCurrent ? `${step.progress || 0}%` : "0%"}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
