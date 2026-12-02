import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Globe, BookOpen } from 'lucide-react';

interface GoalStepProps {
  selected: string;
  onSelect: (goal: string) => void;
}

const goals = [
  { id: 'travel', label: 'Travel', desc: 'Communicate while traveling abroad', icon: Globe, color: 'from-indigo-400 to-cyan-500' },
  { id: 'career', label: 'Career', desc: 'Boost your professional English', icon: Briefcase, color: 'from-violet-400 to-violet-500' },
  { id: 'study', label: 'Study', desc: 'Prepare for exams and academic goals', icon: GraduationCap, color: 'from-green-400 to-emerald-500' },
  { id: 'hobby', label: 'Hobby', desc: 'Learn for fun and personal growth', icon: BookOpen, color: 'from-amber-400 to-orange-500' },
];

const GoalStep: React.FC<GoalStepProps> = ({ selected, onSelect }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center mb-2">
        What&apos;s your goal?
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
        Choose the main reason you&apos;re learning English.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {goals.map((goal, i) => (
          <motion.button
            key={goal.id}
            onClick={() => onSelect(goal.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative p-4 rounded-2xl text-left transition-all ${
              selected === goal.id
                ? 'ring-2 ring-indigo-500 bg-indigo-50 dark:bg-indigo-900/30'
                : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${goal.color} flex items-center justify-center mb-3`}>
              <goal.icon size={20} className="text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-white">{goal.label}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{goal.desc}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default GoalStep;
