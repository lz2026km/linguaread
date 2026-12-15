import Button from '../ui/Button';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { useTranslation } from 'react-i18next';

interface SearchDidYouMeanProps {
  originalQuery: string;
  suggestions: string[];
  onSuggestionClick: (suggestion: string) => void;
  onDismiss: () => void;
}

const SearchDidYouMean: React.FC<SearchDidYouMeanProps> = ({
  originalQuery,
  suggestions,
  onSuggestionClick,
  onDismiss,
}) => {
  const { darkMode } = useApp();
  const { t } = useTranslation();

  if (!suggestions.length) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        className={`mb-4 rounded-xl overflow-hidden ${
          darkMode
            ? 'bg-amber-900/20 border-amber-800/30'
            : 'bg-amber-50 border-amber-200'
        } border`}
      >
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className={`p-1.5 rounded-lg ${darkMode ? 'bg-amber-900/50' : 'bg-amber-100'}`}>
              <AlertCircle className={`w-4 h-4 ${darkMode ? 'text-amber-400' : 'text-amber-600'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm mb-2 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
                No results for &quot;<span className="font-medium">{originalQuery}</span>&quot;
              </p>
              <p className={`text-sm mb-3 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                Did you mean:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <motion.button
                    key={suggestion}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => onSuggestionClick(suggestion)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      darkMode
                        ? 'bg-amber-900/50 text-amber-300 hover:bg-amber-800/50'
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    }`}
                  >
                    {suggestion}
                    <ArrowRight className="w-3 h-3" />
                  </motion.button>
                ))}
              </div>
            </div>
            <Button variant="ghost" size="sm"
              onClick={onDismiss}
              className={`p-1 rounded-full transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-gray-600 dark:text-gray-300' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              <span className="sr-only">{t('searchAdvanced.dismiss', 'Dismiss')}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SearchDidYouMean;

