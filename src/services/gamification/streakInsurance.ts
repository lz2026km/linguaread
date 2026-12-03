import type { StreakInsurance } from '../../types';
import { getTotalXp, addXp } from './xp';

export const STREAK_INSURANCE_KEY = 'linguaread_streak_insurance';
export const STREAK_INSURANCE_COST_PER_DAY = 50;

interface StreakInsuranceData {
  daysRemaining: number;
  totalUsed: number;
}

function getInsuranceData(): StreakInsuranceData {
  try {
    const stored = localStorage.getItem(STREAK_INSURANCE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
   console.warn('[streakInsurance.ts] Ignored error:', error);
 }
  return { daysRemaining: 0, totalUsed: 0 };
}

function saveInsuranceData(data: StreakInsuranceData): void {
  localStorage.setItem(STREAK_INSURANCE_KEY, JSON.stringify(data));
}

export function getStreakInsurance(): StreakInsurance {
  const data = getInsuranceData();
  return {
    daysRemaining: data.daysRemaining,
    totalUsed: data.totalUsed,
  };
}

export function buyStreakInsurance(days: number): boolean {
  if (days <= 0) return false;
  const totalCost = days * STREAK_INSURANCE_COST_PER_DAY;
  const currentXp = getTotalXp();
  if (currentXp < totalCost) return false;

  addXp('streakInsurance', -totalCost);

  const data = getInsuranceData();
  data.daysRemaining += days;
  saveInsuranceData(data);

  return true;
}

export function useStreakInsurance(): boolean {
  const data = getInsuranceData();
  if (data.daysRemaining <= 0) return false;

  data.daysRemaining -= 1;
  data.totalUsed += 1;
  saveInsuranceData(data);
  return true;
}

export function hasStreakInsurance(): boolean {
  return getInsuranceData().daysRemaining > 0;
}

export function getInsuranceCost(days: number): number {
  return days * STREAK_INSURANCE_COST_PER_DAY;
}

export function getInsuranceDaysRemaining(): number {
  return getInsuranceData().daysRemaining;
}

export function getTotalInsuranceUsed(): number {
  return getInsuranceData().totalUsed;
}

export function resetInsurance(): void {
  localStorage.removeItem(STREAK_INSURANCE_KEY);
}

export function canAffordInsurance(days: number): boolean {
  const cost = getInsuranceCost(days);
  return getTotalXp() >= cost;
}
