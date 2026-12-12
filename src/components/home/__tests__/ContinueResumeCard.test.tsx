import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import ContinueResumeCard from '../ContinueResumeCard';
import { pickResumeItem } from '../continueResumeData';

const iso = (offsetMs: number) => new Date(Date.now() - offsetMs).toISOString();

describe('ContinueResumeCard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('没有学习记录时显示可操作的兜底态', () => {
    renderWithProviders(<ContinueResumeCard />);
    expect(screen.getByTestId('continue-resume-card')).toBeInTheDocument();
    expect(screen.getByText('还没有学习记录')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /开始阅读/ })).toHaveAttribute('href', '/articles');
  });

  it('注入 null 时同样显示兜底态', () => {
    renderWithProviders(<ContinueResumeCard resumeItem={null} />);
    expect(screen.getByText('读一篇文章或完成一次测验后，这里会显示可继续的内容。')).toBeInTheDocument();
  });

  it('从阅读历史恢复最近文章', () => {
    localStorage.setItem(
      'linguaread_reading_history',
      JSON.stringify([
        {
          articleId: 'a1',
          title: 'The Sun',
          titleZh: '太阳',
          author: 'X',
          level: 'junior',
          readAt: iso(60_000),
        },
      ])
    );
    renderWithProviders(<ContinueResumeCard />);
    expect(screen.getByText('文章')).toBeInTheDocument();
    expect(screen.getByTestId('resume-title')).toHaveTextContent('太阳');
    expect(screen.getByText('继续阅读')).toBeInTheDocument();
    expect(screen.getByTestId('resume-continue-link')).toHaveAttribute('href', '/articles/a1');
  });

  it('课程记录按已有进度显示，并使用首页传入的中文课程名', () => {
    localStorage.setItem(
      'linguaread_course_study_record',
      JSON.stringify([{ courseId: 'c1', lastUnitId: 'u2', lastReadAt: iso(60_000) }])
    );
    localStorage.setItem(
      'linguaread_course_progress',
      JSON.stringify([
        { courseId: 'c1', unitId: 'u1', progress: 40, lastReadAt: iso(120_000), completed: false },
        { courseId: 'c1', unitId: 'u2', progress: 60, lastReadAt: iso(60_000), completed: false },
      ])
    );
    renderWithProviders(
      <ContinueResumeCard courseTitles={{ c1: { title: '初中英语', unitCount: 10 } }} />
    );
    expect(screen.getByText('课程')).toBeInTheDocument();
    expect(screen.getByTestId('resume-title')).toHaveTextContent('初中英语');
    expect(screen.getByText('已完成 50%')).toBeInTheDocument();
    expect(screen.getByTestId('resume-continue-link')).toHaveAttribute('href', '/courses/c1/units/u2');
  });

  it('在多种学习状态中挑选时间最近的一条', () => {
    localStorage.setItem(
      'linguaread_reading_history',
      JSON.stringify([
        {
          articleId: 'a1',
          title: 'The Sun',
          titleZh: '太阳',
          author: 'X',
          level: 'junior',
          readAt: iso(3_600_000),
        },
      ])
    );
    localStorage.setItem(
      'linguaread_quiz_history',
      JSON.stringify([
        {
          id: 'q1',
          date: iso(60_000),
          totalQuestions: 10,
          correctAnswers: 8,
          wrongWords: [],
        },
      ])
    );
    expect(pickResumeItem()?.kind).toBe('quiz');
    renderWithProviders(<ContinueResumeCard />);
    expect(screen.getByText('测验')).toBeInTheDocument();
    expect(screen.getByTestId('resume-title')).toHaveTextContent('词汇测验 8/10');
    expect(screen.getByText('正确率 80%')).toBeInTheDocument();
  });
});
