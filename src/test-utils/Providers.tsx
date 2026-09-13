import React, { ReactElement } from 'react';
import { MemoryRouter, MemoryRouterProps } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import { ToastProvider } from '../components/ui/Toast';

interface AllProvidersProps {
  children: React.ReactNode;
}

export const AllProviders: React.FC<AllProvidersProps> = ({ children }) => (
  <MemoryRouter>
    <AppProvider>
      <ToastProvider>{children}</ToastProvider>
    </AppProvider>
  </MemoryRouter>
);

interface ProvidersWithRouteProps {
  children: React.ReactNode;
  route?: string;
  routerProps?: Partial<MemoryRouterProps>;
}

export const ProvidersWithRoute: React.FC<ProvidersWithRouteProps> = ({
  children,
  route,
  routerProps,
}) => (
  <MemoryRouter initialEntries={route ? [route] : undefined} {...routerProps}>
    <AppProvider>
      <ToastProvider>{children}</ToastProvider>
    </AppProvider>
  </MemoryRouter>
);
