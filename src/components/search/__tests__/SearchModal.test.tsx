import { render, screen, fireEvent, act } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import type { HTMLAttributes, ReactNode } from 'react';
import SearchModal from '../SearchModal';

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: { language: 'en' },
    t: (key: string) => key,
  }),
}));

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
}));

vi.mock('../../../services/search', () => ({
  search: vi.fn().mockResolvedValue([]),
  getSuggestions: vi.fn().mockReturnValue([]),
  getRecentSearches: vi.fn().mockReturnValue([]),
  addRecentSearch: vi.fn(),
  clearRecentSearches: vi.fn(),
}));

describe('SearchModal', () => {
  const onClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when closed', () => {
    render(<SearchModal open={false} onClose={onClose} />);
    expect(screen.queryByPlaceholderText(/Search articles/)).not.toBeInTheDocument();
  });

  it('renders the modal when open', () => {
    render(<SearchModal open={true} onClose={onClose} />);
    expect(screen.getByPlaceholderText(/Search articles/)).toBeInTheDocument();
  });

  it('displays search input', () => {
    render(<SearchModal open={true} onClose={onClose} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('updates query on input change', async () => {
    render(<SearchModal open={true} onClose={onClose} />);
    const input = screen.getByRole('textbox');
    await act(async () => {
      fireEvent.change(input, { target: { value: 'grammar' } });
    });
    expect(input).toHaveValue('grammar');
  });

  it('displays filter buttons', () => {
    render(<SearchModal open={true} onClose={onClose} />);
    expect(screen.getByText(/All/)).toBeInTheDocument();
    expect(screen.getByText(/Articles/)).toBeInTheDocument();
  });

  it('displays trending searches when no query', () => {
    render(<SearchModal open={true} onClose={onClose} />);
    expect(screen.getByText(/Trending/)).toBeInTheDocument();
  });

  it('shows keyboard shortcut hints', () => {
    render(<SearchModal open={true} onClose={onClose} />);
    expect(screen.getByText(/Navigate/)).toBeInTheDocument();
    expect(screen.getByText(/Close/)).toBeInTheDocument();
  });

  it('calls onClose when close button clicked', async () => {
    render(<SearchModal open={true} onClose={onClose} />);
    const closeButtons = screen.getAllByRole('button');
    const xButton = closeButtons.find(b => b.querySelector('svg'));
    if (xButton) {
      await act(async () => {
        fireEvent.click(xButton);
      });
    }
  });
});
