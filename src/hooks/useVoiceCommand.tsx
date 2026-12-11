import { useState, useEffect, useCallback, useRef } from 'react';

// SpeechRecognition is still vendor-prefixed in many browsers and absent from
// lib.dom. Describe only the surface this hook consumes.
interface SpeechAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechResult extends ArrayLike<SpeechAlternative> {
  isFinal: boolean;
}

interface SpeechResultEvent {
  resultIndex: number;
  results: ArrayLike<SpeechResult>;
}

interface SpeechErrorEvent {
  error: string;
}

interface RecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: SpeechErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type RecognitionConstructor = new () => RecognitionInstance;

interface VoiceWindow extends Window {
  SpeechRecognition?: RecognitionConstructor;
  webkitSpeechRecognition?: RecognitionConstructor;
}

interface VoiceCommandOptions {
  continuous?: boolean;
  language?: string;
  interimResults?: boolean;
  onResult?: (text: string, isFinal: boolean) => void;
  onError?: (error: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
}

interface UseVoiceCommandReturn {
  isListening: boolean;
  isSupported: boolean;
  transcript: string;
  interimTranscript: string;
  startListening: () => void;
  stopListening: () => void;
  toggleListening: () => void;
  error: string | null;
}

const useVoiceCommand = (options: VoiceCommandOptions = {}): UseVoiceCommandReturn => {
  const {
    continuous = false,
    language = 'en-US',
    interimResults = true,
    onResult,
    onError,
    onStart,
    onEnd,
  } = options;

  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<RecognitionInstance | null>(null);

  useEffect(() => {
    const voiceWindow = window as VoiceWindow;
    const SpeechRecognition = voiceWindow.SpeechRecognition || voiceWindow.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('语音识别不支持');
      onError?.('语音识别不支持');
      return;
    }

    try {
      setError(null);
      const voiceWindow = window as VoiceWindow;
      const SpeechRecognition = voiceWindow.SpeechRecognition || voiceWindow.webkitSpeechRecognition;
      if (!SpeechRecognition) throw new Error('SpeechRecognition unavailable');
      const recognition = new SpeechRecognition();

      recognition.continuous = continuous;
      recognition.interimResults = interimResults;
      recognition.lang = language;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        onStart?.();
      };

      recognition.onresult = (event: SpeechResultEvent) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const text = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final += text;
          } else {
            interim += text;
          }
        }

        if (final) {
          setTranscript(final);
          onResult?.(final, true);
        }
        if (interim) {
          setInterimTranscript(interim);
          onResult?.(interim, false);
        }
      };

      recognition.onerror = (event: SpeechErrorEvent) => {
        const errorMsg = getErrorMessage(event.error);
        setError(errorMsg);
        onError?.(errorMsg);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
        onEnd?.();
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.warn('[useVoiceCommand] Could not start speech recognition:', err);
      const errorMsg = '启动语音识别失败';
      setError(errorMsg);
      onError?.(errorMsg);
    }
  }, [isSupported, continuous, language, interimResults, onResult, onError, onStart, onEnd]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  return {
    isListening,
    isSupported,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    toggleListening,
    error,
  };
};

function getErrorMessage(error: string): string {
  const messages: Record<string, string> = {
    'no-speech': '未检测到语音',
    'audio-capture': '无法访问麦克风',
    'not-allowed': '麦克风权限被拒绝',
    'network': '网络错误',
    'aborted': '语音识别已中断',
    'language-not-supported': '语言不支持',
    'service-not-allowed': '服务不可用',
  };
  return messages[error] || `语音识别错误: ${error}`;
}

export default useVoiceCommand;
