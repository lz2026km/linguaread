import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import ReadingGoalsWidget from '../ReadingGoalsWidget';

const goals = {
  dailyReading: { current: 10, target: 20 },
  weeklyArticles: { current: 2, target: 7 },
  monthlyVocab: { current: 30, target: 100 },
  streakGoal: { current: 3, target: 7 },
};

describe('ReadingGoalsWidget accessibility', () => {
  it('labels the icon-only edit/save button', () => {
    const onEditGoals = vi.fn();
    render(<ReadingGoalsWidget goals={goals} onEditGoals={onEditGoals} />);

    const editButton = screen.getByRole('button', { name: '编辑阅读目标' });
    expect(editButton).toHaveAttribute('title', '编辑阅读目标');

    fireEvent.click(editButton);

    const saveButton = screen.getByRole('button', { name: '保存阅读目标' });
    expect(saveButton).toHaveAttribute('title', '保存阅读目标');

    fireEvent.click(saveButton);
    expect(onEditGoals).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: '编辑阅读目标' })).toBeInTheDocument();
  });

  it('does not render the edit button when editing is not wired', () => {
    render(<ReadingGoalsWidget goals={goals} />);
    expect(screen.queryByRole('button', { name: '编辑阅读目标' })).not.toBeInTheDocument();
  });
});
