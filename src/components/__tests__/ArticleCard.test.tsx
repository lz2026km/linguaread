import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ArticleCard from '../ArticleCard';
import { Article } from '../../types';

const mockArticle: Article = {
  id: 'test-1',
  title: 'The Beautiful Sunset',
  titleZh: '美丽的日落',
  contentEn: 'The sunset was beautiful.',
  contentZh: '日落很美。',
  level: 'elementary',
  category: 'literature',
  author: 'Test Author',
  wordCount: 150,
  difficulty: 1,
  createdAt: '2026-01-01',
};

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe('ArticleCard', () => {
  it('renders article title', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('The Beautiful Sunset')).toBeInTheDocument();
  });

  it('renders Chinese title', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('美丽的日落')).toBeInTheDocument();
  });

  it('renders word count', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('150 词')).toBeInTheDocument();
  });

  it('renders difficulty badge', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('简单')).toBeInTheDocument();
  });

  it('renders author name', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    expect(screen.getByText('作者：Test Author')).toBeInTheDocument();
  });
});
