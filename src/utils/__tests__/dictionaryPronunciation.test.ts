import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { playPronunciation } from '../dictionary';

class MockUtterance {
  text: string;
  lang = '';
  rate = 1;
  pitch = 1;
  voice: SpeechSynthesisVoice | null = null;
  onstart: ((event: SpeechSynthesisEvent) => void) | null = null;
  onend: ((event: SpeechSynthesisEvent) => void) | null = null;
  onerror: ((event: SpeechSynthesisErrorEvent) => void) | null = null;
  onboundary: ((event: SpeechSynthesisEvent) => void) | null = null;

  constructor(text: string) {
    this.text = text;
  }
}

interface MockSynth {
  speak: ReturnType<typeof vi.fn>;
  cancel: ReturnType<typeof vi.fn>;
  resume: ReturnType<typeof vi.fn>;
  getVoices: ReturnType<typeof vi.fn>;
  paused: boolean;
}

let synth: MockSynth;

class MockAudio {
  static instances: MockAudio[] = [];
  static playImpl: (instance: MockAudio) => Promise<void> = () => Promise.resolve();

  src: string;
  preload = '';
  paused = true;
  listeners: Record<string, Array<() => void>> = {};

  constructor(src: string) {
    this.src = src;
    MockAudio.instances.push(this);
  }

  addEventListener(type: string, handler: () => void): void {
    (this.listeners[type] ??= []).push(handler);
  }

  play(): Promise<void> {
    return MockAudio.playImpl(this);
  }

  pause(): void {
    this.paused = true;
  }

  emit(type: string): void {
    this.listeners[type]?.forEach((handler) => handler());
  }
}

function installMocks(): void {
  synth = {
    speak: vi.fn(),
    cancel: vi.fn(),
    resume: vi.fn(),
    getVoices: vi.fn(() => []),
    paused: false,
  };
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    writable: true,
    value: synth,
  });
  Object.defineProperty(window, 'SpeechSynthesisUtterance', {
    configurable: true,
    writable: true,
    value: MockUtterance,
  });
  Object.defineProperty(window, 'Audio', {
    configurable: true,
    writable: true,
    value: MockAudio,
  });
}

describe('playPronunciation fallback', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    MockAudio.instances = [];
    MockAudio.playImpl = () => Promise.resolve();
    installMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
    Reflect.deleteProperty(window, 'speechSynthesis');
    Reflect.deleteProperty(window, 'SpeechSynthesisUtterance');
    Reflect.deleteProperty(window, 'Audio');
  });

  it('falls back to en-US TTS when remote audio playback rejects', async () => {
    const onError = vi.fn();
    MockAudio.playImpl = () => Promise.reject(new Error('429 Too Many Requests'));

    playPronunciation('hello', 'https://api.example.com/hello.mp3', onError);
    await Promise.resolve(); // flush play().catch()
    vi.advanceTimersByTime(24);

    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.speak).toHaveBeenCalledTimes(1);
    const utterance = synth.speak.mock.calls[0][0] as MockUtterance;
    expect(utterance.text).toBe('hello');
    expect(utterance.lang).toBe('en-US');
    expect(onError).not.toHaveBeenCalled();
  });

  it('falls back to TTS when the audio element fires an error event', async () => {
    MockAudio.playImpl = () => Promise.resolve();
    playPronunciation('world', 'https://api.example.com/world.mp3');
    MockAudio.instances[0].emit('error');
    vi.advanceTimersByTime(24);

    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect((synth.speak.mock.calls[0][0] as MockUtterance).text).toBe('world');
  });

  it('uses TTS directly when no audio URL is provided', () => {
    playPronunciation('read');
    vi.advanceTimersByTime(24);
    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect((synth.speak.mock.calls[0][0] as MockUtterance).text).toBe('read');
  });

  it('surfaces a subtle Chinese error only when both audio and TTS fail', async () => {
    const onError = vi.fn();
    MockAudio.playImpl = () => Promise.reject(new Error('offline'));
    playPronunciation('hello', 'https://api.example.com/hello.mp3', onError);
    await Promise.resolve();
    vi.advanceTimersByTime(24);

    expect(synth.speak).toHaveBeenCalledTimes(1);
    const utterance = synth.speak.mock.calls[0][0] as MockUtterance;
    utterance.onerror?.({ error: 'synthesis-failed' } as SpeechSynthesisErrorEvent);

    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0][0]).toContain('失败');
  });

  it('reports unsupported browsers in Chinese', () => {
    const onError = vi.fn();
    Reflect.deleteProperty(window, 'speechSynthesis');
    playPronunciation('hello', undefined, onError);
    expect(onError).toHaveBeenCalledWith('当前浏览器不支持语音合成');
  });
});
