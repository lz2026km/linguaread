import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../../i18n';
import { AppProvider } from '../../context/AppContext';
import { ToastProvider } from '../../components/ui/Toast';
import QuizPage from '../QuizPage';
import { addWrongWord } from '../../utils/storage';
import { buildRetryQuestions } from '../../components/wrongbook/retryEngine';
import type { QuizQuestion, WrongWord } from '../../types';

type QuizQuestionWithMeta = QuizQuestion & {
  definition?: string;
  definitionZh?: string;
  example?: string;
  exampleZh?: string;
  explanation?: string;
  explanationZh?: string;
};

const { getRandomQuestionsMock } = vi.hoisted(() => ({
  getRandomQuestionsMock: vi.fn(),
}));

vi.mock('../../hooks/useLazyCorpus', () => ({
  useLazyCorpus: () => ({
    data: { quizQuestions: [], getRandomQuestions: getRandomQuestionsMock },
    loading: false,
    error: null,
    retry: vi.fn(),
  }),
}));

vi.mock('../../hooks/useSpeechSynthesis', () => ({
  useSpeechSynthesis: () => ({ speak: vi.fn(), isSpeaking: false }),
}));

// Spy on the real storage helper so we can assert the exact call while still
// exercising the real dedupe/persistence behaviour.
vi.mock('../../utils/storage', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/storage')>();
  return {
    ...actual,
    addWrongWord: vi.fn(actual.addWrongWord),
  };
});

const WRONG_WORDS_KEY = 'linguaread_wrong_words';
const QUIZ_HISTORY_KEY = 'linguaread_quiz_history';

let currentQuestions: QuizQuestionWithMeta[] = [];

beforeAll(async () => {
  await i18n.changeLanguage('zh-CN');
});

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  currentQuestions = [];
  getRandomQuestionsMock.mockReset();
  getRandomQuestionsMock.mockImplementation(() =>
    currentQuestions.map((question) => ({ ...question, options: [...question.options] })),
  );
});

afterEach(() => {
  localStorage.clear();
});

function renderQuizPage() {
  return render(
    <MemoryRouter initialEntries={['/quiz']}>
      <AppProvider>
        <ToastProvider>
          <QuizPage />
        </ToastProvider>
      </AppProvider>
    </MemoryRouter>,
  );
}

function readStoredWrongWords(): WrongWord[] {
  const raw = localStorage.getItem(WRONG_WORDS_KEY);
  return raw ? (JSON.parse(raw) as WrongWord[]) : [];
}

function readQuizHistory(): Array<{ totalQuestions: number; correctAnswers: number; wrongWords: string[] }> {
  const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function startQuiz(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: '开始测验' }));
}

async function chooseOption(user: ReturnType<typeof userEvent.setup>, option: string) {
  const escaped = option.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const button = screen.getByRole('button', { name: new RegExp(escaped) });
  await user.click(button);
}

const abandonQuestion: QuizQuestionWithMeta = {
  id: 'q-abandon',
  word: 'abandon',
  phonetic: '/əˈbændən/',
  correctAnswer: '放弃',
  options: ['放弃', '接受', '获得', '拒绝'],
  level: 'senior',
  definition: 'To leave someone or something behind',
  definitionZh: '放弃；抛弃',
  example: 'They had to abandon the plan.',
  exampleZh: '他们不得不放弃这个计划。',
  explanation: 'abandon means to leave behind.',
  explanationZh: 'abandon 意为“放弃、抛弃”。',
};

const obtainQuestion: QuizQuestion = {
  id: 'q-obtain',
  word: 'obtain',
  phonetic: '/əbˈteɪn/',
  correctAnswer: '获得',
  options: ['获得', '失去', '放弃', '拒绝'],
  level: 'senior',
};

describe('QuizPage → 错题本 integration', () => {
  it('records a wrong answer via addWrongWord with exact fields and does not record correct answers', async () => {
    const user = userEvent.setup();
    currentQuestions = [abandonQuestion, obtainQuestion];
    renderQuizPage();

    await startQuiz(user);
    expect(screen.getByText('abandon')).toBeInTheDocument();

    // Q1 answered wrong -> addWrongWord called with mapped fields.
    await chooseOption(user, '接受');
    expect(addWrongWord).toHaveBeenCalledTimes(1);
    expect(addWrongWord).toHaveBeenCalledWith({
      word: 'abandon',
      wrongType: 'meaning',
      wrongAnswer: '接受',
      correctAnswer: '放弃',
      mastered: false,
      definition: '放弃；抛弃',
      exampleSentence: 'They had to abandon the plan.',
      explanation: 'abandon 意为“放弃、抛弃”。',
    });

    const storedAfterWrong = readStoredWrongWords();
    expect(storedAfterWrong).toHaveLength(1);
    expect(storedAfterWrong[0]).toMatchObject({
      word: 'abandon',
      wrongType: 'meaning',
      wrongAnswer: '接受',
      correctAnswer: '放弃',
      mastered: false,
      definition: '放弃；抛弃',
      exampleSentence: 'They had to abandon the plan.',
      explanation: 'abandon 意为“放弃、抛弃”。',
      reviewCount: 0,
    });

    // Q2 answered correctly -> no additional wrong-book entry.
    await user.click(screen.getByRole('button', { name: '下一题' }));
    expect(screen.getByText('obtain')).toBeInTheDocument();
    await chooseOption(user, '获得');
    expect(addWrongWord).toHaveBeenCalledTimes(1);
    expect(readStoredWrongWords()).toHaveLength(1);

    // Finish -> scoring and quiz history remain unchanged.
    await user.click(screen.getByRole('button', { name: '查看结果' }));
    await waitFor(() => expect(screen.getByText('正确率50%')).toBeInTheDocument());
    expect(screen.getByText('abandon')).toBeInTheDocument();
    const history = readQuizHistory();
    expect(history).toHaveLength(1);
    expect(history[0]).toMatchObject({
      totalQuestions: 2,
      correctAnswers: 1,
      wrongWords: ['abandon'],
    });

    // The stored entry feeds retry mode as a real choice question (not self-check).
    const retryQuestions = buildRetryQuestions(readStoredWrongWords());
    expect(retryQuestions).toHaveLength(1);
    expect(retryQuestions[0].kind).toBe('choice');
    if (retryQuestions[0].kind === 'choice') {
      expect([...retryQuestions[0].options].sort()).toEqual(['放弃', '接受'].sort());
    }
  });

  it('does not add anything when every answer is correct', async () => {
    const user = userEvent.setup();
    currentQuestions = [obtainQuestion];
    renderQuizPage();

    await startQuiz(user);
    await chooseOption(user, '获得');

    expect(addWrongWord).not.toHaveBeenCalled();
    expect(readStoredWrongWords()).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: '查看结果' }));
    await waitFor(() => expect(screen.getByText('正确率100%')).toBeInTheDocument());
    expect(screen.queryByText('错误单词：')).not.toBeInTheDocument();
  });

  it('falls back to English definition/explanation and Chinese example when Chinese fields are blank', async () => {
    const user = userEvent.setup();
    currentQuestions = [
      {
        id: 'q-apple',
        word: 'apple',
        phonetic: '/ˈæp.əl/',
        correctAnswer: '苹果',
        options: ['苹果', '香蕉', '橙子', '葡萄'],
        level: 'elementary',
        definitionZh: '   ',
        definition: 'A round fruit',
        exampleZh: '我喜欢吃苹果。',
        explanationZh: '',
        explanation: 'Apple is a fruit.',
      },
    ];
    renderQuizPage();

    await startQuiz(user);
    await chooseOption(user, '香蕉');

    expect(addWrongWord).toHaveBeenCalledTimes(1);
    expect(addWrongWord).toHaveBeenCalledWith({
      word: 'apple',
      wrongType: 'meaning',
      wrongAnswer: '香蕉',
      correctAnswer: '苹果',
      mastered: false,
      definition: 'A round fruit',
      exampleSentence: '我喜欢吃苹果。',
      explanation: 'Apple is a fruit.',
    });
  });

  it('omits optional metadata keys when the quiz question has none', async () => {
    const user = userEvent.setup();
    currentQuestions = [
      {
        id: 'q-bare',
        word: 'apple',
        phonetic: '/ˈæp.əl/',
        correctAnswer: '苹果',
        options: ['苹果', '香蕉', '橙子', '葡萄'],
        level: 'elementary',
      },
    ];
    renderQuizPage();

    await startQuiz(user);
    await chooseOption(user, '香蕉');

    expect(addWrongWord).toHaveBeenCalledTimes(1);
    expect(addWrongWord).toHaveBeenCalledWith({
      word: 'apple',
      wrongType: 'meaning',
      wrongAnswer: '香蕉',
      correctAnswer: '苹果',
      mastered: false,
    });
  });

  it('records the same wrong word at most once per quiz attempt and relies on storage dedupe across attempts', async () => {
    const user = userEvent.setup();
    const repeated = (id: string): QuizQuestion => ({
      id,
      word: 'apple',
      phonetic: '/ˈæp.əl/',
      correctAnswer: '苹果',
      options: ['苹果', '香蕉', '橙子', '葡萄'],
      level: 'elementary',
    });
    currentQuestions = [repeated('q-dup-1'), repeated('q-dup-2')];
    renderQuizPage();

    await startQuiz(user);
    await chooseOption(user, '香蕉');
    expect(addWrongWord).toHaveBeenCalledTimes(1);

    // Same word appears again in the same attempt: guard skips a duplicate call.
    await user.click(screen.getByRole('button', { name: '下一题' }));
    await chooseOption(user, '橙子');
    expect(addWrongWord).toHaveBeenCalledTimes(1);
    expect(readStoredWrongWords()).toHaveLength(1);

    // A new attempt may record the word again, but storage updates the existing
    // entry (word + wrongType) instead of creating a duplicate.
    await user.click(screen.getByRole('button', { name: '查看结果' }));
    await waitFor(() => expect(screen.getByText('正确率0%')).toBeInTheDocument());
    await user.click(screen.getByRole('button', { name: '再测一次' }));

    await chooseOption(user, '葡萄');
    expect(addWrongWord).toHaveBeenCalledTimes(2);
    const stored = readStoredWrongWords();
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({
      word: 'apple',
      wrongType: 'meaning',
      wrongAnswer: '葡萄',
      correctAnswer: '苹果',
      reviewCount: 1,
    });
  });
});
