import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getTTSKaraokeService,
  type PlaybackState,
  type Sentence,
} from '../services/ttsKaraoke';

export interface TTSSettings {
  speed: number;
  voiceURI: string;
}

const SETTINGS_KEY = 'linguaread_reader_tts';
const DEFAULT_SETTINGS: TTSSettings = { speed: 1, voiceURI: '' };
let voicePatchInstalled = false;

function loadSettings(): TTSSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<TTSSettings>;
    return {
      speed: typeof parsed.speed === 'number' ? Math.min(2, Math.max(0.5, parsed.speed)) : 1,
      voiceURI: typeof parsed.voiceURI === 'string' ? parsed.voiceURI : '',
    };
  } catch (error) {
    console.error('[useReaderTTS] Could not load TTS settings:', error);
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(settings: TTSSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('[useReaderTTS] Could not save TTS settings:', error);
  }
}

/**
 * Install a single, module-scoped voice patch. The karaoke service creates
 * utterances internally and has no voice setter, so we apply the persisted
 * voice at speak() time without modifying the service (owned by another team).
 */
function installVoicePatch(): void {
  if (voicePatchInstalled || typeof window === 'undefined' || !window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  const originalSpeak = synth.speak.bind(synth);
  synth.speak = (utterance: SpeechSynthesisUtterance) => {
    try {
      const { voiceURI } = loadSettings();
      if (voiceURI) {
        const voice = synth.getVoices().find((candidate) => candidate.voiceURI === voiceURI);
        if (voice) utterance.voice = voice;
      }
    } catch (error) {
      console.error('[useReaderTTS] Could not apply saved voice:', error);
    }
    originalSpeak(utterance);
  };
  voicePatchInstalled = true;
}

export interface ReaderTTSApi {
  state: PlaybackState;
  sentences: Sentence[];
  voices: SpeechSynthesisVoice[];
  settings: TTSSettings;
  error: string;
  isSupported: boolean;
  sleepMinutes: number;
  sleepRemainingSeconds: number;
  loopSentenceIndex: number | null;
  loopTarget: number;
  rangeStart: number | null;
  rangeEnd: number | null;
  initialize: (text: string) => boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  stop: () => void;
  skipForward: () => void;
  skipBackward: () => void;
  setSpeed: (speed: number) => void;
  setVoice: (voiceURI: string) => void;
  setSleepTimer: (minutes: number) => void;
  setSentenceLoop: (index: number | null, times?: number) => void;
  setRange: (start: number | null, end: number | null) => void;
  clearError: () => void;
}

/**
 * A single hook that owns all reader TTS playback. It wraps the shared
 * karaoke service and adds persisted speed / voice, a sleep timer, sentence
 * repeat and A-B range repeat on top of it.
 */
export function useReaderTTS(text: string): ReaderTTSApi {
  const service = useMemo(() => getTTSKaraokeService(), []);
  const [state, setState] = useState<PlaybackState>(() => service.getState());
  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [settings, setSettings] = useState<TTSSettings>(() => loadSettings());
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [error, setError] = useState('');
  const [sleepMinutes, setSleepMinutesState] = useState(0);
  const [sleepRemainingSeconds, setSleepRemainingSeconds] = useState(0);
  const [loopSentenceIndex, setLoopSentenceIndex] = useState<number | null>(null);
  const [loopTarget, setLoopTarget] = useState(1);
  const [rangeStart, setRangeStart] = useState<number | null>(null);
  const [rangeEnd, setRangeEnd] = useState<number | null>(null);
  const loopCountRef = useRef(0);
  const previousIndexRef = useRef(0);
  const sleepDeadlineRef = useRef<number | null>(null);
  const loopRef = useRef(loopSentenceIndex);
  loopRef.current = loopSentenceIndex;
  const rangeRef = useRef({ start: rangeStart, end: rangeEnd });
  rangeRef.current = { start: rangeStart, end: rangeEnd };
  const loopTargetRef = useRef(loopTarget);
  loopTargetRef.current = loopTarget;

  const isSupported = useMemo(() => {
    try {
      return service.isSupported();
    } catch (error) {
      console.error('[useReaderTTS] Could not detect TTS support:', error);
      return false;
    }
  }, [service]);

  useEffect(() => {
    installVoicePatch();
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const refresh = () => setVoices(window.speechSynthesis.getVoices());
    refresh();
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', refresh);
  }, []);

  useEffect(() => {
    const unsubscribe = service.onStateChange(setState);
    return unsubscribe;
  }, [service]);

  useEffect(() => {
    service.setSpeed(settings.speed);
  }, [service, settings.speed]);

  useEffect(() => {
    if (!text) return;
    try {
      if (!service.initialize(text)) {
        setError('当前浏览器不支持语音合成');
      } else {
        setSentences(service.getSentences());
      }
    } catch {
      setError('朗读服务初始化失败');
    }
  }, [service, text]);

  // Sleep timer: tick every second and stop playback when the deadline passes.
  useEffect(() => {
    if (!sleepDeadlineRef.current) return;
    const interval = window.setInterval(() => {
      const deadline = sleepDeadlineRef.current;
      if (!deadline) return;
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSleepRemainingSeconds(remaining);
      if (remaining === 0) {
        service.stop();
        sleepDeadlineRef.current = null;
        setSleepMinutesState(0);
        setSleepRemainingSeconds(0);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [service, sleepMinutes]);

  // Sentence loop / A-B repeat: rewind when playback crosses a boundary.
  useEffect(() => {
    const previous = previousIndexRef.current;
    const current = state.currentSentenceIndex;
    previousIndexRef.current = current;
    if (current === previous || !state.isPlaying) return;

    const loopIndex = loopRef.current;
    const range = rangeRef.current;
    if (loopIndex !== null && previous === loopIndex && current > loopIndex) {
      loopCountRef.current += 1;
      if (loopCountRef.current >= loopTargetRef.current) {
        setLoopSentenceIndex(null);
        loopCountRef.current = 0;
        return;
      }
      service.skipBackward();
      return;
    }
    if (range.start !== null && range.end !== null && current > range.end) {
      service.stop();
      service.skipForward();
      for (let i = 0; i <= range.start; i += 1) service.skipForward();
      service.play();
    }
  }, [service, state.currentSentenceIndex, state.isPlaying]);

  const initialize = useCallback(
    (value: string) => {
      try {
        const ok = service.initialize(value);
        if (ok) {
          setSentences(service.getSentences());
          setError('');
        } else {
          setError('当前浏览器不支持语音合成');
        }
        return ok;
      } catch {
        setError('朗读服务不可用');
        return false;
      }
    },
    [service]
  );

  const play = useCallback(() => {
    try {
      service.play();
    } catch {
      setError('播放失败，请重试');
    }
  }, [service]);

  const pause = useCallback(() => service.pause(), [service]);
  const toggle = useCallback(() => {
    try {
      service.togglePlayPause();
    } catch {
      setError('播放失败，请重试');
    }
  }, [service]);
  const stop = useCallback(() => service.stop(), [service]);
  const skipForward = useCallback(() => service.skipForward(), [service]);
  const skipBackward = useCallback(() => service.skipBackward(), [service]);

  const setSpeed = useCallback((speed: number) => {
    const next = { ...loadSettings(), speed: Math.min(2, Math.max(0.5, speed)) };
    setSettings(next);
    saveSettings(next);
  }, []);

  const setVoice = useCallback((voiceURI: string) => {
    const next = { ...loadSettings(), voiceURI };
    setSettings(next);
    saveSettings(next);
  }, []);

  const setSleepTimer = useCallback((minutes: number) => {
    const value = Math.max(0, Math.min(120, Math.round(minutes)));
    setSleepMinutesState(value);
    if (value === 0) {
      sleepDeadlineRef.current = null;
      setSleepRemainingSeconds(0);
    } else {
      sleepDeadlineRef.current = Date.now() + value * 60_000;
      setSleepRemainingSeconds(value * 60);
    }
  }, []);

  const setSentenceLoop = useCallback((index: number | null, times = 1) => {
    setLoopSentenceIndex(index);
    setLoopTarget(Math.max(1, Math.min(20, times)));
    loopCountRef.current = 0;
  }, []);

  const setRange = useCallback((start: number | null, end: number | null) => {
    setRangeStart(start);
    setRangeEnd(end);
  }, []);

  const clearError = useCallback(() => setError(''), []);

  return {
    state,
    sentences,
    voices,
    settings,
    error,
    isSupported,
    sleepMinutes,
    sleepRemainingSeconds,
    loopSentenceIndex,
    loopTarget,
    rangeStart,
    rangeEnd,
    initialize,
    play,
    pause,
    toggle,
    stop,
    skipForward,
    skipBackward,
    setSpeed,
    setVoice,
    setSleepTimer,
    setSentenceLoop,
    setRange,
    clearError,
  };
}

export default useReaderTTS;
