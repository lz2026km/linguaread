import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../../context/AppContext';
import Header from '../Header';

const renderWithProviders = (ui: React.ReactElement, { route = '/' } = {}) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>
  );
};

describe('Header', () => {
  it('renders the app name on desktop', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText('老刘爱英语')).toBeInTheDocument();
  });

  it('renders back button when showBack is true', () => {
    renderWithProviders(<Header showBack />, { route: '/articles' });
    expect(screen.getByText('返回')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    renderWithProviders(<Header title="测试标题" />);
    expect(screen.getByText('测试标题')).toBeInTheDocument();
  });

  it('shows vocabulary and settings icons', () => {
    renderWithProviders(<Header />, { route: '/' });
    const svgIcons = document.querySelectorAll('svg');
    expect(svgIcons.length).toBeGreaterThan(0);
  });
});
