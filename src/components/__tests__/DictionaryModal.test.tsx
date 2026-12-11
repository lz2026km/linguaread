import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DictionaryModal from '../DictionaryModal';
import { speakTextDirect } from '../../services/ttsKaraoke';

const { mockDefinition } = vi.hoisted(() => ({
  mockDefinition: {
    word: 'hello',
    phonetic: '/həˈloʊ/',
    phonetics: [{ text: '/həˈloʊ/', audio: 'https://api.example.com/hello.mp3' }],
    meanings: [
      {
        partOfSpeech: 'interjection',
        definitions: [{ definition: 'used as a greeting', example: 'Hello there!' }],
      },
    ],
  },
}));

vi.mock('../../utils/dictionary', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/dictionary')>();
  return {
    ...actual,
    fetchWordDefinition: vi.fn(async () => mockDefinition),
    getChineseTranslation: vi.fn(async () => '你好'),
    playPronunciation: vi.fn(),
  };
});

vi.mock('../../context/useApp', () => ({
  useApp: () => ({ addToFavorites: vi.fn(), isFavorited: () => false }),
}));

vi.mock('../../services/wordLookup', () => ({ addWordLookup: vi.fn() }));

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

let synth: {
  speak: ReturnType<typeof vi.fn>;
  cancel: ReturnType<typeof vi.fn>;
  resume: ReturnType<typeof vi.fn>;
  getVoices: ReturnType<typeof vi.fn>;
};

describe('DictionaryModal word pronunciation', () => {
  beforeEach(() => {
    synth = {
      speak: vi.fn(),
      cancel: vi.fn(),
      resume: vi.fn(),
      getVoices: vi.fn(() => []),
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
    Reflect.deleteProperty(window, 'speechSynthesis');
    Reflect.deleteProperty(window, 'SpeechSynthesisUtterance');
  });

  const renderModal = (onSpeak?: (word: string) => boolean | void) =>
    render(
      <DictionaryModal
        word="hello"
        sentence="Hello there"
        articleTitle="测试文章"
        onClose={vi.fn()}
        onSpeak={onSpeak}
      />
    );

  it('the labeled 朗读单词 action triggers a speech call for the clicked word', async () => {
    const user = userEvent.setup();
    renderModal((word) => speakTextDirect(word, { lang: 'en-US', delay: 0 }));

    const button = await screen.findByRole('button', { name: '朗读单词 hello' });
    await user.click(button);

    await waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
    const utterance = synth.speak.mock.calls[0][0] as MockUtterance;
    expect(utterance.text).toBe('hello');
    expect(utterance.lang).toBe('en-US');
  });

  it('the header speaker button also triggers speech', async () => {
    const user = userEvent.setup();
    renderModal((word) => speakTextDirect(word, { delay: 0 }));

    await user.click(await screen.findByRole('button', { name: '播放发音' }));
    await waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
  });

  it('shows a subtle Chinese error when the shared TTS is unavailable', async () => {
    const user = userEvent.setup();
    renderModal(() => false);

    await user.click(await screen.findByRole('button', { name: '朗读单词 hello' }));
    expect(await screen.findByRole('status')).toHaveTextContent('当前浏览器不支持语音合成');
  });
});
