import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useReaderTTS } from '../useReaderTTS';
import { cancelScheduledSpeech, getTTSKaraokeService } from '../../services/ttsKaraoke';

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

let synth: MockSynth;

const englishVoice = {
  voiceURI: 'en-us-test',
  name: 'Test English',
  lang: 'en-US',
  localService: true,
  default: true,
} as SpeechSynthesisVoice;

describe('useReaderTTS', () => {
  beforeEach(() => {
    localStorage.clear();
    synth = {
      speak: vi.fn(),
      cancel: vi.fn(),
      resume: vi.fn(),
      pause: vi.fn(),
      getVoices: vi.fn(() => [englishVoice]),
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
  });

  afterEach(() => {
    cancelScheduledSpeech();
    getTTSKaraokeService().destroy();
    Reflect.deleteProperty(window, 'speechSynthesis');
    Reflect.deleteProperty(window, 'SpeechSynthesisUtterance');
  });

  it('migrates a persisted voiceURI that no longer exists to an English voice', async () => {
    localStorage.setItem(
      'linguaread_reader_tts',
      JSON.stringify({ speed: 1, voiceURI: 'deleted-voice', pitch: 1 })
    );
    const { result, unmount } = renderHook(() => useReaderTTS('Hello world.'));

    await waitFor(() => expect(result.current.settings.voiceURI).toBe(englishVoice.voiceURI));
    unmount();
  });

  it('speakText() produces a speech call', async () => {
    const { result, unmount } = renderHook(() => useReaderTTS('Hello world.'));

    act(() => {
      expect(result.current.speakText('read this word')).toBe(true);
    });

    await waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
    expect((synth.speak.mock.calls[0][0] as MockUtterance).text).toBe('read this word');
    unmount();
  });

  it('previewVoice() produces a speech call even with an empty voice list', async () => {
    synth.getVoices.mockReturnValue([]);
    const { result, unmount } = renderHook(() => useReaderTTS('Hello world.'));

    act(() => result.current.previewVoice('missing-voice'));

    await waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
    const utterance = synth.speak.mock.calls[0][0] as MockUtterance;
    expect(utterance.lang).toBe('en-US');
    expect(utterance.text).toContain('Hello');
    unmount();
  });

  it('reports a Chinese error when speakText is unsupported', () => {
    Reflect.deleteProperty(window, 'speechSynthesis');
    const { result, unmount } = renderHook(() => useReaderTTS('Hello world.'));

    act(() => {
      expect(result.current.speakText('hello')).toBe(false);
    });
    expect(result.current.error).toBe('当前浏览器不支持语音合成');
    unmount();
  });
});
