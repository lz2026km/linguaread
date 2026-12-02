import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface LevelTestStepProps {
  selected: string;
  onSelect: (level: string) => void;
}

interface Question {
  question: string;
  options: string[];
  correct: number;
}

const questions: Question[] = [
  { question: 'What _____ your name?', options: ['is', 'are', 'am', 'be'], correct: 0 },
  { question: 'She _____ to school every day.', options: ['go', 'goes', 'going', 'went'], correct: 1 },
  { question: '_____ you like coffee?', options: ['Does', 'Do', 'Is', 'Are'], correct: 1 },
  { question: 'They _____ playing football.', options: ['is', 'am', 'are', 'be'], correct: 2 },
  { question: 'I _____ a student.', options: ['are', 'is', 'am', 'be'], correct: 2 },
  { question: 'He _____ breakfast at 7am.', options: ['eat', 'eats', 'eating', 'ate'], correct: 1 },
  { question: 'We _____ not tired.', options: ['is', 'am', 'are', 'be'], correct: 2 },
  { question: '_____ it raining?', options: ['Are', 'Is', 'Do', 'Does'], correct: 1 },
  { question: 'The cat is _____ the table.', options: ['in', 'on', 'at', 'to'], correct: 1 },
  { question: 'She can _____ very well.', options: ['sings', 'singing', 'sing', 'sang'], correct: 2 },
];

function getLevel(score: number): string {
  if (score <= 3) return 'elementary';
  if (score <= 6) return 'junior';
  if (score <= 8) return 'senior';
  return 'university';
}

const LevelTestStep: React.FC<LevelTestStepProps> = ({ selected, onSelect }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    if (answered !== null) return;
    setAnswered(optionIndex);
    const isCorrect = optionIndex === questions[currentQ].correct;
    if (isCorrect) setScore((s) => s + 1);
    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ((q) => q + 1);
        setAnswered(null);
      } else {
        const finalScore = isCorrect ? score + 1 : score;
        const level = getLevel(finalScore);
        onSelect(level);
        setFinished(true);
      }
    }, 800);
  };

  if (finished || selected) {
    const levelNames: Record<string, string> = {
      elementary: 'Elementary (小学)',
      junior: 'Junior High (初中)',
      senior: 'Senior High (高中)',
      university: 'University (大学)',
    };
    return (
      <div className="text-center">
        <Sparkles className="w-14 h-14 mb-4 mx-auto text-indigo-500" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Your Level
        </h2>
        <p className="text-3xl font-bold text-indigo-600 mb-4">
          {levelNames[selected] || selected}
        </p>
        <p className="text-text-muted">
          We&apos;ll customize content for your level. You can change this later.
        </p>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div>
      <div className="flex justify-between text-sm text-text-muted mb-2">
        <span>Question {currentQ + 1} / {questions.length}</span>
        <span>Score: {score}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-6">
        <motion.div
          className="bg-indigo-600 h-1.5 rounded-full"
          animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
        />
      </div>
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white text-center mb-6">
        {q.question}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {q.options.map((opt, i) => {
          let bg = 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700';
          if (answered !== null) {
            if (i === q.correct) bg = 'bg-green-100 dark:bg-green-900/30 ring-2 ring-green-500';
            else if (i === answered) bg = 'bg-red-100 dark:bg-red-900/30 ring-2 ring-red-500';
          }
          return (
            <motion.button
              key={i}
              onClick={() => handleAnswer(i)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-4 rounded-control text-center font-medium transition-all ${bg} text-gray-800 dark:text-white`}
              disabled={answered !== null}
            >
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelTestStep;
