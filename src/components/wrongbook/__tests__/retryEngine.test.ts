import { describe, expect, it } from 'vitest';
import type { WrongWord } from '../../../types';
import {
  buildRetryQuestions,
  normalizeRetryAnswer,
  type RetryChoiceQuestion,
  type RetryQuestion,
} from '../retryEngine';

let seq = 0;

function makeWrong(
  overrides: Partial<WrongWord> & Pick<WrongWord, 'word' | 'wrongType' | 'correctAnswer'>,
): WrongWord {
  seq += 1;
  return {
    id: `w${seq}`,
    wrongAnswer: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    mastered: false,
    reviewCount: 0,
    ...overrides,
  };
}

function expectValidChoice(question: RetryQuestion): asserts question is RetryChoiceQuestion {
  expect(question.kind).toBe('choice');
  const choice = question as RetryChoiceQuestion;
  expect(choice.options.length).toBeGreaterThanOrEqual(2);
  expect(choice.options.length).toBeLessThanOrEqual(4);
  const normalized = choice.options.map(normalizeRetryAnswer);
  expect(new Set(normalized).size).toBe(choice.options.length);
  const matches = normalized.filter((option) => option === normalizeRetryAnswer(choice.correctAnswer));
  expect(matches).toHaveLength(1);
}

describe('normalizeRetryAnswer', () => {
  it('trims, collapses whitespace and ignores case', () => {
    expect(normalizeRetryAnswer('  Necessary  ')).toBe('necessary');
    expect(normalizeRetryAnswer('She   GOES\nto school')).toBe('she goes to school');
  });
});

describe('buildRetryQuestions — meaning', () => {
  it('builds 4 unique options: correct answer + 3 other wrong items’ answers', () => {
    const items = [
      makeWrong({
        word: 'abandon',
        wrongType: 'meaning',
        correctAnswer: '放弃',
        wrongAnswer: '接受',
        exampleSentence: 'They had to abandon the plan.',
        explanation: 'abandon 表示放弃、抛弃',
      }),
      makeWrong({ word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' }),
      makeWrong({ word: 'maintain', wrongType: 'meaning', correctAnswer: '维持', wrongAnswer: '破坏' }),
      makeWrong({ word: 'reject', wrongType: 'meaning', correctAnswer: '拒绝', wrongAnswer: '同意' }),
    ];

    const [question] = buildRetryQuestions(items);
    expectValidChoice(question);

    expect(question.prompt).toBe('abandon');
    expect(question.hint).toContain('They had to abandon the plan.');
    expect(question.explanation).toBe('abandon 表示放弃、抛弃');
    expect(question.options).toHaveLength(4);
    expect([...question.options].sort()).toEqual(['放弃', '维持', '获得', '拒绝'].sort());
    expect(question.options.filter((option) => option === '放弃')).toHaveLength(1);
    expect(question.options).not.toContain('接受');
  });

  it('fills missing distractor slots with the user’s own wrong answer and dedupes', () => {
    const items = [
      makeWrong({ word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '接受' }),
      makeWrong({ word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '放弃' }),
    ];

    const [question] = buildRetryQuestions(items);
    expectValidChoice(question);
    expect(question.options).toHaveLength(3);
    expect([...question.options].sort()).toEqual(['放弃', '接受', '获得'].sort());
  });

  it('switches to a 2-option choice when only the own wrong answer is available', () => {
    const item = makeWrong({
      word: 'abandon',
      wrongType: 'meaning',
      correctAnswer: '放弃',
      wrongAnswer: '接受',
    });

    const [question] = buildRetryQuestions([item]);
    expectValidChoice(question);
    expect(question.options).toHaveLength(2);
    expect([...question.options].sort()).toEqual(['放弃', '接受'].sort());
  });

  it('never fabricates distractors from mismatched-script answers: falls back to self-check', () => {
    const items = [
      makeWrong({ word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: 'accept' }),
      makeWrong({ word: 'She goes to school.', wrongType: 'grammar', correctAnswer: 'She goes to school.', wrongAnswer: 'She go to school.' }),
      makeWrong({ word: 'there', wrongType: 'spelling', correctAnswer: 'their', wrongAnswer: 'there' }),
    ];

    const [question] = buildRetryQuestions(items);
    expect(question.kind).toBe('self-check');
    expect(question).not.toHaveProperty('options');
    expect(question.correctAnswer).toBe('放弃');
    expect(`${question.prompt}\n${question.hint ?? ''}`).not.toContain('放弃');
  });

  it('falls back to self-check when there are no distractors and no usable wrong answer', () => {
    const item = makeWrong({ word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '' });

    const [question] = buildRetryQuestions([item]);
    expect(question.kind).toBe('self-check');
    expect(question.correctAnswer).toBe('放弃');
    expect(question.prompt).toBe('abandon');
  });

  it('does not leak the answer through an example sentence that contains it', () => {
    const item = makeWrong({
      word: 'abandon',
      wrongType: 'meaning',
      correctAnswer: '放弃',
      wrongAnswer: '接受',
      exampleSentence: 'abandon 的意思是放弃',
    });
    const [question] = buildRetryQuestions([item]);
    expectValidChoice(question);
    expect(question.hint ?? '').not.toContain('放弃');
  });
});

describe('buildRetryQuestions — spelling', () => {
  const target = makeWrong({
    word: 'necessary',
    wrongType: 'spelling',
    correctAnswer: 'necessary',
    wrongAnswer: 'necesary',
    definition: '必要的',
    exampleSentence: 'It is necessary to rest.',
    explanation: '中间是 c 不是 s',
  });
  const otherA = makeWrong({ word: 'separate', wrongType: 'spelling', correctAnswer: 'separate', wrongAnswer: 'seperate' });
  const otherB = makeWrong({ word: 'definitely', wrongType: 'spelling', correctAnswer: 'definitely', wrongAnswer: 'definately' });

  it('builds unique spelling options from own misspelling + other stored words without leaking the answer', () => {
    const questions = buildRetryQuestions([target, otherA, otherB]);
    const [question] = questions;
    expectValidChoice(question);

    expect(question.prompt).toContain('必要的');
    expect(question.options).toHaveLength(4);
    expect([...question.options].sort()).toEqual(
      ['necessary', 'necesary', 'separate', 'definitely'].sort(),
    );
    expect(question.options.filter((option) => option === 'necessary')).toHaveLength(1);
    expect(question.explanation).toBe('中间是 c 不是 s');

    // The pre-answer prompt + hint must not reveal the correct spelling.
    const visibleBeforeAnswer = `${question.prompt}\n${question.hint ?? ''}`.toLowerCase();
    expect(visibleBeforeAnswer).not.toContain('necessary');
    expect(question.hint).toContain('____');
    expect(question.hint).toContain('necesary');
  });

  it('uses a first-letter/length pattern hint when no definition or example exists', () => {
    const bare = makeWrong({
      word: 'necessary',
      wrongType: 'spelling',
      correctAnswer: 'necessary',
      wrongAnswer: 'necesary',
    });
    const [question] = buildRetryQuestions([bare]);
    expectValidChoice(question);
    expect(question.hint).toContain('以 n 开头，共 9 个字母');
    expect(question.hint).toContain('necesary');
    expect(question.options).toHaveLength(2);
  });

  it('falls back to an exact input check when no meaningful options exist', () => {
    const solo = makeWrong({
      word: 'necessary',
      wrongType: 'spelling',
      correctAnswer: 'necessary',
      wrongAnswer: '',
    });

    const [question] = buildRetryQuestions([solo]);
    expect(question.kind).toBe('input');
    expect(question).not.toHaveProperty('options');
    expect(question.correctAnswer).toBe('necessary');
    expect(question.hint).toContain('以 n 开头，共 9 个字母');
    expect(normalizeRetryAnswer('  NECESSARY ')).toBe(normalizeRetryAnswer(question.correctAnswer));
    expect(normalizeRetryAnswer('necesary')).not.toBe(normalizeRetryAnswer(question.correctAnswer));
  });

  it('skips stored entries that are not word-like: falls back to exact input', () => {
    const spelling = makeWrong({ word: 'necessary', wrongType: 'spelling', correctAnswer: 'necessary', wrongAnswer: 'necessary' });
    const chineseWord = makeWrong({ word: '获得', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' });
    const sentence = makeWrong({ word: 'She goes to school.', wrongType: 'grammar', correctAnswer: 'She goes to school.', wrongAnswer: 'She go to school.' });

    const [question] = buildRetryQuestions([spelling, chineseWord, sentence]);
    expect(question.kind).toBe('input');
    expect(question.correctAnswer).toBe('necessary');
    expect(question).not.toHaveProperty('options');
  });

  it('draws spelling distractors from other stored English words when available', () => {
    const spelling = makeWrong({ word: 'necessary', wrongType: 'spelling', correctAnswer: 'necessary', wrongAnswer: '' });
    const meaningA = makeWrong({ word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' });
    const meaningB = makeWrong({ word: 'reject', wrongType: 'meaning', correctAnswer: '拒绝', wrongAnswer: '同意' });

    const [question] = buildRetryQuestions([spelling, meaningA, meaningB]);
    expectValidChoice(question);
    expect([...question.options].sort()).toEqual(['necessary', 'obtain', 'reject'].sort());
  });

  it('dedupes a misspelling identical to another stored word and never repeats options', () => {
    const first = makeWrong({
      word: 'their',
      wrongType: 'spelling',
      correctAnswer: 'their',
      wrongAnswer: 'there',
    });
    const second = makeWrong({
      word: 'there',
      wrongType: 'meaning',
      correctAnswer: '那里',
      wrongAnswer: '这里',
    });
    const third = makeWrong({
      word: 'they\'re',
      wrongType: 'spelling',
      correctAnswer: 'they\'re',
      wrongAnswer: 'their',
    });

    const questions = buildRetryQuestions([first, second, third]);
    expectValidChoice(questions[0]);
    const normalized = questions[0].options.map(normalizeRetryAnswer);
    expect(new Set(normalized).size).toBe(questions[0].options.length);
    expect(normalized.filter((option) => option === 'their')).toHaveLength(1);
  });
});

describe('buildRetryQuestions — pronunciation & grammar', () => {
  it('pronunciation uses stored fields in a reveal-then-self-check question (no options, no leaks)', () => {
    const item = makeWrong({
      word: 'comfortable',
      wrongType: 'pronunciation',
      correctAnswer: '/ˈkʌmftəbl/',
      wrongAnswer: '/kʌmˈfɔːtəbl/',
      definition: '舒适的',
      exampleSentence: 'The bed is comfortable.',
      explanation: '重音在第一个音节',
    });

    const [question] = buildRetryQuestions([item]);
    expect(question.kind).toBe('self-check');
    expect(question).not.toHaveProperty('options');
    expect(question.prompt).toContain('comfortable');
    expect(question.hint).toContain('舒适的');
    expect(question.hint).toContain('你上次的答案：/kʌmˈfɔːtəbl/');
    expect(question.explanation).toBe('重音在第一个音节');
    expect(question.correctAnswer).toBe('/ˈkʌmftəbl/');
    expect(`${question.prompt}\n${question.hint ?? ''}`).not.toContain('/ˈkʌmftəbl/');
  });

  it('grammar falls back to self-check for GrammarPage-shaped entries (word = correctAnswer)', () => {
    const item = makeWrong({
      word: 'She goes to school.',
      wrongType: 'grammar',
      correctAnswer: 'She goes to school.',
      wrongAnswer: 'She go to school.',
      explanation: '第三人称单数用 goes',
    });

    const [question] = buildRetryQuestions([item]);
    expect(question.kind).toBe('self-check');
    expect(question).not.toHaveProperty('options');
    expect(question.prompt).not.toContain('She goes to school.');
    expect(question.hint).toContain('你上次的答案：She go to school.');
    expect(question.correctAnswer).toBe('She goes to school.');
    expect(question.explanation).toBe('第三人称单数用 goes');
  });

  it('grammar self-checks when word is only a truncated prefix of the answer', () => {
    const item = makeWrong({
      word: 'She goes t',
      wrongType: 'grammar',
      correctAnswer: 'She goes to school every day.',
      wrongAnswer: 'She go to school every day.',
    });
    const [question] = buildRetryQuestions([item]);
    expect(question.kind).toBe('self-check');
    expect(question.prompt).not.toContain('She goes t');
  });

  it('grammar uses a binary choice only when the original prompt is stored plus a distinct wrong answer', () => {
    const item = makeWrong({
      word: 'She ___ to school every day.',
      wrongType: 'grammar',
      correctAnswer: 'goes',
      wrongAnswer: 'go',
    });
    const other = makeWrong({
      word: 'He ___ a book yesterday.',
      wrongType: 'grammar',
      correctAnswer: 'read',
      wrongAnswer: 'reads',
    });

    const [question] = buildRetryQuestions([item, other]);
    expectValidChoice(question);
    expect(question.prompt).toBe('She ___ to school every day.');
    expect(question.options).toHaveLength(2);
    expect([...question.options].sort()).toEqual(['go', 'goes'].sort());
    expect(question.hint ?? '').not.toContain('你上次的答案');
  });

  it('grammar self-checks when the stored wrong answer equals the correct answer', () => {
    const item = makeWrong({
      word: 'She ___ to school every day.',
      wrongType: 'grammar',
      correctAnswer: 'goes',
      wrongAnswer: 'goes',
    });
    const [question] = buildRetryQuestions([item]);
    expect(question.kind).toBe('self-check');
    expect(question.prompt).toBe('She ___ to school every day.');
  });
});

describe('buildRetryQuestions — overall contract', () => {
  const pool: WrongWord[] = [
    makeWrong({ word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '接受' }),
    makeWrong({ word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' }),
    makeWrong({ word: 'necessary', wrongType: 'spelling', correctAnswer: 'necessary', wrongAnswer: 'necesary', definition: '必要的' }),
    makeWrong({ word: 'comfortable', wrongType: 'pronunciation', correctAnswer: '/ˈkʌmftəbl/', wrongAnswer: '' }),
    makeWrong({ word: 'She goes to school.', wrongType: 'grammar', correctAnswer: 'She goes to school.', wrongAnswer: 'She go to school.' }),
  ];

  it('returns one question per item in order with stable ids', () => {
    const questions = buildRetryQuestions(pool);
    expect(questions).toHaveLength(pool.length);
    expect(questions.map((question) => question.item.id)).toEqual(pool.map((item) => item.id));
    expect(questions.map((question) => question.id)).toEqual(pool.map((item) => `retry-${item.id}`));
  });

  it('every choice question has unique options with the correct answer exactly once', () => {
    const questions = buildRetryQuestions(pool);
    const choices = questions.filter((question) => question.kind === 'choice');
    expect(choices.length).toBeGreaterThanOrEqual(2);
    for (const question of choices) {
      expectValidChoice(question);
    }
  });

  it('reuses the given pool for distractors when building a missed-items round', () => {
    const extraPool = [
      ...pool,
      makeWrong({ word: 'reject', wrongType: 'meaning', correctAnswer: '拒绝', wrongAnswer: '同意' }),
      makeWrong({ word: 'maintain', wrongType: 'meaning', correctAnswer: '维持', wrongAnswer: '破坏' }),
    ];
    const missed = [pool[0]];
    const [question] = buildRetryQuestions(missed, extraPool);
    expectValidChoice(question);
    expect(question.options).toHaveLength(4);
    expect(question.options).not.toContain('接受');
    expect([...question.options].sort()).toEqual(['放弃', '维持', '获得', '拒绝'].sort());
  });

  it('shuffles option order across attempts', () => {
    const orders = new Set<string>();
    for (let i = 0; i < 25; i += 1) {
      const [question] = buildRetryQuestions([pool[0]], [pool[0], pool[1], pool[2], pool[4]]);
      if (question.kind === 'choice') orders.add(question.options.join('|'));
    }
    expect(orders.size).toBeGreaterThan(1);
  });
});
