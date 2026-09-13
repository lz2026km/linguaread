import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../../context/AppContext';
import BottomNav from '../BottomNav';

const renderWithProviders = (ui: React.ReactElement, { route = '/' } = {}) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>
  );
};

describe('BottomNav', () => {
  it('renders 6 core navigation items', () => {
    renderWithProviders(<BottomNav />);
    expect(screen.getByText('首页')).toBeInTheDocument();
    expect(screen.getByText('阅读')).toBeInTheDocument();
    expect(screen.getByText('语法')).toBeInTheDocument();
    expect(screen.getByText('测试')).toBeInTheDocument();
    expect(screen.getByText('词汇')).toBeInTheDocument();
    expect(screen.getByText('设置')).toBeInTheDocument();
  });

  it('highlights the active nav item based on route', () => {
    renderWithProviders(<BottomNav />, { route: '/articles' });
    const activeLink = screen.getByText('阅读').closest('a');
    expect(activeLink).toHaveAttribute('aria-current', 'page');
  });

  it('renders navigation links with correct href', () => {
    renderWithProviders(<BottomNav />);
    const homeLink = screen.getByText('首页').closest('a');
    expect(homeLink).toHaveAttribute('href', '/');
    const articlesLink = screen.getByText('阅读').closest('a');
    expect(articlesLink).toHaveAttribute('href', '/articles');
  });

  it('renders exactly 6 nav items', () => {
    renderWithProviders(<BottomNav />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(6);
  });
});
