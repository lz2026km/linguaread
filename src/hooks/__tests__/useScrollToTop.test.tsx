import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';
import { useScrollToTop } from '../../hooks/useScrollToTop';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter>{children}</MemoryRouter>
);

describe('useScrollToTop', () => {
  it('scrolls to top on mount', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    renderHook(() => useScrollToTop(), { wrapper });
    expect(scrollToSpy).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
    scrollToSpy.mockRestore();
  });

  it('accepts custom scroll behavior', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    renderHook(() => useScrollToTop('instant'), { wrapper });
    expect(scrollToSpy).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
    scrollToSpy.mockRestore();
  });
});
