import React, { useState, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Volume2, RotateCcw, ChevronRight } from 'lucide-react';
import RecordButton from './RecordButton';
import ScoreDisplay from './ScoreDisplay';
import {
  SpeechRecognitionService,
} from '../../services/speech/speechRecognition';
import {

  scorePronunciation,
  PronunciationScore,
} from '../../services/speech/pronunciationScorer';
import Button from '../ui/Button';

interface PronunciationCardProps {
  word: string;
  phonetic?: string;
  definition?: string;
  example?: string;
  onNext?: () => void;
}

const PronunciationCard: React.FC<PronunciationCardProps> = ({
  word,
  phonetic,
  definition,
  example,
  onNext,
}) => {
  const { t } = useTranslation();
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [score, setScore] = useState<PronunciationScore | null>(null);
  const recognitionRef = useRef<SpeechRecognitionService | null>(null);

  const handleRecord = useCallback(() => {
    if (isRecording) {
      setIsRecording(false);
      recognitionRef.current?.stop();
      setIsProcessing(true);
    } else {
      setSpokenText('');
      setScore(null);
      setIsRecording(true);

      recognitionRef.current = new SpeechRecognitionService({
        language: 'en-US',
        continuous: false,
        interimResults: false,
        onResult: (result) => {
          if (result.isFinal) {
            setSpokenText(result.transcript);
          }
        },
        onError: () => {
          setIsRecording(false);
          setIsProcessing(false);
        },
        onEnd: () => {
          setIsRecording(false);
        },
      });
      recognitionRef.current.start();
    }
  }, [isRecording]);

  React.useEffect(() => {
    if (spokenText && isProcessing) {
      const result = scorePronunciation(word, spokenText);
      setScore(result);
      setIsProcessing(false);
    }
  }, [spokenText, isProcessing, word]);

  const handleRetry = () => {
    setSpokenText('');
    setScore(null);
    setIsProcessing(false);
  };

  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-card shadow-lg p-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{word}</h2>
        {phonetic && (
          <p className="text-text-muted mt-1 font-mono">{phonetic}</p>
        )}
        <Button variant="ghost"
          onClick={handleSpeak}
          className="mt-2 inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-sm"
        >
          <Volume2 size={16} /> Listen
        </Button>
      </div>

      {definition && (
        <div className="bg-gray-50 dark:bg-gray-700 rounded-control p-4 mb-4">
          <p className="text-sm text-gray-700 dark:text-text-muted">{definition}</p>
          {example && (
            <p className="text-xs text-text-muted mt-2 italic">
              &quot;{example}&quot;
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col items-center">
        <RecordButton
          isRecording={isRecording}
          isProcessing={isProcessing}
          onClick={handleRecord}
        />
        {isRecording && (
          <p className="text-sm text-text-muted mt-2">{t('miscUi.speakNow', 'Speak now...')}</p>
        )}
      </div>

      {spokenText && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-control"
        >
          <p className="text-xs text-indigo-600 dark:text-indigo-400">{t('miscUi.youSaid', 'You said:')}</p>
          <p className="text-gray-800 dark:text-white">{spokenText}</p>
        </motion.div>
      )}

      {score && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4"
        >
          <ScoreDisplay score={score.overall} />
          <p className="text-center text-sm text-gray-600 dark:text-text-muted mt-2">
            {score.feedback}
          </p>
        </motion.div>
      )}

      <div className="flex justify-center gap-3 mt-4">
        {score && (
          <Button variant="ghost"
            onClick={handleRetry}
            className="flex items-center gap-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted rounded-control text-sm hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            <RotateCcw size={16} /> Try again
          </Button>
        )}
        <Button variant="primary"
          onClick={onNext}
          className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded-control text-sm hover:bg-indigo-700"
        >
          Next <ChevronRight size={16} />
        </Button>
      </div>
    </motion.div>
  );
};

export default PronunciationCard;
