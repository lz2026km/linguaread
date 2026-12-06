import { beforeEach, describe, expect, it } from 'vitest';
import CoinService from '../shop/coinService';

describe('shop/coinService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts at zero and persists earnings', () => {
    const service = new CoinService();
    expect(service.getBalance()).toBe(0);

    const result = service.earnCoins('daily_checkin');
    expect(result.success).toBe(true);
    expect(result.amount).toBe(10);
    expect(service.getBalance()).toBe(10);

    // A fresh instance reads the persisted balance.
    expect(new CoinService().getBalance()).toBe(10);
  });

  it('enforces daily limits per reward', () => {
    const service = new CoinService();
    expect(service.earnCoins('daily_checkin').success).toBe(true);
    const second = service.earnCoins('daily_checkin');

    expect(second.success).toBe(false);
    expect(second.message).toBe('今日已达上限');
    expect(service.getRemainingDaily('daily_checkin')).toBe(0);
    expect(service.getDailyCount('daily_checkin')).toBe(1);
  });

  it('rejects unknown rewards', () => {
    const service = new CoinService();
    expect(service.earnCoins('not-a-reward').success).toBe(false);
  });

  it('spends only when the balance is sufficient', () => {
    const service = new CoinService();
    service.earnCoins('referral'); // +100

    const doubleXp = service.spendCoins('double_xp'); // 50
    expect(doubleXp.success).toBe(true);
    expect(service.getBalance()).toBe(50);

    const theme = service.spendCoins('theme_unlock'); // 200
    expect(theme.success).toBe(false);
    expect(theme.message).toBe('金币不足');
    expect(service.getBalance()).toBe(50);
  });

  it('records transactions newest-first and sums weekly earnings', () => {
    const service = new CoinService();
    service.earnCoins('read_article');
    service.earnCoins('complete_quiz');

    const transactions = service.getTransactions();
    expect(transactions).toHaveLength(2);
    expect(transactions[0].category).toBe('complete_quiz');
    expect(transactions.every((tx) => tx.type === 'earn')).toBe(true);
    expect(service.getWeeklyEarnings()).toBe(20);
  });

  it('resets balance, transactions and daily counters', () => {
    const service = new CoinService();
    service.earnCoins('achievement');
    service.reset();

    expect(service.getBalance()).toBe(0);
    expect(service.getTransactions()).toEqual([]);
    expect(service.getDailyCount('achievement')).toBe(0);
  });

  it('falls back to zero on corrupt storage', () => {
    localStorage.setItem('linguaread_coins', '{bad json');
    localStorage.setItem('linguaread_coin_transactions', 'null');
    const service = new CoinService();

    expect(service.getBalance()).toBe(0);
    expect(service.getTransactions()).toEqual([]);
  });
});
