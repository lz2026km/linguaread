// Storage Keys
const CHECKIN_RECORDS_KEY = 'linguaread_checkin_records';

export interface CheckInRecord {
  date: string; // 格式: YYYY-MM-DD
  checkedInAt: string; // 时间戳
}

// ========== 学习打卡相关 ==========

// 获取打卡记录
export const getCheckInRecords = (): CheckInRecord[] => {
  try {
    const data = localStorage.getItem(CHECKIN_RECORDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting check-in records:', error);
    return [];
  }
};

// 打卡
export const checkIn = (): CheckInRecord | null => {
  try {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD

    // 检查今天是否已打卡
    const records = getCheckInRecords();
    const alreadyCheckedIn = records.some(r => r.date === dateStr);

    if (alreadyCheckedIn) {
      return null; // 今天已打卡
    }

    const newRecord: CheckInRecord = {
      date: dateStr,
      checkedInAt: new Date().toISOString(),
    };

    records.unshift(newRecord);
    localStorage.setItem(CHECKIN_RECORDS_KEY, JSON.stringify(records));

    return newRecord;
  } catch (error) {
    console.error('Error checking in:', error);
    return null;
  }
};

// 检查指定日期是否已打卡
export const isCheckedIn = (date: string): boolean => {
  try {
    const records = getCheckInRecords();
    return records.some(r => r.date === date);
  } catch (error) {
    console.error('Error checking check-in status:', error);
    return false;
  }
};

// 获取本月的打卡次数
export const getMonthlyCheckInCount = (year: number, month: number): number => {
  try {
    const records = getCheckInRecords();
    const monthStr = `${year}-${String(month).padStart(2, '0')}`;
    return records.filter(r => r.date.startsWith(monthStr)).length;
  } catch (error) {
    console.error('Error getting monthly check-in count:', error);
    return 0;
  }
};

// 获取本年的打卡次数
export const getYearlyCheckInCount = (year: number): number => {
  try {
    const records = getCheckInRecords();
    const yearStr = String(year);
    return records.filter(r => r.date.startsWith(yearStr)).length;
  } catch (error) {
    console.error('Error getting yearly check-in count:', error);
    return 0;
  }
};

// 获取累计打卡次数
export const getTotalCheckInCount = (): number => {
  try {
    return getCheckInRecords().length;
  } catch (error) {
    console.error('Error getting total check-in count:', error);
    return 0;
  }
};

// 获取指定月份的打卡日期列表
export const getCheckInDatesByMonth = (year: number, month: number): string[] => {
  try {
    const records = getCheckInRecords();
    const monthStr = `${year}-${String(month).padStart(2, '0')}`;
    return records.filter(r => r.date.startsWith(monthStr)).map(r => r.date);
  } catch (error) {
    console.error('Error getting check-in dates by month:', error);
    return [];
  }
};
