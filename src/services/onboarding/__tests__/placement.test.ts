import { describe, it, expect, beforeEach } from 'vitest';
import { levelFromScore, levelLabelZh, normalizePlacementLevel } from '../placement';
import {
  clearOnboarding,
  isOnboardingComplete,
  loadOnboarding,
  saveOnboarding,
  summarizeOnboarding,
} from '../profileStorage';

describe('placement', () => {
  it('maps scores to levels with the original thresholds', () => {
    expect(levelFromScore(0)).toBe('elementary');
    expect(levelFromScore(3)).toBe('elementary');
    expect(levelFromScore(4)).toBe('junior');
    expect(levelFromScore(6)).toBe('junior');
    expect(levelFromScore(7)).toBe('senior');
    expect(levelFromScore(8)).toBe('senior');
    expect(levelFromScore(9)).toBe('university');
    expect(levelFromScore(10)).toBe('university');
  });

  it('scales tests with a different question count', () => {
    expect(levelFromScore(2, 5)).toBe('junior');
    expect(levelFromScore(5, 5)).toBe('university');
  });

  it('normalises ids and Chinese labels', () => {
    expect(normalizePlacementLevel('senior')).toBe('senior');
    expect(normalizePlacementLevel('高中')).toBe('senior');
    expect(normalizePlacementLevel('')).toBeNull();
    expect(normalizePlacementLevel(undefined)).toBeNull();
    expect(levelLabelZh('university')).toBe('大学');
  });
});

describe('onboarding profile storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('round-trips and fills defaults for legacy profiles', () => {
    localStorage.setItem(
      'linguaread_onboarding',
      JSON.stringify({ goal: 'travel', level: 'junior', interests: ['music'], dailyMinutes: 20, notifications: true }),
    );
    const profile = loadOnboarding();
    expect(profile).toMatchObject({
      goal: 'travel',
      level: 'junior',
      dailyMinutes: 20,
      notifications: true,
      reminderTime: '20:00',
    });
    expect(isOnboardingComplete()).toBe(true);
  });

  it('repairs invalid shapes and clamps values', () => {
    localStorage.setItem(
      'linguaread_onboarding',
      JSON.stringify({ dailyMinutes: -5, interests: 'nope', reminderTime: '99:99' }),
    );
    const profile = loadOnboarding();
    expect(profile?.dailyMinutes).toBe(15);
    expect(profile?.interests).toEqual([]);
    expect(profile?.reminderTime).toBe('20:00');

    localStorage.setItem('linguaread_onboarding', 'null');
    expect(loadOnboarding()).toBeNull();
  });

  it('summarises the saved profile', () => {
    saveOnboarding({
      goal: 'study',
      level: 'senior',
      interests: ['science'],
      dailyMinutes: 30,
      notifications: true,
      reminderTime: '07:30',
    });
    expect(summarizeOnboarding()).toMatchObject({
      goalLabel: '学业考试',
      levelLabel: '高中',
      dailyMinutes: 30,
      reminderTime: '07:30',
      interests: [{ id: 'science', label: '科学' }],
    });
  });

  it('clears the profile', () => {
    saveOnboarding({
      goal: 'hobby',
      level: 'elementary',
      interests: ['art'],
      dailyMinutes: 10,
      notifications: false,
    });
    clearOnboarding();
    expect(isOnboardingComplete()).toBe(false);
  });
});
