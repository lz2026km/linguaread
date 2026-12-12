import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import LearningParamsSummary from '../LearningParamsSummary';
import { readLearningParams } from '../learningParamsData';

describe('LearningParamsSummary', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('无存储数据时展示默认值与中文标签', () => {
    renderWithProviders(<LearningParamsSummary />);
    expect(screen.getByTestId('learning-params-summary')).toBeInTheDocument();
    expect(screen.getByText('学习参数')).toBeInTheDocument();
    expect(screen.getByText('未设置')).toBeInTheDocument();
    expect(screen.getByText('自定义')).toBeInTheDocument();
    expect(screen.getByTestId('learning-params-settings-link')).toHaveAttribute('href', '/settings');
    expect(screen.getByText('调整设置')).toBeInTheDocument();
  });

  it('读取阅读预设、字号与语速，并展示学习级别', () => {
    localStorage.setItem('linguaread_reader_preset', 'study');
    localStorage.setItem('linguaread_reader_font_size', '20');
    localStorage.setItem('linguaread_voice_settings', JSON.stringify({ speechRate: 1.2 }));
    expect(readLearningParams('初中')).toEqual([
      { label: '学习级别', value: '初中' },
      { label: '阅读预设', value: '精读' },
      { label: '正文字号', value: '20px' },
      { label: '语音语速', value: '1.2×' },
    ]);
    renderWithProviders(<LearningParamsSummary levelLabel="初中" />);
    expect(screen.getByText('初中')).toBeInTheDocument();
    expect(screen.getByText('精读')).toBeInTheDocument();
    expect(screen.getByText('20px')).toBeInTheDocument();
    expect(screen.getByText('1.2×')).toBeInTheDocument();
  });
});
