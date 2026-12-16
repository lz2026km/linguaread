import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSpeechSynthesis } from '../useSpeechSynthesis';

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
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  paused: boolean;
}

let synth: MockSynth;

function installSpeechMock(): MockSynth {
  const value: MockSynth = {
    speak: vi.fn(),
    cancel: vi.fn(),
    resume: vi.fn(),
    getVoices: vi.fn(() => []),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    paused: false,
  };
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    writable: true,
    value,
  });
  Object.defineProperty(window, 'SpeechSynthesisUtterance', {
    configurable: true,
    writable: true,
    value: MockUtterance,
  });
  return value;
}

describe('useSpeechSynthesis', () => {
  beforeEach(() => {
    localStorage.clear();
    synth = installSpeechMock();
  });

  afterEach(() => {
    Reflect.deleteProperty(window, 'speechSynthesis');
    Reflect.deleteProperty(window, 'SpeechSynthesisUtterance');
    vi.restoreAllMocks();
  });

  it('speak() produces an utterance on an idle engine with an empty voice list (no cancel needed)', async () => {
    const { result, unmount } = renderHook(() => useSpeechSynthesis());

    act(() => result.current.speak('hello world'));

    await waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
    // Idle engine: speech starts synchronously inside the user gesture, so a
    // cancel() is neither needed nor desirable (it breaks iOS Safari).
    expect(synth.cancel).not.toHaveBeenCalled();
    const utterance = synth.speak.mock.calls[0][0] as MockUtterance;
    expect(utterance.text).toBe('hello world');
    expect(utterance.lang).toBe('en-US');
    unmount();
  });

  it('resumes a paused engine before speaking', async () => {
    synth.paused = true;
    const { result, unmount } = renderHook(() => useSpeechSynthesis());

    act(() => result.current.speak('paused engine'));

    await waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
    expect(synth.resume).toHaveBeenCalled();
    unmount();
  });

  it('reports a Chinese message when speech synthesis is unsupported', () => {
    Reflect.deleteProperty(window, 'speechSynthesis');
    const { result, unmount } = renderHook(() => useSpeechSynthesis());

    act(() => result.current.speak('hello'));
    expect(result.current.error).toBe('当前浏览器不支持语音合成');
    expect(result.current.isSupported).toBe(false);
    unmount();
  });
});
