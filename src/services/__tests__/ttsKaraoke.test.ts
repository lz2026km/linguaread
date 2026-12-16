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
  speaking: boolean;
  pending: boolean;
}

function installSpeechMock(voices: SpeechSynthesisVoice[] = []): MockSynth {
  const synth: MockSynth = {
    speak: vi.fn(() => {
      synth.speaking = true;
    }),
    cancel: vi.fn(() => {
      synth.speaking = false;
      synth.pending = false;
    }),
    resume: vi.fn(),
    pause: vi.fn(),
    getVoices: vi.fn(() => voices),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    paused: false,
    speaking: false,
    pending: false,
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
  let clockOffset = 0;

  beforeEach(() => {
    // Move fake time well past any module-level `lastCancelAt` from prior tests.
    clockOffset += 60_000;
    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + clockOffset);
    synth = installSpeechMock();
  });

  afterEach(() => {
    uninstallSpeechMock();
    vi.useRealTimers();
  });

  it('speaks synchronously on an idle engine (keeps the user gesture, iOS-safe)', () => {
    const service = new TTSKaraokeService();
    expect(service.initialize('Hello world. Bye now.')).toBe(true);

    service.play('test-owner');
    // Idle engine: no cancel required and speak happens inside the gesture.
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect(synth.speak.mock.calls[0]?.[0]?.text).toContain('Hello');
  });

  it('cancels active speech first, then speaks on the next task (Chrome drop workaround)', () => {
    synth.speaking = true; // something is already being spoken
    const service = new TTSKaraokeService();
    expect(service.initialize('Hello world. Bye now.')).toBe(true);

    service.play('test-owner');
    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.resume).toHaveBeenCalled();
    expect(synth.speak).not.toHaveBeenCalled();

    vi.advanceTimersByTime(24);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect(synth.speak.mock.calls[0]?.[0]?.text).toContain('Hello');
  });

  it('speakOnce on an idle engine speaks immediately without cancelling', () => {
    const service = new TTSKaraokeService();
    expect(service.speakOnce('look', { lang: 'en-US' })).toBe(true);
    expect(synth.cancel).not.toHaveBeenCalled();
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect(synth.speak.mock.calls[0]?.[0]?.text).toBe('look');
  });

  it('speakOnce interrupts active playback and speaks after cancel', () => {
    synth.speaking = true;
    const service = new TTSKaraokeService();
    expect(service.speakOnce('look', { lang: 'en-US' })).toBe(true);
    expect(synth.cancel).toHaveBeenCalled();
    expect(synth.speak).not.toHaveBeenCalled();
    vi.advanceTimersByTime(24);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect(synth.speak.mock.calls[0]?.[0]?.text).toBe('look');
  });

  it('empty getVoices() still speaks with an en-US language tag', () => {
    synth.getVoices.mockReturnValue([]);
    const ok = speakTextDirect('hello', { lang: 'en-US', rate: 0.9 });
    expect(ok).toBe(true);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    const utterance = synth.speak.mock.calls[0]?.[0] as MockUtterance;
    expect(utterance.lang).toBe('en-US');
    expect(utterance.rate).toBe(0.9);
    expect(utterance.voice).toBeNull();
  });

  it('resumes a paused engine before speaking', () => {
    synth.paused = true;
    speakTextDirect('hello');
    expect(synth.resume).toHaveBeenCalled();
    expect(synth.pause).not.toHaveBeenCalled();
    expect(synth.speak).toHaveBeenCalledTimes(1);
  });

  it('a newer speak invalidates a stale deferred utterance (generation token)', () => {
    synth.speaking = true; // force the deferred path
    speakTextDirect('first', { delay: 24 });
    speakTextDirect('second', { delay: 24 });
    vi.advanceTimersByTime(100);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    expect(synth.speak.mock.calls[0]?.[0]?.text).toBe('second');
  });

  it('cancelScheduledSpeech prevents a pending defer from speaking', () => {
    synth.speaking = true;
    speakTextDirect('pending', { delay: 24 });
    cancelScheduledSpeech();
    vi.advanceTimersByTime(400);
    expect(synth.speak).not.toHaveBeenCalled();
  });

  it('watchdog retries once when the engine silently drops an utterance', () => {
    // A synth whose speak() is silently ignored: speaking/pending stay false.
    synth.speak.mockImplementation(() => undefined);
    speakTextDirect('hello');
    expect(synth.speak).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(300);
    expect(synth.speak).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(1000);
    expect(synth.speak).toHaveBeenCalledTimes(2);
  });

  it('returns false when speech synthesis is unavailable', () => {
    Reflect.deleteProperty(window, 'speechSynthesis');
    expect(speakTextDirect('hello')).toBe(false);
    expect(synth.speak).not.toHaveBeenCalled();
  });
});
