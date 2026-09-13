import React from 'react';
import { motion } from 'framer-motion';

interface InterestsStepProps {
  selected: string[];
  onToggle: (interest: string) => void;
}

const interests = [
  { id: 'technology', label: 'Technology', emoji: '💻' },
  { id: 'science', label: 'Science', emoji: '🔬' },
  { id: 'literature', label: 'Literature', emoji: '📚' },
  { id: 'news', label: 'News', emoji: '📰' },
  { id: 'sports', label: 'Sports', emoji: '⚽' },
  { id: 'music', label: 'Music', emoji: '🎵' },
  { id: 'movies', label: 'Movies', emoji: '🎬' },
  { id: 'travel', label: 'Travel', emoji: '✈️' },
  { id: 'food', label: 'Food & Cooking', emoji: '🍳' },
  { id: 'history', label: 'History', emoji: '🏛️' },
  { id: 'art', label: 'Art', emoji: '🎨' },
  { id: 'health', label: 'Health', emoji: '💪' },
];

const InterestsStep: React.FC<InterestsStepProps> = ({ selected, onToggle }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center mb-2">
        Pick your interests
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
        Choose at least one. We&apos;ll recommend articles you&apos;ll enjoy.
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {interests.map((interest, i) => {
          const isSelected = selected.includes(interest.id);
          return (
            <motion.button
              key={interest.id}
              onClick={() => onToggle(interest.id)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="mr-1">{interest.emoji}</span> {interest.label}
            </motion.button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <p className="text-center text-sm text-indigo-600 mt-4">
          {selected.length} selected
        </p>
      )}
    </div>
  );
};

export default InterestsStep;
