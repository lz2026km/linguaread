export interface Sentence {
  text: string;
  start: number;
  end: number;
}

export interface WordBoundary {
  charIndex: number;
  charLength: number;
  text: string;
}

export interface PlaybackState {
  isPlaying: boolean;
  isPaused: boolean;
  currentSentenceIndex: number;
  currentWordIndex: number;
  progress: number;
}

export type PlaybackStateCallback = (state: PlaybackState) => void;

const SENTENCE_SPLIT_REGEX = /(?<=[.!?。！？])\s+/;

/**
 * TTS Karaoke Service - Provides word-level highlighting for text-to-speech
 */
export class TTSKaraokeService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private sentences: Sentence[] = [];
  private originalText: string = '';
  private speed: number = 1;
  private isInitialized: boolean = false;
  private hasStarted: boolean = false;
  private stateCallbacks: Set<PlaybackStateCallback> = new Set();
  private currentState: PlaybackState = {
    isPlaying: false,
    isPaused: false,
    currentSentenceIndex: 0,
    currentWordIndex: -1,
    progress: 0,
  };

  constructor() {
    this.checkSupport();
  }

  private checkSupport(): boolean {
    if (typeof window === 'undefined') {
      return false;
    }
    this.synth = window.speechSynthesis || null;
    return !!this.synth;
  }

  isSupported(): boolean {
    return !!this.synth;
  }

  /**
   * Initialize the service with text to process
   */
  initialize(text: string): boolean {
    if (!this.isSupported()) {
      console.warn('Speech Synthesis is not supported in this browser');
      return false;
    }

    this.originalText = text;
    this.sentences = this.splitIntoSentences(text);
    this.isInitialized = true;
    this.hasStarted = false;

    return true;
  }

  /**
   * Split text into sentences with position tracking
   */
  private splitIntoSentences(text: string): Sentence[] {
    const sentenceList: Sentence[] = [];
    const parts = text.split(SENTENCE_SPLIT_REGEX).filter((s) => s.trim().length > 0);

    let currentPosition = 0;

    for (const part of parts) {
      const trimmed = part.trim();
      const startIndex = text.indexOf(trimmed, currentPosition);

      if (startIndex !== -1) {
        sentenceList.push({
          text: trimmed,
          start: startIndex,
          end: startIndex + trimmed.length,
        });
        currentPosition = startIndex + trimmed.length;
      }
    }

    return sentenceList;
  }

  /**
   * Set the playback speed
   */
  setSpeed(newSpeed: number): void {
    this.speed = Math.max(0.5, Math.min(2, newSpeed));

    if (this.currentUtterance) {
      this.currentUtterance.rate = this.speed;
    }
  }

  /**
   * Register a callback for state changes.
   * Returns an unsubscribe function.
   */
  onStateChange(callback: PlaybackStateCallback): () => void {
    this.stateCallbacks.add(callback);
    callback({ ...this.currentState });
    return () => {
      this.stateCallbacks.delete(callback);
    };
  }

  /**
   * Remove a previously registered state callback
   */
  offStateChange(callback: PlaybackStateCallback): void {
    this.stateCallbacks.delete(callback);
  }

  /**
   * Update and notify state changes
   */
  private updateState(updates: Partial<PlaybackState>): void {
    this.currentState = { ...this.currentState, ...updates };

    const snapshot = { ...this.currentState };
    this.stateCallbacks.forEach((callback) => callback(snapshot));
  }

  /**
   * Handle word boundary events
   */
  private handleBoundary = (event: SpeechSynthesisEvent): void => {
    if (event.name !== 'word') return;

    const currentSentence = this.sentences[this.currentState.currentSentenceIndex];
    if (!currentSentence) return;

    const words = currentSentence.text.split(/(\s+)/);
    const charPosition = event.charIndex - currentSentence.start;

    let wordCount = 0;
    let accumulatedLength = 0;

    for (const segment of words) {
      if (/^\s+$/.test(segment)) {
        accumulatedLength += segment.length;
        continue;
      }

      if (charPosition >= accumulatedLength && charPosition < accumulatedLength + segment.length) {
        this.updateState({ currentWordIndex: wordCount });
        break;
      }

      accumulatedLength += segment.length;
      wordCount++;
    }
  };

  /**
   * Handle end of utterance
   */
  private handleEnd = (): void => {
    if (this.currentState.currentSentenceIndex < this.sentences.length - 1) {
      this.updateState({
        currentSentenceIndex: this.currentState.currentSentenceIndex + 1,
        currentWordIndex: -1,
      });
      this.speakCurrentSentence();
    } else {
      this.updateState({
        isPlaying: false,
        isPaused: false,
        currentSentenceIndex: 0,
        currentWordIndex: -1,
        progress: 100,
      });
    }
  };

  /**
   * Handle errors
   */
  private handleError = (event: SpeechSynthesisErrorEvent): void => {
    console.error('TTS Error:', event.error);
    this.updateState({
      isPlaying: false,
      isPaused: false,
    });
  };

  /**
   * Speak the current sentence
   */
  private speakCurrentSentence(): void {
    if (!this.synth || !this.isInitialized) return;

    const sentence = this.sentences[this.currentState.currentSentenceIndex];
    if (!sentence) return;

    this.synth.cancel();
    this.synth.resume();

    const utterance = new SpeechSynthesisUtterance(sentence.text);
    utterance.rate = this.speed;
    utterance.lang = 'en-US';
    utterance.onboundary = this.handleBoundary;
    utterance.onend = this.handleEnd;
    utterance.onerror = this.handleError;

    this.currentUtterance = utterance;
    this.synth.speak(utterance);

    this.updateState({
      progress: ((this.currentState.currentSentenceIndex / this.sentences.length) * 100),
    });
  }

  /**
   * Start playback
   */
  play(): void {
    if (!this.synth || !this.isInitialized) return;

    if (this.currentState.isPaused) {
      this.synth.resume();
      this.updateState({ isPlaying: true, isPaused: false });
      return;
    }

    // If playback was already started (and possibly cancelled by a skip while
    // paused), continue from the selected sentence instead of restarting.
    if (this.hasStarted) {
      this.hasStarted = true;
      // cancel() may leave the global paused flag set; make sure we are not paused
      this.synth.resume();
      this.updateState({ isPlaying: true, isPaused: false });
      this.speakCurrentSentence();
      return;
    }

    this.hasStarted = true;
    this.updateState({
      isPlaying: true,
      isPaused: false,
      currentSentenceIndex: 0,
      currentWordIndex: -1,
      progress: 0,
    });
    this.speakCurrentSentence();
  }

  /**
   * Pause playback
   */
  pause(): void {
    if (!this.synth) return;

    this.synth.pause();
    this.updateState({ isPlaying: false, isPaused: true });
  }

  /**
   * Toggle play/pause
   */
  togglePlayPause(): void {
    if (this.currentState.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  /**
   * Stop playback and reset
   */
  stop(): void {
    if (!this.synth) return;

    this.synth.cancel();
    this.synth.resume();
    this.hasStarted = false;
    this.updateState({
      isPlaying: false,
      isPaused: false,
      currentSentenceIndex: 0,
      currentWordIndex: -1,
      progress: 0,
    });
  }

  /**
   * Skip to next sentence
   */
  skipForward(): void {
    if (this.currentState.currentSentenceIndex >= this.sentences.length - 1) return;

    const wasPlaying = this.currentState.isPlaying;
    if (this.synth) {
      this.synth.cancel();
      this.synth.resume();
    }
    // Cancelling clears the browser's paused state; make sure the service
    // reflects that so a subsequent play() restarts from the new sentence
    // instead of silently resuming nothing.
    this.updateState({
      currentSentenceIndex: this.currentState.currentSentenceIndex + 1,
      currentWordIndex: -1,
      isPaused: false,
    });
    if (wasPlaying) {
      this.speakCurrentSentence();
    }
  }

  /**
   * Skip to previous sentence
   */
  skipBackward(): void {
    if (this.currentState.currentSentenceIndex <= 0) return;

    const wasPlaying = this.currentState.isPlaying;
    if (this.synth) {
      this.synth.cancel();
      this.synth.resume();
    }
    this.updateState({
      currentSentenceIndex: this.currentState.currentSentenceIndex - 1,
      currentWordIndex: -1,
      isPaused: false,
    });
    if (wasPlaying) {
      this.speakCurrentSentence();
    }
  }

  /**
   * Get current sentences
   */
  getSentences(): Sentence[] {
    return [...this.sentences];
  }

  /**
   * Get current state
   */
  getState(): PlaybackState {
    return { ...this.currentState };
  }

  /**
   * Clean up resources
   */
  destroy(): void {
    if (this.synth) {
      this.synth.cancel();
      this.synth.resume();
    }
    this.currentUtterance = null;
    this.stateCallbacks.clear();
    this.isInitialized = false;
    this.hasStarted = false;
  }
}

/**
 * @deprecated Use {@link TTSKaraokeService} instead.
 */
export type TTSGaraokeService = TTSKaraokeService;

/**
 * @deprecated Use the correctly spelled {@link TTSKaraokeService} class.
 */
export const TTSGaraokeService = TTSKaraokeService;

/**
 * Create a singleton instance
 */
let instance: TTSKaraokeService | null = null;

export function getTTSKaraokeService(): TTSKaraokeService {
  if (!instance) {
    instance = new TTSKaraokeService();
  }
  return instance;
}

/**
 * @deprecated Use {@link getTTSKaraokeService} instead.
 */
export const getTTSGaraokeService = getTTSKaraokeService;
