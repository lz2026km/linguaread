import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { AppProvider } from '../../context/AppContext';
import ListeningPage from '../ListeningPage';
import { listeningIndex, LISTENING_LEVELS } from '../../data/generated/listeningIndex';

beforeAll(async () => {
  await i18n.changeLanguage('zh-CN');
});

function renderPage(ui: React.ReactElement) {
  return render(
    <MemoryRouter>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>,
  );
}

describe('ListeningPage compact index', () => {
  it('renders the lesson list immediately from the build-time index', () => {
    renderPage(<ListeningPage />);

    expect(
      screen.getAllByRole('heading', { level: 1 }).some((el) => el.textContent?.includes('听力练习')),
    ).toBe(true);
    expect(document.body.textContent).toContain('1200');
    expect(screen.getAllByRole('button', { name: /At the Coffee Shop/ }).length).toBeGreaterThan(0);
    expect(listeningIndex).toHaveLength(1200);
    expect(LISTENING_LEVELS.map((level) => level.id)).toEqual(['beginner', 'intermediate', 'advanced']);
    expect(listeningIndex[0]).toMatchObject({
      id: expect.any(String),
      title: expect.any(String),
      level: expect.any(String),
      questionCount: expect.any(Number),
    });
  });

  it('filters lessons by level using the compact index only', async () => {
    renderPage(<ListeningPage />);
    expect(screen.getAllByRole('button', { name: /At the Coffee Shop/ }).length).toBeGreaterThan(0);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: '中级' }));

    expect(screen.queryAllByRole('button', { name: /At the Coffee Shop/ })).toHaveLength(0);
    const intermediateCount = listeningIndex.filter((lesson) => lesson.level === 'intermediate').length;
    expect(intermediateCount).toBe(269);
    expect(
      screen.getAllByRole('heading', { level: 1 }).some((el) => el.textContent?.includes('听力练习')),
    ).toBe(true);
  });
});
