import { splitSentences, splitWords, type WordToken } from '../components/reader/readerText';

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
  /** Last speech error reported by the browser (null when healthy). */
  error: string | null;
  /** Identifier of the consumer currently allowed to control playback. */
  owner: string | null;
}

export type PlaybackStateCallback = (state: PlaybackState) => void;

/** Extra options supported by the service-level speak helpers. */
export interface SpeakOptions {
  voiceURI?: string;
  rate?: number;
  pitch?: number;
  lang?: string;
}

const ERROR_MESSAGES: Record<string, string> = {
  'not-allowed': '浏览器阻止了语音播放，请检查站点权限',
  'audio-busy': '音频设备正忙，请稍后重试',
  'audio-hardware': '未找到可用的音频设备',
  'network': '语音服务网络错误，请稍后重试',
  'synthesis-unavailable': '当前设备没有可用的语音合成引擎',
  'synthesis-failed': '语音合成失败，请更换语音后重试',
  'language-unavailable': '所选语音不支持当前语言',
  'voice-unavailable': '所选语音不可用，已回退到默认语音',
  'text-too-long': '文本过长，已尝试分段朗读',
  'invalid-argument': '语音参数无效',
  'canceled': '',
  'interrupted': '',
};

function messageForError(error: string): string {
  return ERROR_MESSAGES[error] ?? (error ? `朗读出错：${error}` : '');
}

/**
 * Generation token shared by *every* speak path in the app (article playback,
 * one-off previews, dictionary pronunciation, quiz audio...). Incrementing it
 * invalidates utterances that were scheduled but have not spoken yet, so two
 * controls can never talk over each other.
 */
let speechGeneration = 0;
/** Timestamp of the last `cancel()` so we know when speaking must be deferred. */
let lastCancelAt = -Infinity;

const DEFER_DELAY = 24;
/** If the engine neither speaks nor queues after this window, retry once. */
const WATCHDOG_DELAY = 280;

function defer(fn: () => void, ms: number): void {
  if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
    window.setTimeout(fn, ms);
  } else {
    setTimeout(fn, ms);
  }
}

/** True while the speech engine reports active or queued speech. */
function isSynthesisActive(synth: SpeechSynthesis): boolean {
  try {
    return Boolean(synth.speaking || synth.pending);
  } catch {
    return false;
  }
}

/** Cancel + resume and remember when, so the next speak is deferred only if needed. */
function cancelAndResume(synth: SpeechSynthesis): void {
  try {
    synth.cancel();
    synth.resume();
    lastCancelAt = Date.now();
  } catch (error) {
    console.warn('[ttsKaraoke] cancel/resume failed:', error);
  }
}

function speakSafely(synth: SpeechSynthesis, utterance: SpeechSynthesisUtterance): void {
  try {
    if (synth.paused) synth.resume();
    synth.speak(utterance);
  } catch (error) {
    console.warn('[ttsKaraoke] speak failed:', error);
  }
}

/**
 * Speak an utterance without ever dropping it:
 *
 * - When the engine is idle, speak **synchronously** so the call stays inside
 *   the user gesture. iOS Safari (and some WebViews) silently ignore speech
 *   started from a timer after the gesture has expired.
 * - When speech is active (or was just cancelled), cancel and speak on a later
 *   task — Chrome can silently drop an utterance issued in the same task as
 *   `cancel()`.
 * - A single watchdog retry covers browsers that queue nothing without error.
 */
function scheduleAfterCancel(
  synth: SpeechSynthesis,
  utterance: SpeechSynthesisUtterance,
  delay = DEFER_DELAY
): void {
  const generation = ++speechGeneration;
  const active = isSynthesisActive(synth);
  const justCanceled = Date.now() - lastCancelAt < DEFER_DELAY + 8;

  const attempt = () => {
    if (generation !== speechGeneration) return; // a newer speak won the race
    speakSafely(synth, utterance);
  };

  const watchdog = () => {
    if (generation !== speechGeneration) return;
    if (!isSynthesisActive(synth)) attempt();
  };

  if (!active && !justCanceled) {
    // Idle engine: stay inside the user gesture.
    attempt();
    if (delay >= 0) defer(watchdog, WATCHDOG_DELAY);
    return;
  }

  cancelAndResume(synth);
  defer(() => {
    if (generation !== speechGeneration) return;
    attempt();
    defer(watchdog, WATCHDOG_DELAY);
  }, delay);
}

/** Invalidate pending speech and stop any audio currently playing. */
export function cancelScheduledSpeech(): void {
  speechGeneration += 1;
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  cancelAndResume(window.speechSynthesis);
}

export interface DirectSpeakOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  voiceURI?: string;
  delay?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: string) => void;
  onBoundary?: (event: SpeechSynthesisEvent) => void;
}

/**
 * Robust one-shot speech for controls outside the karaoke reader (dictionary,
 * flashcards, quizzes, etc.). A missing/empty voice list is fine: the
 * language-tagged utterance still speaks with the browser default voice.
 * Returns false when speech synthesis is unavailable, so callers can surface
 * a Chinese status message.
 */
export function speakTextDirect(text: string, options: DirectSpeakOptions = {}): boolean {
  if (typeof window === 'undefined' || !window.speechSynthesis || !text.trim()) return false;
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = options.lang || 'en-US';
  utterance.rate = Math.max(0.5, Math.min(2, options.rate ?? 1));
  utterance.pitch = Math.max(0, Math.min(2, options.pitch ?? 1));

  if (options.voiceURI) {
    try {
      const voice = synth.getVoices().find((item) => item.voiceURI === options.voiceURI);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang || utterance.lang;
      }
    } catch {
      // Empty/unavailable voice list: keep the language tag and speak anyway.
    }
  }

  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = (event) => options.onError?.(event.error);
  utterance.onboundary = (event) => options.onBoundary?.(event);

  scheduleAfterCancel(synth, utterance, options.delay ?? 24);
  return true;
}

/**
 * TTS Karaoke Service - word-level highlighting for text-to-speech.
 *
 * The service is a singleton shared by the reader body, the read-along panel
 * and the page karaoke bar. Consumers explicitly acquire playback ownership;
 * when another consumer starts speaking the previous one is stopped, so two
 * UIs can never talk over each other.
 */
export class TTSKaraokeService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private sentences: Sentence[] = [];
  private originalText = '';
  private speed = 1;
  private pitch = 1;
  private voiceURI = '';
  private lang = 'en-US';
  private isInitialized = false;
  private hasStarted = false;
  private owner: string | null = null;
  private keepAliveTimer: number | null = null;
  private stateCallbacks = new Set<PlaybackStateCallback>();
  private currentState: PlaybackState = {
    isPlaying: false,
    isPaused: false,
    currentSentenceIndex: 0,
    currentWordIndex: -1,
    progress: 0,
    error: null,
    owner: null,
  };

  constructor() {
    this.checkSupport();
  }

  private checkSupport(): boolean {
    if (typeof window === 'undefined') return false;
    this.synth = window.speechSynthesis || null;
    return !!this.synth;
  }

  isSupported(): boolean {
    // Some browsers only expose the API after a user gesture; retry lazily.
    // Also refresh when the cached reference is stale (API replaced/removed).
    if (typeof window === 'undefined') return false;
    if (!this.synth || this.synth !== window.speechSynthesis) this.checkSupport();
    return !!this.synth;
  }

  // ---------------------------------------------------------------------
  // Ownership
  // ---------------------------------------------------------------------

  /** Claim playback ownership, stopping whichever consumer spoke before. */
  acquire(owner: string): void {
    if (this.owner === owner) return;
    if (this.owner) this.halt();
    this.owner = owner;
    this.updateState({ owner });
  }

  /** Release ownership; stops playback only when the caller still owns it. */
  release(owner: string): void {
    if (this.owner !== owner) return;
    this.halt();
    this.owner = null;
    this.updateState({ owner: null });
  }

  /** True when `owner` may control playback. */
  isOwner(owner: string): boolean {
    return this.owner === owner || this.owner === null;
  }

  /**
   * Chrome cuts off long utterances after ~15 seconds unless `resume()` is
   * called periodically. Sentence-level playback rarely hits this, but long
   * paragraphs can — keep the workaround cheap and bounded.
   */
  private startKeepAlive(): void {
    if (this.keepAliveTimer !== null) return;
    if (typeof window === 'undefined' || typeof window.setInterval !== 'function') return;
    this.keepAliveTimer = window.setInterval(() => {
      if (!this.synth || this.synth.paused) return;
      if (this.currentState.isPlaying) {
        try {
          this.synth.resume();
        } catch {
          // Ignore: some engines throw when idle.
        }
      }
    }, 5000);
  }

  private stopKeepAlive(): void {
    if (this.keepAliveTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }
  }

  private halt(): void {
    // Invalidate anything scheduled but not spoken yet before stopping audio.
    speechGeneration += 1;
    this.stopKeepAlive();
    if (!this.synth) return;
    cancelAndResume(this.synth);
    this.currentUtterance = null;
    this.hasStarted = false;
    this.updateState({
      isPlaying: false,
      isPaused: false,
      currentWordIndex: -1,
    });
  }

  // ---------------------------------------------------------------------
  // Settings
  // ---------------------------------------------------------------------

  private findVoice(voiceURI: string): SpeechSynthesisVoice | undefined {
    if (!this.synth || !voiceURI) return undefined;
    try {
      return this.synth.getVoices().find((voice) => voice.voiceURI === voiceURI);
    } catch {
      return undefined;
    }
  }

  setSpeed(newSpeed: number): void {
    this.speed = Math.max(0.5, Math.min(2, newSpeed));
    if (this.currentUtterance) this.currentUtterance.rate = this.speed;
  }

  setPitch(newPitch: number): void {
    this.pitch = Math.max(0, Math.min(2, newPitch));
    if (this.currentUtterance) this.currentUtterance.pitch = this.pitch;
  }

  setVoice(voiceURI: string): void {
    this.voiceURI = voiceURI || '';
    if (this.currentUtterance) {
      const voice = this.findVoice(this.voiceURI);
      if (voice) this.currentUtterance.voice = voice;
    }
  }

  setLang(lang: string): void {
    this.lang = lang || 'en-US';
  }

  getVoices(): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    try {
      return this.synth.getVoices();
    } catch {
      return [];
    }
  }

  private applyUtteranceSettings(utterance: SpeechSynthesisUtterance): void {
    utterance.rate = this.speed;
    utterance.pitch = this.pitch;
    utterance.lang = this.lang;
    const voice = this.findVoice(this.voiceURI);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || this.lang;
    }
  }

  // ---------------------------------------------------------------------
  // Text + playback
  // ---------------------------------------------------------------------

  /**
   * Initialize the service with text. Re-initializing with the same text
   * keeps the current sentence so callers that re-render do not reset
   * playback to the beginning.
   */
  initialize(text: string, options: { reset?: boolean } = {}): boolean {
    if (!this.isSupported()) {
      this.updateState({ error: '当前浏览器不支持语音合成' });
      return false;
    }

    const sameText = this.isInitialized && text === this.originalText;
    if (sameText && !options.reset) {
      return true;
    }

    const preserveIndex = sameText && this.hasStarted && !options.reset;
    this.originalText = text;
    this.sentences = splitSentences(text).map((sentence) => ({
      text: sentence.text,
      start: sentence.start,
      end: sentence.end,
    }));
    this.isInitialized = true;
    if (!preserveIndex) {
      this.hasStarted = false;
      this.updateState({
        currentSentenceIndex: 0,
        currentWordIndex: -1,
        progress: 0,
        error: null,
      });
    }
    if (preserveIndex) {
      const index = Math.min(this.currentState.currentSentenceIndex, this.sentences.length - 1);
      this.currentState = { ...this.currentState, currentSentenceIndex: Math.max(0, index) };
    }
    return this.sentences.length > 0;
  }

  onStateChange(callback: PlaybackStateCallback): () => void {
    this.stateCallbacks.add(callback);
    callback({ ...this.currentState });
    return () => {
      this.stateCallbacks.delete(callback);
    };
  }

  offStateChange(callback: PlaybackStateCallback): void {
    this.stateCallbacks.delete(callback);
  }

  private updateState(updates: Partial<PlaybackState>): void {
    this.currentState = { ...this.currentState, ...updates };
    const snapshot = { ...this.currentState };
    this.stateCallbacks.forEach((callback) => callback(snapshot));
  }

  clearError(): void {
    this.updateState({ error: null });
  }

  private handleBoundary = (event: SpeechSynthesisEvent): void => {
    if (event.name !== 'word') return;
    const sentence = this.sentences[this.currentState.currentSentenceIndex];
    if (!sentence) return;

    // `charIndex` is relative to the utterance text (the sentence), not the
    // whole article. Map it onto word tokens using their real offsets.
    const tokens = splitWords(sentence.text);
    const charIndex = Math.max(0, event.charIndex);
    const token = tokens.find(
      (candidate) => candidate.isWord && charIndex >= candidate.start && charIndex < candidate.end
    );
    if (token) {
      this.updateState({ currentWordIndex: token.wordIndex });
    } else {
      const next = tokens.find((candidate) => candidate.isWord && candidate.start >= charIndex);
      if (next) this.updateState({ currentWordIndex: next.wordIndex });
    }
  };

  private handleEnd = (): void => {
    if (this.currentState.currentSentenceIndex < this.sentences.length - 1) {
      const nextIndex = this.currentState.currentSentenceIndex + 1;
      this.updateState({
        currentSentenceIndex: nextIndex,
        currentWordIndex: -1,
        progress: (nextIndex / Math.max(1, this.sentences.length)) * 100,
      });
      this.speakCurrentSentence();
    } else {
      this.hasStarted = false;
      this.stopKeepAlive();
      this.updateState({
        isPlaying: false,
        isPaused: false,
        currentSentenceIndex: 0,
        currentWordIndex: -1,
        progress: 100,
      });
    }
  };

  private handleError = (event: SpeechSynthesisErrorEvent): void => {
    const message = messageForError(event.error);
    if (message) console.warn('[ttsKaraoke]', event.error);
    this.hasStarted = false;
    this.stopKeepAlive();
    this.updateState({
      isPlaying: false,
      isPaused: false,
      error: message || null,
    });
  };

  private speakCurrentSentence(): void {
    if (!this.synth || !this.isInitialized) return;
    const sentence = this.sentences[this.currentState.currentSentenceIndex];
    if (!sentence) return;

    const utterance = new SpeechSynthesisUtterance(sentence.text);
    this.applyUtteranceSettings(utterance);
    utterance.onboundary = this.handleBoundary;
    utterance.onend = this.handleEnd;
    utterance.onerror = this.handleError;
    utterance.onstart = () => {
      this.updateState({ error: null, isPlaying: true, isPaused: false });
    };

    this.currentUtterance = utterance;
    scheduleAfterCancel(this.synth, utterance);
    this.updateState({
      progress: (this.currentState.currentSentenceIndex / Math.max(1, this.sentences.length)) * 100,
    });
  }

  /** Start playback on behalf of `owner`. */
  play(owner = this.owner ?? 'default'): void {
    if (!this.isSupported() || !this.isInitialized) return;
    this.acquire(owner);

    if (this.currentState.isPaused) {
      this.synth?.resume();
      this.startKeepAlive();
      this.updateState({ isPlaying: true, isPaused: false });
      return;
    }

    if (this.hasStarted && this.currentUtterance) {
      this.synth?.resume();
      this.startKeepAlive();
      this.updateState({ isPlaying: true, isPaused: false });
      return;
    }

    this.hasStarted = true;
    this.startKeepAlive();
    this.updateState({ isPlaying: true, isPaused: false });
    this.speakCurrentSentence();
  }

  pause(owner?: string): void {
    if (owner && this.owner && owner !== this.owner) return;
    if (!this.synth) return;
    this.synth.pause();
    this.updateState({ isPlaying: false, isPaused: true });
  }

  togglePlayPause(owner?: string): void {
    if (this.currentState.isPlaying) this.pause(owner);
    else this.play(owner);
  }

  stop(owner?: string): void {
    if (owner && this.owner && owner !== this.owner) return;
    if (!this.synth) return;
    this.halt();
    this.updateState({
      currentSentenceIndex: 0,
      currentWordIndex: -1,
      progress: 0,
    });
  }

  /** Seek directly to a sentence index (used by A/B repeat). */
  seek(index: number, owner?: string): void {
    if (owner && this.owner && owner !== this.owner) return;
    if (this.sentences.length === 0) return;
    const clamped = Math.max(0, Math.min(this.sentences.length - 1, Math.round(index)));
    const wasPlaying = this.currentState.isPlaying;
    this.halt();
    this.hasStarted = wasPlaying;
    this.updateState({
      currentSentenceIndex: clamped,
      currentWordIndex: -1,
      progress: (clamped / Math.max(1, this.sentences.length)) * 100,
      isPlaying: wasPlaying,
      isPaused: false,
    });
    if (wasPlaying) this.speakCurrentSentence();
  }

  private step(delta: number, owner?: string): void {
    if (owner && this.owner && owner !== this.owner) return;
    const next = this.currentState.currentSentenceIndex + delta;
    if (next < 0 || next >= this.sentences.length) return;
    const wasPlaying = this.currentState.isPlaying;
    this.halt();
    this.hasStarted = wasPlaying;
    this.updateState({
      currentSentenceIndex: next,
      currentWordIndex: -1,
      isPlaying: wasPlaying,
      isPaused: false,
      progress: (next / Math.max(1, this.sentences.length)) * 100,
    });
    if (wasPlaying) this.speakCurrentSentence();
  }

  skipForward(owner?: string): void {
    this.step(1, owner);
  }

  skipBackward(owner?: string): void {
    this.step(-1, owner);
  }

  /**
   * Speak a one-off string (word pronunciation, selected text). Playback of
   * the article is paused first so the two voices never overlap.
   */
  speakOnce(text: string, options: SpeakOptions = {}): boolean {
    if (!this.isSupported() || !text.trim()) return false;
    const synth = this.synth;
    if (!synth) return false;
    // Only cancel when there is actually something to stop. Cancelling an idle
    // engine forces the next utterance onto a timer, which breaks gesture-bound
    // engines such as iOS Safari.
    if (this.hasStarted || this.currentUtterance || isSynthesisActive(synth) || this.currentState.isPlaying) {
      this.halt();
    } else {
      speechGeneration += 1;
      this.stopKeepAlive();
    }
    this.hasStarted = false;

    // Temporarily override settings for the preview without mutating the
    // article playback preferences.
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = Math.max(0.5, Math.min(2, options.rate ?? this.speed));
    utterance.pitch = Math.max(0, Math.min(2, options.pitch ?? this.pitch));
    utterance.lang = options.lang || this.lang;
    const voice = this.findVoice(options.voiceURI ?? this.voiceURI);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || utterance.lang;
    }
    utterance.onerror = this.handleError;
    scheduleAfterCancel(synth, utterance);
    return true;
  }

  getSentences(): Sentence[] {
    return [...this.sentences];
  }

  /** Word tokens of the currently spoken sentence, with absolute offsets. */
  getCurrentWordTokens(): (WordToken & { absoluteStart: number })[] {
    const sentence = this.sentences[this.currentState.currentSentenceIndex];
    if (!sentence) return [];
    return splitWords(sentence.text).map((token) => ({
      ...token,
      absoluteStart: sentence.start + token.start,
    }));
  }

  /** Absolute offset of the word currently being spoken, or -1. */
  getCurrentWordOffset(): number {
    const tokens = this.getCurrentWordTokens();
    const token = tokens.find((candidate) => candidate.wordIndex === this.currentState.currentWordIndex);
    return token ? token.absoluteStart : -1;
  }

  getState(): PlaybackState {
    return { ...this.currentState };
  }

  getCurrentSentence(): Sentence | null {
    return this.sentences[this.currentState.currentSentenceIndex] ?? null;
  }

  destroy(): void {
    this.stopKeepAlive();
    this.halt();
    this.owner = null;
    this.currentUtterance = null;
    this.stateCallbacks.clear();
    this.isInitialized = false;
    this.hasStarted = false;
    this.sentences = [];
    this.originalText = '';
    this.updateState({ owner: null, currentSentenceIndex: 0, currentWordIndex: -1, progress: 0 });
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
