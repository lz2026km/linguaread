export interface UsageRecord {
  timestamp: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  provider: string;
}

export interface UsageStats {
  totalTokens: number;
  totalRequests: number;
  todayTokens: number;
  todayRequests: number;
  byProvider: Record<string, number>;
}

const STORAGE_KEY = 'linguaread_ai_usage';

export function trackUsage(record: Omit<UsageRecord, 'timestamp'>): void {
  try {
    const records = loadUsage();
    records.push({ ...record, timestamp: new Date().toISOString() });
    const trimmed = records.slice(-500);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error tracking usage:', error);
  }
}

export function loadUsage(): UsageRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getUsageStats(): UsageStats {
  const records = loadUsage();
  const today = new Date().toISOString().split('T')[0];
  const todayRecords = records.filter((r) => r.timestamp.startsWith(today));
  const byProvider: Record<string, number> = {};
  for (const record of records) {
    byProvider[record.provider] = (byProvider[record.provider] || 0) + record.totalTokens;
  }
  return {
    totalTokens: records.reduce((sum, r) => sum + r.totalTokens, 0),
    totalRequests: records.length,
    todayTokens: todayRecords.reduce((sum, r) => sum + r.totalTokens, 0),
    todayRequests: todayRecords.length,
    byProvider,
  };
}

export function clearUsage(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function estimateCost(provider: string, inputTokens: number, outputTokens: number): number {
  const rates: Record<string, { input: number; output: number }> = {
    openai: { input: 0.0025, output: 0.01 },
    anthropic: { input: 0.003, output: 0.015 },
    azure: { input: 0.0025, output: 0.01 },
  };
  const rate = rates[provider] || rates.openai;
  return (inputTokens * rate.input + outputTokens * rate.output) / 1000;
}
