import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import i18n from '../../../i18n';
import type { WrongWord } from '../../../types';
import WrongWordRetryDialog, { type WrongWordRetryDialogProps } from '../WrongWordRetryDialog';

beforeAll(async () => {
  await i18n.changeLanguage('zh-CN');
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

const abandon = makeWrong({
  id: 'm1',
  word: 'abandon',
  wrongType: 'meaning',
  correctAnswer: '放弃',
  wrongAnswer: '接受',
  exampleSentence: 'They had to abandon the plan.',
  explanation: 'abandon 意为放弃',
});
const obtain = makeWrong({
  id: 'm2',
  word: 'obtain',
  wrongType: 'meaning',
  correctAnswer: '获得',
  wrongAnswer: '失去',
});
const reject = makeWrong({
  id: 'm3',
  word: 'reject',
  wrongType: 'meaning',
  correctAnswer: '拒绝',
  wrongAnswer: '同意',
});

function renderDialog(
  items: WrongWord[],
  overrides: Partial<WrongWordRetryDialogProps> = {},
) {
  const onAnswer = overrides.onAnswer ?? vi.fn();
  const onMarkMastered = overrides.onMarkMastered ?? vi.fn();
  const onClose = overrides.onClose ?? vi.fn();
  const view = render(
    <WrongWordRetryDialog
      items={items}
      pool={overrides.pool}
      onAnswer={onAnswer}
      onMarkMastered={onMarkMastered}
      onClose={onClose}
    />,
  );
  return { ...view, onAnswer, onMarkMastered, onClose };
}

function optionButton(name: string): HTMLButtonElement {
  const group = screen.getByRole('group');
  return within(group).getByRole('button', { name }) as HTMLButtonElement;
}

async function expectFirstOptionFocused(): Promise<void> {
  const buttons = within(screen.getByRole('group')).getAllByRole('button');
  await waitFor(() => expect(buttons[0]).toHaveFocus());
}

describe('WrongWordRetryDialog — choice flow & summary', () => {
  it('answers questions, shows feedback, computes summary accuracy and retries missed items', async () => {
    const user = userEvent.setup();
    const { onAnswer, onClose } = renderDialog([abandon, obtain, reject]);

    const dialog = screen.getByRole('dialog', { name: '错题重练' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 1 / 共 3 题');
    expect(screen.getByText('abandon')).toBeInTheDocument();
    expect(screen.getByText('They had to abandon the plan.')).toBeInTheDocument();

    // Q1: correct (abandon -> 放弃)
    await expectFirstOptionFocused();
    await user.click(optionButton('放弃'));
    expect(onAnswer).toHaveBeenLastCalledWith(abandon, true, true);
    expect(screen.getByRole('status')).toHaveTextContent('回答正确！');
    expect(screen.getByText('已自动标记为已掌握')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('正确答案：放弃');
    const nextButton = screen.getByRole('button', { name: '下一题' });
    await waitFor(() => expect(nextButton).toHaveFocus());
    await user.click(nextButton);
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 2 / 共 3 题');

    // Q2: wrong (obtain -> 放弃 is a distractor from another item)
    await expectFirstOptionFocused();
    await user.click(optionButton('放弃'));
    expect(onAnswer).toHaveBeenLastCalledWith(obtain, false, false);
    expect(screen.getByRole('status')).toHaveTextContent('回答错误');
    expect(screen.getByText('已保留在错题本，稍后可以再次重练')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '下一题' }));

    // Q3: correct (reject -> 拒绝)
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 3 / 共 3 题');
    await expectFirstOptionFocused();
    await user.click(optionButton('拒绝'));
    expect(onAnswer).toHaveBeenLastCalledWith(reject, true, true);
    await user.click(screen.getByRole('button', { name: '查看结果' }));

    // Summary: 2/3 correct = 67%
    expect(screen.getByRole('heading', { name: '重练完成' })).toBeInTheDocument();
    expect(screen.getByText('答对 2 / 3 题')).toBeInTheDocument();
    expect(screen.getByTestId('retry-accuracy')).toHaveTextContent('正确率 67%');
    const missedHeading = screen.getByRole('heading', { name: '本次答错的题目' });
    const missedSection = missedHeading.parentElement as HTMLElement;
    expect(within(missedSection).getByText('obtain')).toBeInTheDocument();
    expect(within(missedSection).getByText('你的答案：放弃')).toBeInTheDocument();
    expect(within(missedSection).getByText('正确答案：获得')).toBeInTheDocument();
    expect(within(missedSection).queryByText('abandon')).not.toBeInTheDocument();

    const retryMissedButton = screen.getByRole('button', { name: '重练错题' });
    await waitFor(() => expect(retryMissedButton).toHaveFocus());

    // Retry only the missed item
    await user.click(retryMissedButton);
    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 1 / 共 1 题');
    expect(screen.getByText('obtain')).toBeInTheDocument();
    await expectFirstOptionFocused();
    await user.click(optionButton('获得'));
    expect(onAnswer).toHaveBeenLastCalledWith(obtain, true, true);
    await user.click(screen.getByRole('button', { name: '查看结果' }));

    expect(screen.getByText('答对 1 / 1 题')).toBeInTheDocument();
    expect(screen.getByTestId('retry-accuracy')).toHaveTextContent('正确率 100%');
    expect(screen.getByText('全部答对，太棒了！')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '重练错题' })).not.toBeInTheDocument();
    const finishButton = screen.getByRole('button', { name: '完成' });
    await waitFor(() => expect(finishButton).toHaveFocus());
    await user.click(finishButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('marks mastered manually when auto-master is turned off', async () => {
    const user = userEvent.setup();
    const { onAnswer, onMarkMastered } = renderDialog([abandon, obtain]);

    const toggle = screen.getByRole('checkbox', { name: '答对后自动标记为已掌握' });
    expect(toggle).toBeChecked();
    await user.click(toggle);
    expect(toggle).not.toBeChecked();

    await user.click(optionButton('放弃'));
    expect(onAnswer).toHaveBeenLastCalledWith(abandon, true, false);
    expect(screen.queryByText('已自动标记为已掌握')).not.toBeInTheDocument();

    const markButton = screen.getByRole('button', { name: '标记为已掌握' });
    await user.click(markButton);
    expect(onMarkMastered).toHaveBeenCalledWith('m1');
    expect(screen.getByText('已标记为已掌握')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '标记为已掌握' })).not.toBeInTheDocument();
  });
});

describe('WrongWordRetryDialog — input (spelling) questions', () => {
  const spelling = makeWrong({
    id: 's1',
    word: 'necessary',
    wrongType: 'spelling',
    correctAnswer: 'necessary',
    wrongAnswer: '',
    definition: '必要的',
  });

  it('auto-checks a case-insensitive, trimmed typed answer and accepts Enter to submit', async () => {
    const user = userEvent.setup();
    const { onAnswer } = renderDialog([spelling]);

    expect(screen.getByText('请根据释义「必要的」写出正确的单词', { selector: 'p' })).toBeInTheDocument();
    expect(screen.queryByRole('group')).not.toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await waitFor(() => expect(input).toHaveFocus());
    const submit = screen.getByRole('button', { name: '提交答案' });
    expect(submit).toBeDisabled();

    await user.type(input, '  NECESSARY  ');
    expect(submit).toBeEnabled();
    await user.keyboard('{Enter}');

    expect(onAnswer).toHaveBeenLastCalledWith(spelling, true, true);
    expect(screen.getByRole('status')).toHaveTextContent('回答正确！');
    expect(screen.getByRole('status')).toHaveTextContent('正确答案：necessary');
    expect(input).toBeDisabled();
    await waitFor(() => expect(screen.getByRole('button', { name: '查看结果' })).toHaveFocus());
  });

  it('marks a wrong typed answer incorrect, keeps it missed and reports 0% accuracy', async () => {
    const user = userEvent.setup();
    const { onAnswer } = renderDialog([spelling]);

    const input = screen.getByRole('textbox');
    await user.type(input, 'necesary');
    await user.click(screen.getByRole('button', { name: '提交答案' }));

    expect(onAnswer).toHaveBeenLastCalledWith(spelling, false, false);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('回答错误');
    expect(status).toHaveTextContent('你的答案：necesary');
    expect(status).toHaveTextContent('正确答案：necessary');

    await user.click(screen.getByRole('button', { name: '查看结果' }));
    expect(screen.getByText('答对 0 / 1 题')).toBeInTheDocument();
    expect(screen.getByTestId('retry-accuracy')).toHaveTextContent('正确率 0%');
    const missed = screen.getByRole('heading', { name: '本次答错的题目' }).parentElement as HTMLElement;
    expect(within(missed).getByText('necessary')).toBeInTheDocument();
  });
});

describe('WrongWordRetryDialog — self-check (pronunciation / grammar)', () => {
  const pronunciation = makeWrong({
    id: 'p1',
    word: 'comfortable',
    wrongType: 'pronunciation',
    correctAnswer: '/ˈkʌmftəbl/',
    wrongAnswer: '',
    definition: '舒适的',
    explanation: '重音在第一个音节',
  });

  it('reveals the stored answer only after 查看答案 and lets the user self-mark', async () => {
    const user = userEvent.setup();
    const { onAnswer } = renderDialog([pronunciation]);

    expect(screen.queryByText('/ˈkʌmftəbl/')).not.toBeInTheDocument();
    expect(screen.getByText(/comfortable/, { selector: 'p' })).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await waitFor(() => expect(input).toHaveFocus());

    await user.click(screen.getByRole('button', { name: '查看答案' }));
    expect(screen.getByText('/ˈkʌmftəbl/')).toBeInTheDocument();
    expect(screen.getByText(/重音在第一个音节/)).toBeInTheDocument();
    expect(onAnswer).not.toHaveBeenCalled();
    const rightButton = screen.getByRole('button', { name: '我答对了' });
    await waitFor(() => expect(rightButton).toHaveFocus());

    await user.click(screen.getByRole('button', { name: '我答错了' }));
    expect(onAnswer).toHaveBeenLastCalledWith(pronunciation, false, false);
    expect(screen.getByRole('status')).toHaveTextContent('回答错误');
    expect(screen.getByRole('status')).toHaveTextContent('正确答案：/ˈkʌmftəbl/');

    await user.click(screen.getByRole('button', { name: '查看结果' }));
    expect(screen.getByText('答对 0 / 1 题')).toBeInTheDocument();
    expect(screen.getByTestId('retry-accuracy')).toHaveTextContent('正确率 0%');
  });

  it('supports keyboard reveal (Enter) and self-marking 我答对了 as correct', async () => {
    const user = userEvent.setup();
    const grammar = makeWrong({
      id: 'g1',
      word: 'She goes to school.',
      wrongType: 'grammar',
      correctAnswer: 'She goes to school.',
      wrongAnswer: 'She go to school.',
      explanation: '第三人称单数',
    });
    const { onAnswer } = renderDialog([grammar]);

    // Answer is hidden before reveal.
    expect(screen.queryByText('She goes to school.', { selector: 'p' })).not.toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await waitFor(() => expect(input).toHaveFocus());
    await user.keyboard('my answer{Enter}');

    const rightButton = screen.getByRole('button', { name: '我答对了' });
    await waitFor(() => expect(rightButton).toHaveFocus());
    await user.keyboard('{Enter}');

    expect(onAnswer).toHaveBeenLastCalledWith(grammar, true, true);
    expect(screen.getByRole('status')).toHaveTextContent('回答正确！');
    expect(screen.getByText('已自动标记为已掌握')).toBeInTheDocument();
  });
});

describe('WrongWordRetryDialog — escape, exit confirmation & keyboard flow', () => {
  it('asks for confirmation on Escape, cancels cleanly and exits when confirmed', async () => {
    const { onClose } = renderDialog([abandon, obtain]);

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });

    let confirm = screen.getByRole('alertdialog', { name: '退出重练？' });
    expect(onClose).not.toHaveBeenCalled();
    const cancel = within(confirm).getByRole('button', { name: '继续重练' });
    await waitFor(() => expect(cancel).toHaveFocus());

    // Escape again dismisses the confirmation without leaving the quiz.
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: '错题重练' })).toBeInTheDocument();

    // Header close button opens the same confirmation.
    fireEvent.click(screen.getByRole('button', { name: '关闭重练' }));
    confirm = screen.getByRole('alertdialog', { name: '退出重练？' });
    fireEvent.click(within(confirm).getByRole('button', { name: '退出重练' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes immediately on Escape from the summary screen', async () => {
    const user = userEvent.setup();
    const { onClose } = renderDialog([abandon]);

    await user.click(optionButton('放弃'));
    await user.click(screen.getByRole('button', { name: '查看结果' }));
    expect(screen.getByRole('heading', { name: '重练完成' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('supports answering and advancing with the keyboard only', async () => {
    const user = userEvent.setup();
    const { onAnswer } = renderDialog([abandon, obtain]);

    const firstGroup = screen.getByRole('group');
    const firstOptions = within(firstGroup).getAllByRole('button');
    await waitFor(() => expect(firstOptions[0]).toHaveFocus());

    await user.keyboard('{Enter}');
    expect(onAnswer).toHaveBeenCalledTimes(1);

    const nextButton = screen.getByRole('button', { name: '下一题' });
    await waitFor(() => expect(nextButton).toHaveFocus());
    await user.keyboard('{Enter}');

    expect(screen.getByTestId('retry-progress')).toHaveTextContent('第 2 / 共 2 题');
    const secondOptions = within(screen.getByRole('group')).getAllByRole('button');
    await waitFor(() => expect(secondOptions[0]).toHaveFocus());
  });

  it('handles an empty item list gracefully', async () => {
    const user = userEvent.setup();
    const { onClose } = renderDialog([]);

    expect(screen.getByText('暂无待复习的错题')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '完成' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
