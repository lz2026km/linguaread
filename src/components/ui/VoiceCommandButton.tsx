import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface VoiceCommandButtonProps {
  onCommand?: (command: string) => void;
  onTranscript?: (text: string) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

// Vendor-prefixed constructors are absent from lib.dom; describe only the
// surface used here. Event types come from src/types/globals.d.ts.
interface RecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type RecognitionConstructor = new () => RecognitionInstance;

interface RecognitionWindow extends Window {
  SpeechRecognition?: RecognitionConstructor;
  webkitSpeechRecognition?: RecognitionConstructor;
}

const VoiceCommandButton: React.FC<VoiceCommandButtonProps> = ({
  onCommand,
  onTranscript,
  disabled = false,
  size = 'md',
  className = '',
}) => {
  const { darkMode } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<RecognitionInstance | null>(null);

  useEffect(() => {
    const speechWindow = window as RecognitionWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);
  }, []);

  const toggleListening = useCallback(() => {
    if (disabled || !isSupported) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const speechWindow = window as RecognitionWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
      const recognition = new (SpeechRecognition!)();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const result = event.results[event.results.length - 1];
        const text = result[0].transcript;
        setTranscript(text);
        onTranscript?.(text);

        if (result.isFinal) {
          onCommand?.(text.toLowerCase().trim());
          setTimeout(() => setTranscript(''), 2000);
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
      setTranscript('');
    } catch {
      setIsSupported(false);
    }
  }, [disabled, isListening, isSupported, onCommand, onTranscript]);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const iconSize = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-7 h-7' };

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={toggleListening}
        disabled={disabled || !isSupported}
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-colors ${
          isListening
            ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
            : disabled || !isSupported
              ? darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-200 text-text-muted'
              : darkMode ? 'bg-gray-700 text-text-muted hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
        aria-label={isListening ? '停止录音' : '语音输入'}
      >
        {isListening ? (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <MicOff className={iconSize[size]} />
          </motion.div>
        ) : (
          <Mic className={iconSize[size]} />
        )}
      </motion.button>

      <AnimatePresence>
        {isListening && transcript && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`absolute -bottom-10 whitespace-nowrap px-3 py-1 rounded-full text-xs shadow-lg ${
              darkMode ? 'bg-gray-800 text-text-muted' : 'bg-white text-gray-600'
            }`}
          >
            {transcript}
          </motion.div>
        )}
      </AnimatePresence>

      {isListening && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-red-500"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </div>
  );
};

export default VoiceCommandButton;

