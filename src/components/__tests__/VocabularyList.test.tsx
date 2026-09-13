import { render, screen } from '@testing-library/react';
import VocabularyList from '../VocabularyList';
import { FavoriteWord } from '../../types';

const mockFavorites: FavoriteWord[] = [
  {
    id: '1',
    word: 'beautiful',
    phonetic: '/ˈbjuːtɪfl/',
    definition: '美丽的',
    partOfSpeech: 'adj.',
    exampleSentence: 'The sunset is beautiful.',
    articleTitle: 'The Beautiful Sunset',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    word: 'amazing',
    phonetic: '/əˈmeɪzɪŋ/',
    definition: '令人惊奇的',
    partOfSpeech: 'adj.',
    exampleSentence: 'What an amazing view!',
    articleTitle: 'Travel Adventures',
    createdAt: new Date().toISOString(),
  },
];

describe('VocabularyList', () => {
  it('renders word list when favorites exist', () => {
    render(<VocabularyList favorites={mockFavorites} onDelete={() => {}} />);
    expect(screen.getByText('beautiful')).toBeInTheDocument();
    expect(screen.getByText('amazing')).toBeInTheDocument();
  });

  it('renders phonetic transcription', () => {
    render(<VocabularyList favorites={mockFavorites} onDelete={() => {}} />);
    expect(screen.getByText('/ˈbjuːtɪfl/')).toBeInTheDocument();
    expect(screen.getByText('/əˈmeɪzɪŋ/')).toBeInTheDocument();
  });

  it('renders word definitions', () => {
    render(<VocabularyList favorites={mockFavorites} onDelete={() => {}} />);
    expect(screen.getByText('美丽的')).toBeInTheDocument();
    expect(screen.getByText('令人惊奇的')).toBeInTheDocument();
  });

  it('calls onDelete when delete button is clicked', async () => {
    const onDelete = vi.fn();
    render(<VocabularyList favorites={mockFavorites} onDelete={onDelete} />);
    const deleteButtons = screen.getAllByTitle('删除');
    deleteButtons[0].click();
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('renders empty state when no favorites', () => {
    render(<VocabularyList favorites={[]} onDelete={() => {}} />);
    expect(screen.getByText('生词本为空')).toBeInTheDocument();
  });
});
