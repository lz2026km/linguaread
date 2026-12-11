import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface SearchVoiceButtonProps {
  onResult: (text: string) => void;
  disabled?: boolean;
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

const SearchVoiceButton: React.FC<SearchVoiceButtonProps> = ({ onResult, disabled = false }) => {
  const { darkMode } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<RecognitionInstance | null>(null);

  useEffect(() => {
    const speechWindow = window as RecognitionWindow;
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setIsSupported(false);
      return;
    }
    const recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;
  }, []);

  const toggleListening = useCallback(() => {
    if (disabled || !recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = recognitionRef.current;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
    }
  }, [isListening, disabled, onResult]);

  if (!isSupported) return null;

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={toggleListening}
      disabled={disabled}
      className={`relative p-2.5 rounded-full transition-all ${
        isListening
          ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
          : darkMode
            ? 'bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-600'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      aria-label={isListening ? 'Stop listening' : 'Start voice search'}
    >
      {isListening && (
        <motion.div
          className="absolute inset-0 rounded-full bg-red-500"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ opacity: 0.3 }}
        />
      )}
      {isListening ? (
        <MicOff className="w-5 h-5 relative z-10" />
      ) : (
        <Mic className="w-5 h-5 relative z-10" />
      )}
    </motion.button>
  );
};

export default SearchVoiceButton;

