import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LevelCard from '../LevelCard';
import { LevelInfo } from '../../types';

const mockLevel: LevelInfo = {
  id: 'elementary',
  name: 'Elementary',
  nameZh: '小学',
  description: '简单词汇，基础句子',
  icon: '🌱',
  color: 'from-green-400 to-emerald-500',
};

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe('LevelCard', () => {
  it('renders level name in Chinese', () => {
    renderWithRouter(<LevelCard level={mockLevel} isSelected={false} onClick={() => {}} />);
    expect(screen.getByText('小学')).toBeInTheDocument();
  });

  it('renders level name in English', () => {
    renderWithRouter(<LevelCard level={mockLevel} isSelected={false} onClick={() => {}} />);
    expect(screen.getByText('Elementary')).toBeInTheDocument();
  });

  it('renders level icon', () => {
    renderWithRouter(<LevelCard level={mockLevel} isSelected={false} onClick={() => {}} />);
    expect(screen.getByText('🌱')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn();
    renderWithRouter(<LevelCard level={mockLevel} isSelected={false} onClick={onClick} />);
    const button = screen.getByRole('button');
    button.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
