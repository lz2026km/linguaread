interface CoinBalance {
  amount: number;
  lastUpdated: string;
}

interface CoinTransaction {
  id: string;
  type: 'earn' | 'spend';
  amount: number;
  balance: number;
  reason: string;
  category: string;
  timestamp: string;
}

interface CoinReward {
  type: string;
  amount: number;
  dailyLimit?: number;
  description: string;
}

const COIN_STORAGE_KEY = 'linguaread_coins';
const TRANSACTION_STORAGE_KEY = 'linguaread_coin_transactions';

const REWARDS: Record<string, CoinReward> = {
  daily_checkin: { type: 'daily_checkin', amount: 10, dailyLimit: 1, description: '每日签到' },
  read_article: { type: 'read_article', amount: 5, dailyLimit: 10, description: '阅读文章' },
  learn_words: { type: 'learn_words', amount: 2, dailyLimit: 50, description: '学习新单词' },
  complete_quiz: { type: 'complete_quiz', amount: 15, dailyLimit: 5, description: '完成测试' },
  maintain_streak: { type: 'maintain_streak', amount: 20, description: '保持连续学习' },
  perfect_quiz: { type: 'perfect_quiz', amount: 30, dailyLimit: 3, description: '测试满分' },
  daily_quest: { type: 'daily_quest', amount: 25, dailyLimit: 1, description: '完成每日任务' },
  achievement: { type: 'achievement', amount: 50, description: '解锁成就' },
  referral: { type: 'referral', amount: 100, description: '邀请好友' },
};

const SPEND_OPTIONS: Record<string, { amount: number; description: string }> = {
  streak_insurance: { amount: 100, description: '连续天数保险' },
  double_xp: { amount: 50, description: '双倍经验卡' },
  theme_unlock: { amount: 200, description: '解锁主题' },
  avatar_frame: { amount: 150, description: '头像框' },
};

class CoinService {
  private balance: CoinBalance;
  private transactions: CoinTransaction[];
  private dailyCounts: Record<string, number>;

  constructor() {
    this.balance = this.loadBalance();
    this.transactions = this.loadTransactions();
    this.dailyCounts = this.loadDailyCounts();
  }

  private loadBalance(): CoinBalance {
    try {
      const data = localStorage.getItem(COIN_STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data) as Partial<CoinBalance> | null;
        if (parsed && typeof parsed.amount === 'number' && Number.isFinite(parsed.amount)) {
          return {
            amount: parsed.amount,
            lastUpdated:
              typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : new Date().toISOString(),
          };
        }
      }
    } catch (error) {
   console.warn('[coinService.ts] Ignored error:', error);
 }
    return { amount: 0, lastUpdated: new Date().toISOString() };
  }

  private saveBalance() {
    try {
      localStorage.setItem(COIN_STORAGE_KEY, JSON.stringify(this.balance));
    } catch (error) {
   console.warn('[coinService.ts] Ignored error:', error);
 }
  }

  private loadTransactions(): CoinTransaction[] {
    try {
      const data = localStorage.getItem(TRANSACTION_STORAGE_KEY);
      if (data) {
        const parsed: unknown = JSON.parse(data);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (tx): tx is CoinTransaction =>
              Boolean(tx) && typeof tx === 'object' && typeof (tx as CoinTransaction).amount === 'number'
          );
        }
      }
    } catch (error) {
   console.warn('[coinService.ts] Ignored error:', error);
 }
    return [];
  }

  private saveTransactions() {
    try {
      const limited = this.transactions.slice(-100);
      localStorage.setItem(TRANSACTION_STORAGE_KEY, JSON.stringify(limited));
    } catch (error) {
   console.warn('[coinService.ts] Ignored error:', error);
 }
  }

  private loadDailyCounts(): Record<string, number> {
    const today = new Date().toDateString();
    try {
      const data = localStorage.getItem('linguaread_daily_coin_counts');
      if (data) {
        const parsed = JSON.parse(data) as { date?: unknown; counts?: unknown } | null;
        if (
          parsed &&
          parsed.date === today &&
          parsed.counts &&
          typeof parsed.counts === 'object' &&
          !Array.isArray(parsed.counts)
        ) {
          return parsed.counts as Record<string, number>;
        }
      }
    } catch (error) {
   console.warn('[coinService.ts] Ignored error:', error);
 }
    return {};
  }

  private saveDailyCounts() {
    try {
      localStorage.setItem('linguaread_daily_coin_counts', JSON.stringify({
        date: new Date().toDateString(),
        counts: this.dailyCounts,
      }));
    } catch (error) {
   console.warn('[coinService.ts] Ignored error:', error);
 }
  }

  getBalance(): number {
    return this.balance.amount;
  }

  earnCoins(type: string, customAmount?: number): { success: boolean; amount: number; message: string } {
    const reward = REWARDS[type];
    if (!reward) {
      return { success: false, amount: 0, message: '未知奖励类型' };
    }

    if (reward.dailyLimit) {
      const count = this.dailyCounts[type] || 0;
      if (count >= reward.dailyLimit) {
        return { success: false, amount: 0, message: '今日已达上限' };
      }
    }

    const amount = customAmount || reward.amount;
    this.balance.amount += amount;
    this.balance.lastUpdated = new Date().toISOString();

    this.dailyCounts[type] = (this.dailyCounts[type] || 0) + 1;

    const transaction: CoinTransaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'earn',
      amount,
      balance: this.balance.amount,
      reason: reward.description,
      category: type,
      timestamp: new Date().toISOString(),
    };

    this.transactions.unshift(transaction);
    this.saveBalance();
    this.saveTransactions();
    this.saveDailyCounts();

    return { success: true, amount, message: `+${amount} 金币` };
  }

  spendCoins(type: string): { success: boolean; amount: number; message: string } {
    const option = SPEND_OPTIONS[type];
    if (!option) {
      return { success: false, amount: 0, message: '未知消费选项' };
    }

    if (this.balance.amount < option.amount) {
      return { success: false, amount: 0, message: '金币不足' };
    }

    this.balance.amount -= option.amount;
    this.balance.lastUpdated = new Date().toISOString();

    const transaction: CoinTransaction = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'spend',
      amount: option.amount,
      balance: this.balance.amount,
      reason: option.description,
      category: type,
      timestamp: new Date().toISOString(),
    };

    this.transactions.unshift(transaction);
    this.saveBalance();
    this.saveTransactions();

    return { success: true, amount: option.amount, message: `-${option.amount} 金币` };
  }

  getTransactions(limit = 20): CoinTransaction[] {
    return this.transactions.slice(0, limit);
  }

  getDailyCount(type: string): number {
    return this.dailyCounts[type] || 0;
  }

  getRemainingDaily(type: string): number {
    const reward = REWARDS[type];
    if (!reward || !reward.dailyLimit) return Infinity;
    return Math.max(0, reward.dailyLimit - (this.dailyCounts[type] || 0));
  }

  getRewards(): Record<string, CoinReward> {
    return { ...REWARDS };
  }

  getSpendOptions(): Record<string, { amount: number; description: string }> {
    return { ...SPEND_OPTIONS };
  }

  getWeeklyEarnings(): number {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    return this.transactions
      .filter(t => t.type === 'earn' && new Date(t.timestamp) > weekAgo)
      .reduce((sum, t) => sum + t.amount, 0);
  }

  reset() {
    this.balance = { amount: 0, lastUpdated: new Date().toISOString() };
    this.transactions = [];
    this.dailyCounts = {};
    this.saveBalance();
    this.saveTransactions();
    this.saveDailyCounts();
  }
}

let instance: CoinService | null = null;

export const getCoinService = (): CoinService => {
  if (!instance) {
    instance = new CoinService();
  }
  return instance;
};

export type { CoinBalance, CoinTransaction, CoinReward };
export { REWARDS, SPEND_OPTIONS };
export default CoinService;
