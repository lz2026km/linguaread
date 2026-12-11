/**
 * Test utility for rendering components with required providers.
 * Wraps in MemoryRouter, AppProvider, ToastProvider.
 */

import React, { ReactElement } from 'react';
import { render, RenderOptions, RenderResult } from '@testing-library/react';
import { AllProviders, ProvidersWithRoute } from './Providers';

interface RenderWithProvidersOptions extends Omit<RenderOptions, 'wrapper'> {
  route?: string;
  darkMode?: boolean;
  initialProps?: Record<string, unknown>;
}

export function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {}
): RenderResult {
  const { route, darkMode, initialProps, ...renderOptions } = options;

  if (darkMode) {
    document.documentElement.classList.add('dark');
  }

  const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    if (route) {
      return <ProvidersWithRoute route={route}>{children}</ProvidersWithRoute>;
    }
    return <AllProviders>{children}</AllProviders>;
  };

  const result = render(ui, {
    wrapper: Wrapper,
    ...renderOptions,
  });

  if (initialProps) {
    Object.assign(result, { props: initialProps });
  }

  return result;
}

export default renderWithProviders;
