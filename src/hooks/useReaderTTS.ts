import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getTTSKaraokeService,
  type PlaybackState,
  type Sentence,
  type SpeakOptions,
} from '../services/ttsKaraoke';
import { SLEEP_TIMER_OPTIONS, TTS_DEFAULTS, TTS_LIMITS } from '../constants/defaults';

export interface TTSSettings {
  speed: number;
  voiceURI: string;
  pitch: number;
}

/** Sleep-timer presets (minutes). 0 means "off". */
export { SLEEP_TIMER_OPTIONS };

const SETTINGS_KEY = 'linguaread_reader_tts';
const EXTRAS_KEY = 'linguaread_reader_tts_extras';

/** 朗读默认参数（语速 0.95 / 音调 1 / 自动语音），供设置页与测试复用。 */
export const DEFAULT_SETTINGS: TTSSettings = {
  speed: TTS_DEFAULTS.speed,
  voiceURI: TTS_DEFAULTS.voiceURI,
  pitch: TTS_DEFAULTS.pitch,
};

interface PersistedExtras {
  sleepEndsAt: number | null;
  loopSentenceIndex: number | null;
  loopTarget: number;
  rangeStart: number | null;
  rangeEnd: number | null;
}

function clampSpeed(value: number): number {
  return Math.min(TTS_LIMITS.maxSpeed, Math.max(TTS_LIMITS.minSpeed, value));
}

function clampPitch(value: number): number {
  return Math.min(TTS_LIMITS.maxPitch, Math.max(TTS_LIMITS.minPitch, value));
}

/** 读取已保存的朗读参数：缺失/损坏的字段回退到新默认值，已有值保持原样。 */
export function loadSettings(): TTSSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<TTSSettings>;
    return {
      speed: typeof parsed.speed === 'number' && Number.isFinite(parsed.speed) ? clampSpeed(parsed.speed) : DEFAULT_SETTINGS.speed,
      voiceURI: typeof parsed.voiceURI === 'string' ? parsed.voiceURI : DEFAULT_SETTINGS.voiceURI,
      pitch: typeof parsed.pitch === 'number' && Number.isFinite(parsed.pitch) ? clampPitch(parsed.pitch) : DEFAULT_SETTINGS.pitch,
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

function defaultExtras(): PersistedExtras {
  return {
    sleepEndsAt: null,
    loopSentenceIndex: null,
    loopTarget: TTS_DEFAULTS.loopTarget,
    rangeStart: null,
    rangeEnd: null,
  };
}

function loadExtras(): PersistedExtras {
  try {
    const raw = localStorage.getItem(EXTRAS_KEY);
    if (!raw) return defaultExtras();
    const parsed = JSON.parse(raw) as Partial<PersistedExtras>;
    return {
      sleepEndsAt: typeof parsed.sleepEndsAt === 'number' ? parsed.sleepEndsAt : null,
      loopSentenceIndex:
        typeof parsed.loopSentenceIndex === 'number' ? parsed.loopSentenceIndex : null,
      loopTarget:
        typeof parsed.loopTarget === 'number' && Number.isFinite(parsed.loopTarget)
          ? Math.max(1, Math.min(TTS_LIMITS.maxLoopTarget, Math.round(parsed.loopTarget)))
          : TTS_DEFAULTS.loopTarget,
      rangeStart: typeof parsed.rangeStart === 'number' ? parsed.rangeStart : null,
      rangeEnd: typeof parsed.rangeEnd === 'number' ? parsed.rangeEnd : null,
    };
  } catch {
    return defaultExtras();
  }
}

function saveExtras(extras: PersistedExtras): void {
  try {
    localStorage.setItem(EXTRAS_KEY, JSON.stringify(extras));
  } catch (error) {
   console.warn('[useReaderTTS.ts] Ignored error:', error);
 }
}

let ownerCounter = 0;

function makeOwnerId(): string {
  ownerCounter += 1;
  try {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return `reader-tts-${crypto.randomUUID()}`;
    }
  } catch (error) {
   console.warn('[useReaderTTS.ts] Ignored error:', error);
 }
  return `reader-tts-${Date.now()}-${ownerCounter}`;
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
  initialize: (text: string, options?: { reset?: boolean }) => boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  stop: () => void;
  skipForward: () => void;
  skipBackward: () => void;
  seek: (index: number) => void;
  setSpeed: (speed: number) => void;
  setVoice: (voiceURI: string) => void;
  setPitch: (pitch: number) => void;
  setSleepTimer: (minutes: number) => void;
  setSentenceLoop: (index: number | null, times?: number) => void;
  setRange: (start: number | null, end: number | null) => void;
  speakText: (text: string, options?: SpeakOptions) => boolean;
  previewVoice: (voiceURI: string) => void;
  clearError: () => void;
}

/**
 * A single hook that owns all reader TTS playback. It wraps the shared
 * karaoke service and adds persisted speed / voice / pitch, a persisted sleep
 * timer, sentence repeat and A-B range repeat on top of it. Playback ownership
 * is acquired explicitly so the reader body, the read-along panel and the page
 * karaoke bar never speak at the same time.
 */
export function useReaderTTS(text: string): ReaderTTSApi {
  const service = useMemo(() => getTTSKaraokeService(), []);
  const ownerId = useMemo(makeOwnerId, []);
  const [state, setState] = useState<PlaybackState>(() => service.getState());
  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [settings, setSettings] = useState<TTSSettings>(() => loadSettings());
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [error, setError] = useState('');
  const initialExtras = useMemo(loadExtras, []);
  const [sleepMinutes, setSleepMinutesState] = useState<number>(TTS_DEFAULTS.sleepMinutes);
  const [sleepRemainingSeconds, setSleepRemainingSeconds] = useState(0);
  const [loopSentenceIndex, setLoopSentenceIndex] = useState<number | null>(
    initialExtras.loopSentenceIndex
  );
  const [loopTarget, setLoopTarget] = useState(initialExtras.loopTarget);
  const [rangeStart, setRangeStart] = useState<number | null>(initialExtras.rangeStart);
  const [rangeEnd, setRangeEnd] = useState<number | null>(initialExtras.rangeEnd);
  const loopCountRef = useRef(0);
  const previousIndexRef = useRef(0);
  const sleepDeadlineRef = useRef<number | null>(initialExtras.sleepEndsAt);
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const loopRef = useRef(loopSentenceIndex);
  loopRef.current = loopSentenceIndex;
  const rangeRef = useRef({ start: rangeStart, end: rangeEnd });
  rangeRef.current = { start: rangeStart, end: rangeEnd };
  const loopTargetRef = useRef(loopTarget);
  loopTargetRef.current = loopTarget;
  const savedExtrasRef = useRef<PersistedExtras>(initialExtras);

  // Recomputed every render (the voices effect below also triggers a render)
  // so browsers that expose speechSynthesis late are detected, not stuck false.
  const isSupported = (() => {
    try {
      return service.isSupported();
    } catch (error) {
      console.error('[useReaderTTS] Could not detect TTS support:', error);
      return false;
    }
  })();

  // Voices: initial read, voiceschanged listener plus a bounded fallback poll
  // for browsers that populate the list asynchronously without firing events.
  useEffect(() => {
    const synth = typeof window === 'undefined' ? null : window.speechSynthesis;
    if (!synth) return;
    let attempts = 0;
    let poll: number | null = null;
    const refresh = () => {
      const available = synth.getVoices();
      setVoices(available);
      return available.length;
    };
    if (refresh() === 0) {
      poll = window.setInterval(() => {
        attempts += 1;
        if (refresh() > 0 || attempts >= 12) {
          if (poll) window.clearInterval(poll);
          poll = null;
        }
      }, 250);
    }
    synth.addEventListener?.('voiceschanged', refresh);
    return () => {
      if (poll) window.clearInterval(poll);
      // `synth` is captured so cleanup is safe even if the API is replaced.
      synth.removeEventListener?.('voiceschanged', refresh);
    };
  }, []);

  // A persisted voiceURI may no longer exist (voice pack changed / browser
  // update). Migrate it to a valid English voice so previews never go silent.
  useEffect(() => {
    if (voices.length === 0) return;
    const currentURI = settingsRef.current.voiceURI;
    if (!currentURI || voices.some((voice) => voice.voiceURI === currentURI)) return;
    const english = voices.filter((voice) => /^en(-|_)?/i.test(voice.lang || ''));
    const pool = english.length > 0 ? english : voices;
    const fallback = pool.find((voice) => /^en-us$/i.test(voice.lang || '')) ?? pool[0];
    if (!fallback) return;
    const next = { ...settingsRef.current, voiceURI: fallback.voiceURI };
    setSettings(next);
    saveSettings(next);
  }, [voices]);

  useEffect(() => {
    const unsubscribe = service.onStateChange(setState);
    return unsubscribe;
  }, [service]);

  // Push persisted audio settings into the engine.
  useEffect(() => {
    service.setSpeed(settings.speed);
    service.setPitch(settings.pitch);
    service.setVoice(settings.voiceURI);
  }, [service, settings.speed, settings.pitch, settings.voiceURI]);

  // Surface engine errors in the UI.
  useEffect(() => {
    if (state.error && state.error !== error) setError(state.error);
  }, [state.error, error]);

  // Initialize text. The service keeps its position for the same text, so a
  // re-render does not restart playback from the beginning.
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
    const deadline = sleepDeadlineRef.current;
    if (!deadline) {
      setSleepRemainingSeconds(0);
      setSleepMinutesState(0);
      return;
    }
    const tick = () => {
      const target = sleepDeadlineRef.current;
      if (!target) return;
      const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      setSleepRemainingSeconds(remaining);
      setSleepMinutesState(Math.ceil(remaining / 60));
      if (remaining === 0) {
        service.stop(ownerId);
        sleepDeadlineRef.current = null;
        setSleepMinutesState(0);
        setSleepRemainingSeconds(0);
      }
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [service, ownerId, sleepMinutes]);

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
      service.seek(loopIndex, ownerId);
      return;
    }
    if (range.start !== null && range.end !== null && current > range.end) {
      service.seek(range.start, ownerId);
    }
  }, [service, ownerId, state.currentSentenceIndex, state.isPlaying]);

  // Persist repeat / sleep configuration whenever it changes.
  useEffect(() => {
    const extras: PersistedExtras = {
      sleepEndsAt: sleepDeadlineRef.current,
      loopSentenceIndex,
      loopTarget,
      rangeStart,
      rangeEnd,
    };
    savedExtrasRef.current = extras;
    saveExtras(extras);
  }, [loopSentenceIndex, loopTarget, rangeStart, rangeEnd, sleepMinutes]);

  // Release ownership on unmount so another reader UI can take over.
  useEffect(() => {
    return () => {
      saveExtras(savedExtrasRef.current);
      service.release(ownerId);
    };
  }, [service, ownerId]);

  const initialize = useCallback(
    (value: string, options?: { reset?: boolean }) => {
      try {
        const ok = service.initialize(value, options);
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
      service.acquire(ownerId);
      service.play(ownerId);
    } catch {
      setError('播放失败，请重试');
    }
  }, [service, ownerId]);

  const pause = useCallback(() => service.pause(ownerId), [service, ownerId]);
  const toggle = useCallback(() => {
    try {
      if (state.isPlaying) {
        service.pause(ownerId);
      } else {
        service.acquire(ownerId);
        service.play(ownerId);
      }
    } catch {
      setError('播放失败，请重试');
    }
  }, [service, ownerId, state.isPlaying]);
  const stop = useCallback(() => service.stop(ownerId), [service, ownerId]);
  const skipForward = useCallback(() => service.skipForward(ownerId), [service, ownerId]);
  const skipBackward = useCallback(() => service.skipBackward(ownerId), [service, ownerId]);
  const seek = useCallback(
    (index: number) => {
      service.acquire(ownerId);
      service.seek(index, ownerId);
    },
    [service, ownerId]
  );

  const setSpeed = useCallback((speed: number) => {
    const next = { ...settingsRef.current, speed: clampSpeed(speed) };
    setSettings(next);
    saveSettings(next);
  }, []);

  const setVoice = useCallback((voiceURI: string) => {
    const next = { ...settingsRef.current, voiceURI };
    setSettings(next);
    saveSettings(next);
  }, []);

  const setPitch = useCallback((pitch: number) => {
    const next = { ...settingsRef.current, pitch: clampPitch(pitch) };
    setSettings(next);
    saveSettings(next);
  }, []);

  const setSleepTimer = useCallback((minutes: number) => {
    const value = Math.max(0, Math.min(TTS_LIMITS.maxSleepMinutes, Math.round(minutes)));
    setSleepMinutesState(value);
    if (value === 0) {
      sleepDeadlineRef.current = null;
      setSleepRemainingSeconds(0);
    } else {
      sleepDeadlineRef.current = Date.now() + value * 60_000;
      setSleepRemainingSeconds(value * 60);
    }
    // Persist immediately so a reload during the countdown keeps the timer.
    saveExtras({
      ...savedExtrasRef.current,
      sleepEndsAt: sleepDeadlineRef.current,
    });
  }, []);

  const setSentenceLoop = useCallback(
    (index: number | null, times = TTS_DEFAULTS.loopTarget) => {
      setLoopSentenceIndex(index);
      setLoopTarget(Math.max(1, Math.min(TTS_LIMITS.maxLoopTarget, times)));
      loopCountRef.current = 0;
      if (index !== null) {
        service.acquire(ownerId);
        service.seek(index, ownerId);
      }
    },
    [service, ownerId]
  );

  const setRange = useCallback((start: number | null, end: number | null) => {
    if (start !== null && end !== null && start > end) {
      setRangeStart(end);
      setRangeEnd(start);
      return;
    }
    setRangeStart(start);
    setRangeEnd(end);
  }, []);

  const speakText = useCallback(
    (value: string, options: SpeakOptions = {}) => {
      const current = settingsRef.current;
      const ok = service.speakOnce(value, {
        voiceURI: current.voiceURI,
        rate: options.rate ?? current.speed,
        pitch: options.pitch ?? current.pitch,
        ...options,
      });
      if (!ok) setError('当前浏览器不支持语音合成');
      return ok;
    },
    [service]
  );

  const previewVoice = useCallback(
    (voiceURI: string) => {
      const current = settingsRef.current;
      const ok = service.speakOnce('Hello, this is how I sound when reading your article.', {
        voiceURI,
        rate: current.speed,
        pitch: current.pitch,
      });
      if (!ok) setError('当前浏览器不支持语音合成');
    },
    [service]
  );

  const clearError = useCallback(() => {
    setError('');
    service.clearError();
  }, [service]);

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
    seek,
    setSpeed,
    setVoice,
    setPitch,
    setSleepTimer,
    setSentenceLoop,
    setRange,
    speakText,
    previewVoice,
    clearError,
  };
}

export default useReaderTTS;
