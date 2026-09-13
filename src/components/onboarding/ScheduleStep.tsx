import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface ScheduleStepProps {
  minutes: number;
  onChange: (minutes: number) => void;
}

const presets = [
  { minutes: 5, label: '5 min', desc: 'Quick daily check' },
  { minutes: 10, label: '10 min', desc: 'Light practice' },
  { minutes: 15, label: '15 min', desc: 'Recommended' },
  { minutes: 30, label: '30 min', desc: 'Serious study' },
  { minutes: 60, label: '60 min', desc: 'Intensive session' },
];

const ScheduleStep: React.FC<ScheduleStepProps> = ({ minutes, onChange }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center mb-2">
        Daily study time
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
        How much time can you dedicate each day?
      </p>
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
          <div className="text-center">
            <Clock size={20} className="text-indigo-600 mx-auto" />
            <span className="text-xl font-bold text-indigo-600">{minutes}</span>
            <span className="text-xs text-indigo-500 block">min</span>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {presets.map((preset) => (
          <motion.button
            key={preset.minutes}
            onClick={() => onChange(preset.minutes)}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
              minutes === preset.minutes
                ? 'bg-indigo-50 dark:bg-indigo-900/30 ring-2 ring-indigo-500'
                : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <span className="font-medium text-gray-800 dark:text-white">{preset.label}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{preset.desc}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default ScheduleStep;
