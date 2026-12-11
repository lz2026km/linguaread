import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import WritingFeedbackCard from '../WritingFeedbackCard';
import type { GrammarReportLike, WritingScoreLike } from '../../services/ai/writingFeedback';

const TEXT = 'this is more better.';

const REPORT: GrammarReportLike = {
  issues: [
    {
      type: 'grammar',
      messageZh: 'better 本身已是比较级',
      start: TEXT.indexOf('more better'),
      end: TEXT.indexOf('more better') + 'more better'.length,
      suggestion: 'better',
      severity: 'warning',
    },
  ],
  score: 90,
  summaryZh: '写得很好！几乎没有问题。',
};

function criterion(score: number) {
  return { score, maxScore: 100, percentage: score, details: ['本地规则细节'] };
}

const SCORE: WritingScoreLike = {
  overall: 72,
  grammar: criterion(70),
  vocabulary: criterion(85),
  coherence: criterion(60),
  structure: criterion(90),
  feedback: [],
  suggestions: ['Start your sentence with a capital letter.'],
};

describe('WritingFeedbackCard', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => 'blob:test'),
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: vi.fn(),
    });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders rubric breakdown, before/after and an honest local label', () => {
    render(
      <WritingFeedbackCard
        text={TEXT}
        report={REPORT}
        score={SCORE}
        extraSuggestions={['Add transition words for better flow']}
      />
    );

    expect(screen.getByLabelText('可操作的本地批改反馈')).toBeInTheDocument();
    expect(screen.getByText('本地规则批改')).toBeInTheDocument();
    expect(screen.getByText('综合 72/100 · 合格')).toBeInTheDocument();
    expect(screen.getByText('语法准确度')).toBeInTheDocument();
    expect(screen.getByText('改前 → 改后（本地规则建议）')).toBeInTheDocument();
    expect(screen.getByText('more better')).toBeInTheDocument();
    expect(screen.getByText('better')).toBeInTheDocument();
    expect(screen.getByText(/不代表教师或考官评分/)).toBeInTheDocument();
  });

  it('lets learners check off actionable items', () => {
    render(<WritingFeedbackCard text={TEXT} report={REPORT} score={SCORE} />);

    const item = screen.getByRole('button', { name: /检查句首字母大写/ });
    expect(item).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(item);
    expect(item).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(item);
    expect(item).toHaveAttribute('aria-pressed', 'false');
  });

  it('copies and exports the feedback without claiming an external model', async () => {
    render(<WritingFeedbackCard text={TEXT} report={REPORT} score={SCORE} />);

    fireEvent.click(screen.getByRole('button', { name: '复制本地批改反馈' }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: '复制本地批改反馈' })).toHaveTextContent('已复制');
    });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      expect.stringContaining('非 AI 模型评分')
    );

    fireEvent.click(screen.getByRole('button', { name: '导出本地批改反馈为文本文件' }));
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:test');
  });

  it('renders nothing when there is no local report', () => {
    const { container } = render(<WritingFeedbackCard text="" report={null} score={null} />);
    expect(container).toBeEmptyDOMElement();
  });
});
