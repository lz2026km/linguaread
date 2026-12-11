export interface SpeechRecognitionResult {
  transcript: string;
  confidence: number;
  isFinal: boolean;
}

export interface SpeechRecognitionError {
  type: 'not-allowed' | 'no-speech' | 'network' | 'aborted' | 'audio-capture' | 'service-not-allowed' | 'unknown';
  message: string;
}

export type SpeechRecognitionCallback = (result: SpeechRecognitionResult) => void;
export type SpeechRecognitionErrorCallback = (error: SpeechRecognitionError) => void;
export type SpeechRecognitionEndCallback = () => void;

export interface SpeechRecognitionOptions {
  language?: 'en-US' | 'zh-CN';
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
  onResult?: SpeechRecognitionCallback;
  onError?: SpeechRecognitionErrorCallback;
  onEnd?: SpeechRecognitionEndCallback;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

const ERROR_MAP: Record<string, SpeechRecognitionError['type']> = {
  'not-allowed': 'not-allowed',
  'no-speech': 'no-speech',
  'network': 'network',
  'aborted': 'aborted',
  'audio-capture': 'audio-capture',
  'service-not-allowed': 'service-not-allowed',
};

const ERROR_MESSAGES: Record<SpeechRecognitionError['type'], string> = {
  'not-allowed': 'Microphone permission denied. Please allow access in your browser settings.',
  'no-speech': 'No speech detected. Please try again.',
  'network': 'Network error occurred during speech recognition.',
  'aborted': 'Speech recognition was aborted.',
  'audio-capture': 'No microphone found. Please connect a microphone.',
  'service-not-allowed': 'Speech recognition service not allowed.',
  'unknown': 'An unknown error occurred.',
};

interface SpeechRecognitionInstance extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
  onstart: (() => void) | null;
}

// Vendor-prefixed constructors are absent from lib.dom. A local view of
// `window` avoids a global augmentation that would conflict with other modules.
interface SpeechWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
}

export class SpeechRecognitionService {
  private recognition: SpeechRecognitionInstance | null = null;
  private isRunning = false;
  private options: SpeechRecognitionOptions;
  private onResult: SpeechRecognitionCallback;
  private onError: SpeechRecognitionErrorCallback;
  private onEnd: SpeechRecognitionEndCallback;

  constructor(options: SpeechRecognitionOptions = {}) {
    this.options = {
      language: options.language ?? 'en-US',
      continuous: options.continuous ?? false,
      interimResults: options.interimResults ?? true,
      maxAlternatives: options.maxAlternatives ?? 1,
    };
    this.onResult = options.onResult ?? (() => {});
    this.onError = options.onError ?? (() => {});
    this.onEnd = options.onEnd ?? (() => {});
  }

  private createRecognition(): SpeechRecognitionInstance | null {
    const speechWindow = window as SpeechWindow;
    const SpeechRecognitionAPI = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      this.onError({
        type: 'unknown',
        message: 'Speech recognition is not supported in this browser.',
      });
      return null;
    }
    const instance = new SpeechRecognitionAPI();
    instance.lang = this.options.language!;
    instance.continuous = this.options.continuous!;
    instance.interimResults = this.options.interimResults!;
    instance.maxAlternatives = this.options.maxAlternatives!;
    return instance;
  }

  start(): boolean {
    if (this.isRunning) return false;
    this.recognition = this.createRecognition();
    if (!this.recognition) return false;

    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0].transcript;
        const confidence = result[0].confidence;
        this.onResult({
          transcript,
          confidence,
          isFinal: result.isFinal,
        });
      }
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      const errorType = ERROR_MAP[event.error] || 'unknown';
      this.onError({
        type: errorType,
        message: ERROR_MESSAGES[errorType],
      });
      if (errorType !== 'aborted') {
        this.isRunning = false;
      }
    };

    this.recognition.onend = () => {
      this.isRunning = false;
      this.onEnd();
    };

    try {
      this.recognition.start();
      this.isRunning = true;
      return true;
    } catch {
      this.onError({
        type: 'unknown',
        message: 'Failed to start speech recognition.',
      });
      return false;
    }
  }

  stop(): void {
    if (this.recognition && this.isRunning) {
      this.recognition.stop();
      this.isRunning = false;
    }
  }

  abort(): void {
    if (this.recognition && this.isRunning) {
      this.recognition.abort();
      this.isRunning = false;
    }
  }

  setIsRunning(running: boolean): void {
    this.isRunning = running;
  }

  getIsRunning(): boolean {
    return this.isRunning;
  }

  updateCallbacks(callbacks: {
    onResult?: SpeechRecognitionCallback;
    onError?: SpeechRecognitionErrorCallback;
    onEnd?: SpeechRecognitionEndCallback;
  }): void {
    if (callbacks.onResult) this.onResult = callbacks.onResult;
    if (callbacks.onError) this.onError = callbacks.onError;
    if (callbacks.onEnd) this.onEnd = callbacks.onEnd;
  }

  setLanguage(lang: 'en-US' | 'zh-CN'): void {
    this.options.language = lang;
    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }

  destroy(): void {
    this.abort();
    this.recognition = null;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  const speechWindow = window as SpeechWindow;
  return !!(speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition);
}

export function getSupportedLanguages(): Array<{ code: 'en-US' | 'zh-CN'; name: string }> {
  return [
    { code: 'en-US', name: 'English' },
    { code: 'zh-CN', name: '中文' },
  ];
}

let defaultInstance: SpeechRecognitionService | null = null;

export function getSpeechRecognitionService(): SpeechRecognitionService {
  if (!defaultInstance) {
    defaultInstance = new SpeechRecognitionService();
  }
  return defaultInstance;
}
