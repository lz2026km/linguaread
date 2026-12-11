import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TTSKaraokeService, cancelScheduledSpeech, speakTextDirect } from '../ttsKaraoke';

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
  pause: ReturnType<typeof vi.fn>;
  getVoices: ReturnType<typeof vi.fn>;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  paused: boolean;
}

function installSpeechMock(voices: SpeechSynthesisVoice[] = []): MockSynth {
  const synth: MockSynth = {
    speak: vi.fn(),
    cancel: vi.fn(),
    resume: vi.fn(),
    pause: vi.fn(),
    getVoices: vi.fn(() => voices),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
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
  return synth;
}

function uninstallSpeechMock(): void {
  cancelScheduledSpeech();
  Reflect.deleteProperty(window, 'speechSynthesis');
  Reflect.deleteProperty(window, 'SpeechSynthesisUtterance');
}

describe('ttsKaraoke speak reliability', () => {
  let synth: MockSynth;

  beforeEach(() => {
    vi.useFakeTimers();
    synth = installSpeechMock();
  });

  afterEach(() => {
    uninstallSpeechMock();
    vi.useRealTimers();
  });

  it('cancel → speak still calls speak (speak is deferred to the next task)', () => {
    const service = new TTSKaraokeService();
    expect(service.initialize('Hello world. Bye now.')).toBe(true);

    service.play('test-owner');
    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.resume).toHaveBeenCalled();
    // Same-tick speak is the exact Chrome drop the fix avoids.
    expect(synth.speak).not.toHaveBeenCalled();

    vi.advanceTimersByTime(24);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect((synth.speak.mock.calls[0][0] as MockUtterance).text).toContain('Hello');
  });

  it('speakOnce also speaks after cancel', () => {
    const service = new TTSKaraokeService();
    expect(service.speakOnce('look', { lang: 'en-US' })).toBe(true);
    vi.advanceTimersByTime(24);
    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect((synth.speak.mock.calls[0][0] as MockUtterance).text).toBe('look');
  });

  it('empty getVoices() still speaks with an en-US language tag', () => {
    synth.getVoices.mockReturnValue([]);
    const ok = speakTextDirect('hello', { lang: 'en-US', rate: 0.9, delay: 0 });
    expect(ok).toBe(true);

    vi.advanceTimersByTime(0);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    const utterance = synth.speak.mock.calls[0][0] as MockUtterance;
    expect(utterance.lang).toBe('en-US');
    expect(utterance.rate).toBe(0.9);
    expect(utterance.voice).toBeNull();
  });

  it('resumes a paused engine before speaking', () => {
    synth.paused = true;
    speakTextDirect('hello', { delay: 0 });
    vi.advanceTimersByTime(0);

    // once during cancel/resume, once inside the deferred fire()
    expect(synth.resume).toHaveBeenCalledTimes(2);
    expect(synth.paused).toBe(true); // mock keeps the flag; resume was still called
    expect(synth.speak).toHaveBeenCalledTimes(1);
  });

  it('a newer speak invalidates a stale scheduled utterance (generation token)', () => {
    speakTextDirect('first', { delay: 24 });
    speakTextDirect('second', { delay: 24 });
    vi.advanceTimersByTime(100);

    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect((synth.speak.mock.calls[0][0] as MockUtterance).text).toBe('second');
  });

  it('cancelScheduledSpeech prevents a pending utterance from speaking', () => {
    speakTextDirect('pending', { delay: 24 });
    cancelScheduledSpeech();
    vi.advanceTimersByTime(100);
    expect(synth.speak).not.toHaveBeenCalled();
  });

  it('returns false when speech synthesis is unavailable', () => {
    Reflect.deleteProperty(window, 'speechSynthesis');
    expect(speakTextDirect('hello', { delay: 0 })).toBe(false);
    expect(synth.speak).not.toHaveBeenCalled();
  });
});
