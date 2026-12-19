import React from 'react';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import type { WrongWord } from '../../types';
import { renderWithProviders } from '../../test-utils/renderWithProviders';
import WrongBookPage from '../WrongBookPage';

const WRONG_WORDS_KEY = 'linguaread_wrong_words';

beforeAll(async () => {
  await i18n.changeLanguage('zh-CN');
});

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

function makeWrong(overrides: Partial<WrongWord> & Pick<WrongWord, 'id' | 'word' | 'wrongType' | 'correctAnswer'>): WrongWord {
  return {
    wrongAnswer: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    mastered: false,
    reviewCount: 0,
    ...overrides,
  };
}

function seedWrongWords(words: WrongWord[]): void {
  localStorage.setItem(WRONG_WORDS_KEY, JSON.stringify(words));
}

function readStoredWords(): WrongWord[] {
  const raw = localStorage.getItem(WRONG_WORDS_KEY);
  return raw ? (JSON.parse(raw) as WrongWord[]) : [];
}

function findStoredWord(id: string): WrongWord | undefined {
  return readStoredWords().find((entry) => entry.id === id);
}

function storedWord(id: string): WrongWord {
  const found = findStoredWord(id);
  if (!found) throw new Error(`Wrong word ${id} not found in storage`);
  return found;
}

function renderPage() {
  return renderWithProviders(<WrongBookPage />);
}

function quizDialog(): HTMLElement {
  return screen.getByRole('dialog', { name: '错题重练' });
}

function optionButton(name: string): HTMLButtonElement {
  const group = screen.getByRole('group');
  return within(group).getByRole('button', { name }) as HTMLButtonElement;
}

async function expectFirstOptionFocused(): Promise<void> {
  const buttons = within(screen.getByRole('group')).getAllByRole('button');
  await waitFor(() => expect(buttons[0]).toHaveFocus());
}

describe('WrongBookPage — 开始重练 entry point', () => {
  it('disables 开始重练 when the wrong book is empty', () => {
    renderPage();

    const startButton = screen.getByRole('button', { name: '开始重练' });
    expect(startButton).toBeDisabled();
    expect(startButton).toHaveAttribute('title', '暂无待复习的错题');
    expect(screen.getByText('错题本为空')).toBeInTheDocument();
  });

  it('disables 开始重练 when every wrong item is already mastered', () => {
    seedWrongWords([
      makeWrong({
        id: 'mastered-1',
        word: 'abandon',
        wrongType: 'meaning',
        correctAnswer: '放弃',
        wrongAnswer: '接受',
        mastered: true,
        masteredAt: '2026-01-02T00:00:00.000Z',
      }),
    ]);
    renderPage();

    expect(screen.getByText('abandon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '开始重练' })).toBeDisabled();
  });
});

describe('WrongBookPage — retry mode end to end', () => {
  const words: WrongWord[] = [
    makeWrong({ id: 'w1', word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '接受' }),
    makeWrong({ id: 'w2', word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' }),
    makeWrong({ id: 'w3', word: 'reject', wrongType: 'meaning', correctAnswer: '拒绝', wrongAnswer: '同意' }),
  ];

  it('runs the quiz, persists mastery/attempt stats, shows the summary and updates the list', async () => {
    const user = userEvent.setup();
    seedWrongWords(words);
    renderPage();

    const startButton = screen.getByRole('button', { name: '开始重练' });
    expect(startButton).toBeEnabled();
    await user.click(startButton);

    expect(screen.getByRole('dialog', { name: '错题重练' })).toBeInTheDocument();
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 1 / 共 3 题');
    expect(within(quizDialog()).getByText('abandon')).toBeInTheDocument();

    // Q1 correct -> mastered + retry stats persisted immediately.
    await expectFirstOptionFocused();
    await user.click(optionButton('放弃'));
    expect(screen.getByRole('status')).toHaveTextContent('回答正确！');
    const storedW1 = storedWord('w1');
    expect(storedW1.mastered).toBe(true);
    expect(storedW1.masteredAt).toEqual(expect.any(String));
    expect(storedW1.retryAttempts).toBe(1);
    expect(storedW1.retryCorrectCount).toBe(1);
    expect(storedW1.lastRetriedAt).toEqual(expect.any(String));
    // Existing fields are untouched.
    expect(storedW1.reviewCount).toBe(0);
    expect(storedW1.correctAnswer).toBe('放弃');

    await user.click(screen.getByRole('button', { name: '下一题' }));

    // Q2 wrong -> stays unmastered, attempts increase, correct count does not.
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 2 / 共 3 题');
    expect(within(quizDialog()).getByText('obtain')).toBeInTheDocument();
    await expectFirstOptionFocused();
    await user.click(optionButton('放弃'));
    expect(screen.getByRole('status')).toHaveTextContent('回答错误');
    expect(screen.getByRole('status')).toHaveTextContent('正确答案：获得');
    const storedW2 = storedWord('w2');
    expect(storedW2.mastered).toBe(false);
    expect(storedW2.masteredAt).toBeUndefined();
    expect(storedW2.retryAttempts).toBe(1);
    expect(storedW2.retryCorrectCount).toBe(0);

    await user.click(screen.getByRole('button', { name: '下一题' }));

    // Q3 correct.
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 3 / 共 3 题');
    expect(within(quizDialog()).getByText('reject')).toBeInTheDocument();
    await expectFirstOptionFocused();
    await user.click(optionButton('拒绝'));
    expect(storedWord('w3').mastered).toBe(true);
    expect(storedWord('w3').retryCorrectCount).toBe(1);
    await user.click(screen.getByRole('button', { name: '查看结果' }));

    // Summary: 2/3 = 67%, missed list contains only obtain.
    expect(screen.getByRole('heading', { name: '重练完成' })).toBeInTheDocument();
    expect(screen.getByText('答对 2 / 3 题')).toBeInTheDocument();
    expect(screen.getByTestId('retry-accuracy')).toHaveTextContent('正确率 67%');
    const missedSection = screen.getByRole('heading', { name: '本次答错的题目' }).parentElement as HTMLElement;
    expect(within(missedSection).getByText('obtain')).toBeInTheDocument();
    expect(within(missedSection).queryByText('abandon')).not.toBeInTheDocument();
    expect(within(missedSection).queryByText('reject')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '完成' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Page list reflects the new state: 2 mastered badges, 1 unmastered, retry stats visible.
    expect(screen.getAllByText('已掌握', { selector: 'span' })).toHaveLength(2);
    expect(document.body.textContent).toContain('重练答对 1/1');
    // Focus returns to the trigger because one unmastered item remains.
    const startAgain = screen.getByRole('button', { name: '开始重练' });
    expect(startAgain).toBeEnabled();
    await waitFor(() => expect(startAgain).toHaveFocus());
  });

  it('keeps wrong answers unmastered and disables 开始重练 once everything is mastered', async () => {
    const user = userEvent.setup();
    seedWrongWords([
      makeWrong({ id: 'w1', word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '接受' }),
      makeWrong({ id: 'w2', word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' }),
    ]);
    renderPage();

    await user.click(screen.getByRole('button', { name: '开始重练' }));

    // Q1: wrong answer (pick any option that is not the correct 放弃).
    await expectFirstOptionFocused();
    const q1Options = within(screen.getByRole('group')).getAllByRole('button');
    const wrongOption = q1Options.find((button) => button.textContent?.trim() !== '放弃');
    expect(wrongOption).toBeDefined();
    await user.click(wrongOption as HTMLButtonElement);
    expect(screen.getByRole('status')).toHaveTextContent('回答错误');
    const w1 = storedWord('w1');
    expect(w1.mastered).toBe(false);
    expect(w1.retryAttempts).toBe(1);
    expect(w1.retryCorrectCount).toBe(0);

    await user.click(screen.getByRole('button', { name: '下一题' }));
    await expectFirstOptionFocused();
    await user.click(optionButton('获得'));
    expect(storedWord('w2').mastered).toBe(true);
    await user.click(screen.getByRole('button', { name: '查看结果' }));

    expect(screen.getByText('答对 1 / 2 题')).toBeInTheDocument();
    expect(screen.getByTestId('retry-accuracy')).toHaveTextContent('正确率 50%');
    await user.click(screen.getByRole('button', { name: '完成' }));

    expect(screen.getAllByText('已掌握', { selector: 'span' })).toHaveLength(1);
    expect(screen.getByRole('button', { name: '开始重练' })).toBeEnabled();

    // Master the remaining item manually from the list -> 开始重练 becomes disabled.
    const abandonCard = screen.getByText('abandon').closest('div.bg-white') as HTMLElement;
    await user.click(within(abandonCard).getByTitle('标记为已掌握'));
    expect(screen.getByRole('button', { name: '开始重练' })).toBeDisabled();
    expect(screen.getAllByText('已掌握', { selector: 'span' })).toHaveLength(2);
  });

  it('keeps the current attempt when Escape is cancelled and exits on confirmation', async () => {
    const user = userEvent.setup();
    seedWrongWords([
      makeWrong({ id: 'w1', word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '接受' }),
      makeWrong({ id: 'w2', word: 'obtain', wrongType: 'meaning', correctAnswer: '获得', wrongAnswer: '失去' }),
    ]);
    renderPage();

    const startButton = screen.getByRole('button', { name: '开始重练' });
    await user.click(startButton);
    await expectFirstOptionFocused();
    await user.click(optionButton('放弃'));
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 1 / 共 2 题');

    fireEvent.keyDown(document, { key: 'Escape' });
    const confirm = screen.getByRole('alertdialog', { name: '退出重练？' });
    expect(screen.getByRole('dialog', { name: '错题重练' })).toBeInTheDocument();
    expect(onConfirmFocus(confirm)).toBe(true);

    // Cancel: still on Q1 feedback, result persists.
    await user.click(within(confirm).getByRole('button', { name: '继续重练' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('回答正确！');
    expect(storedWord('w1').mastered).toBe(true);

    // Escape -> confirm exit.
    fireEvent.keyDown(document, { key: 'Escape' });
    const confirmAgain = screen.getByRole('alertdialog', { name: '退出重练？' });
    await user.click(within(confirmAgain).getByRole('button', { name: '退出重练' }));

    expect(screen.queryByRole('dialog', { name: '错题重练' })).not.toBeInTheDocument();
    // Mastery already recorded stays; the page list is refreshed.
    expect(screen.getAllByText('已掌握', { selector: 'span' })).toHaveLength(1);
    expect(storedWord('w2').mastered).toBe(false);
    await waitFor(() => expect(startButton).toHaveFocus());
  });
});

function onConfirmFocus(confirm: HTMLElement): boolean {
  const cancel = within(confirm).getByRole('button', { name: '继续重练' });
  return document.activeElement === cancel;
}

describe('WrongBookPage — existing wrong-book actions remain intact', () => {
  it('filters by type, hides mastered items, adds to review, deletes and clears all', async () => {
    const user = userEvent.setup();
    seedWrongWords([
      makeWrong({ id: 'w1', word: 'abandon', wrongType: 'meaning', correctAnswer: '放弃', wrongAnswer: '接受' }),
      makeWrong({
        id: 'w2',
        word: 'necessary',
        wrongType: 'spelling',
        correctAnswer: 'necessary',
        wrongAnswer: 'necesary',
        definition: '必要的',
      }),
      makeWrong({
        id: 'w3',
        word: 'She goes to school.',
        wrongType: 'grammar',
        correctAnswer: 'She goes to school.',
        wrongAnswer: 'She go to school.',
        mastered: true,
        masteredAt: '2026-01-02T00:00:00.000Z',
      }),
    ]);
    renderPage();

    // All items + mastered visible by default.
    expect(screen.getByText('abandon')).toBeInTheDocument();
    expect(screen.getByText('necesary')).toBeInTheDocument();
    expect(screen.getByText('She go to school.')).toBeInTheDocument();

    // Type filter.
    await user.click(screen.getByRole('button', { name: '拼写' }));
    expect(screen.getByText('necesary')).toBeInTheDocument();
    expect(screen.queryByText('abandon')).not.toBeInTheDocument();
    expect(screen.queryByText('She go to school.')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '全部' }));

    // Hide mastered.
    await user.click(screen.getByRole('button', { name: '显示已掌握' }));
    expect(screen.queryByText('She go to school.')).not.toBeInTheDocument();
    expect(screen.getByText('abandon')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '隐藏已掌握' }));
    expect(screen.getByText('She go to school.')).toBeInTheDocument();

    // Add to review.
    await user.click(screen.getByRole('button', { name: '加入复习 abandon' }));
    expect(screen.getByRole('status')).toHaveTextContent('已将「abandon」加入统一复习队列');

    // Delete one item.
    const necessaryCard = screen.getByText('necesary').closest('div.bg-white') as HTMLElement;
    await user.click(within(necessaryCard).getByTitle('删除'));
    expect(screen.queryByText('necesary')).not.toBeInTheDocument();
    expect(findStoredWord('w2')).toBeUndefined();

    // Clear all (with confirmation).
    await user.click(screen.getByRole('button', { name: '清空全部' }));
    expect(screen.getByText('确认清空')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '清空' }));
    expect(screen.getByText('错题本为空')).toBeInTheDocument();
    expect(readStoredWords()).toHaveLength(0);
    expect(screen.getByRole('button', { name: '开始重练' })).toBeDisabled();
  });
});
