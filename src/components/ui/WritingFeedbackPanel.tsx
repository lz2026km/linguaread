import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { scoreWriting, type WritingScore } from '../../services/ai/writingRubric';
import Button from './Button';


interface WritingFeedbackPanelProps {
  text: string;
  onReset?: () => void;
}

const WritingFeedbackPanel: React.FC<WritingFeedbackPanelProps> = ({ text, onReset }) => {
  const { darkMode } = useApp();
  const [score, setScore] = useState<WritingScore | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [expandedCriteria, setExpandedCriteria] = useState<Set<string>>(new Set());

  const handleAnalyze = useCallback(() => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = scoreWriting(text);
      setScore(result);
      setIsAnalyzing(false);
    }, 1000);
  }, [text]);

  const toggleCriteria = (id: string) => {
    setExpandedCriteria(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-100';
    if (percentage >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getScoreRing = (percentage: number) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (percentage / 100) * circumference;
    return { circumference, offset };
  };

  return (
    <div className={`rounded-card overflow-hidden border ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className={`px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            Writing Feedback
          </span>
          {score && (
            <Button variant="ghost"
              onClick={() => { setScore(null); onReset?.(); }}
              className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="p-4">
        {!score ? (
          <div className="text-center py-6">
            <Button variant="ghost"
              onClick={handleAnalyze}
              disabled={!text.trim() || isAnalyzing}
              className={`px-6 py-3 rounded-control font-medium transition-all ${
                text.trim() && !isAnalyzing
                  ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                  : darkMode
                    ? 'bg-gray-700 text-text-muted'
                    : 'bg-gray-200 text-text-muted'
              }`}
            >
              {isAnalyzing ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                  Analyzing...
                </span>
              ) : (
                'Analyze Writing'
              )}
            </Button>
            {!text.trim() && (
              <p className={`text-sm mt-2 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                Write some text to get feedback
              </p>
            )}
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="flex justify-center">
                <div className="relative">
                  <svg className="w-28 h-28" viewBox="0 0 100 100">
                    <circle
                      cx="50" cy="50" r="45"
                      fill="none"
                      stroke="var(--border-default)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50" cy="50" r="45"
                      fill="none"
                      stroke={score.overall >= 80 ? 'var(--color-success)' : score.overall >= 60 ? 'var(--color-warning)' : 'var(--color-danger)'}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={getScoreRing(score.overall).circumference}
                      strokeDashoffset={getScoreRing(score.overall).offset}
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-2xl font-bold ${getScoreColor(score.overall)}`}>
                      {score.overall}
                    </span>
                    <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>/100</span>
                  </div>
                </div>
              </div>

              {[
                { id: 'grammar', label: 'Grammar', labelZh: '语法', score: score.grammar },
                { id: 'vocabulary', label: 'Vocabulary', labelZh: '词汇', score: score.vocabulary },
                { id: 'coherence', label: 'Coherence', labelZh: '连贯性', score: score.coherence },
                { id: 'structure', label: 'Structure', labelZh: '结构', score: score.structure },
              ].map((criterion) => {
                const isExpanded = expandedCriteria.has(criterion.id);
                return (
                  <div key={criterion.id}>
                    <Button variant="ghost"
                      onClick={() => toggleCriteria(criterion.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-control ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          getScoreBg(criterion.score.percentage)
                        }`}>
                          <span className={`text-sm font-bold ${getScoreColor(criterion.score.percentage)}`}>
                            {criterion.score.percentage}
                          </span>
                        </div>
                        <div className="text-left">
                          <p className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            {criterion.labelZh}
                          </p>
                          <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                            {criterion.label}
                          </p>
                        </div>
                      </div>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
                    </Button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-3 pb-3">
                            {criterion.score.details.map((detail, i) => (
                              <div key={i} className={`flex items-start gap-2 py-1.5 text-sm ${
                                darkMode ? 'text-text-muted' : 'text-gray-600'
                              }`}>
                                {criterion.score.percentage >= 70 ? (
                                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                ) : (
                                  <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                                )}
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {score.feedback.length > 0 && (
                <div className={`p-3 rounded-control ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    Feedback
                  </h4>
                  {score.feedback.map((fb, i) => (
                    <p key={i} className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                      {fb}
                    </p>
                  ))}
                </div>
              )}

              {score.suggestions.length > 0 && (
                <div className={`p-3 rounded-control ${darkMode ? 'bg-indigo-900/20' : 'bg-indigo-50'}`}>
                  <h4 className={`text-sm font-medium mb-2 ${darkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>
                    Suggestions
                  </h4>
                  {score.suggestions.map((suggestion, i) => (
                    <p key={i} className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                      {suggestion}
                    </p>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default WritingFeedbackPanel;

