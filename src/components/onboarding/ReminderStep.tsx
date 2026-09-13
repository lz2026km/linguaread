import React from 'react';
import { motion } from 'framer-motion';
import { Bell, BellOff } from 'lucide-react';

interface ReminderStepProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

const ReminderStep: React.FC<ReminderStepProps> = ({ enabled, onChange }) => {
  const handleToggle = async () => {
    if (!enabled) {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          onChange(true);
        }
      } else {
        onChange(true);
      }
    } else {
      onChange(false);
    }
  };

  return (
    <div className="text-center">
      <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mx-auto mb-6">
        {enabled ? (
          <Bell size={32} className="text-indigo-600" />
        ) : (
          <BellOff size={32} className="text-gray-400" />
        )}
      </div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
        Daily reminders
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        We&apos;ll remind you to practice every day. Consistency is key!
      </p>
      <motion.button
        onClick={handleToggle}
        className={`w-full max-w-xs mx-auto flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
          enabled
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
        }`}
        whileTap={{ scale: 0.98 }}
      >
        {enabled ? 'Reminders enabled ✓' : 'Enable reminders'}
      </motion.button>
      <p className="text-xs text-gray-400 mt-4">
        You can change this later in settings.
      </p>
    </div>
  );
};

export default ReminderStep;
