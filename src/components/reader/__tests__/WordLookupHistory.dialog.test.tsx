import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import WordLookupHistory, { type WordLookupItem } from '../WordLookupHistory';

const history: WordLookupItem[] = [
  {
    id: 'w-1',
    word: 'serendipity',
    phonetic: '/ˌserənˈdɪpəti/',
    meaning: '意外发现珍奇事物的运气',
    partOfSpeech: 'n.',
    timestamp: '2026-01-02T10:00:00.000Z',
  },
];

describe('WordLookupHistory clear-confirm dialog', () => {
  it('opens with alertdialog semantics and moves focus inside', async () => {
    render(<WordLookupHistory history={history} />);

    fireEvent.click(screen.getByRole('button', { name: '清空查词历史' }));

    const dialog = screen.getByRole('alertdialog', { name: '清空查词历史？' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const cancel = screen.getByRole('button', { name: '取消' });
    await waitFor(() => {
      expect(cancel).toHaveFocus();
    });
  });

  it('closes on Escape without clearing and returns focus to the trigger', async () => {
    const onClearHistory = vi.fn();
    render(<WordLookupHistory history={history} onClearHistory={onClearHistory} />);

    const trigger = screen.getByRole('button', { name: '清空查词历史' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('alertdialog', { name: '清空查词历史？' });
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClearHistory).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('returns focus to the trigger when cancelled with the button', async () => {
    render(<WordLookupHistory history={history} />);

    const trigger = screen.getByRole('button', { name: '清空查词历史' });
    trigger.focus();
    fireEvent.click(trigger);

    const cancel = screen.getByRole('button', { name: '取消' });
    await waitFor(() => expect(cancel).toHaveFocus());

    fireEvent.click(cancel);

    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });

  it('confirms the clear action', async () => {
    const onClearHistory = vi.fn();
    render(<WordLookupHistory history={history} onClearHistory={onClearHistory} />);

    fireEvent.click(screen.getByRole('button', { name: '清空查词历史' }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: '取消' })).toHaveFocus();
    });

    fireEvent.click(screen.getByRole('button', { name: '清空' }));
    expect(onClearHistory).toHaveBeenCalledTimes(1);
  });
});
