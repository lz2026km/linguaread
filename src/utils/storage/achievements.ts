// Storage Keys
const ACHIEVEMENTS_KEY = 'linguaread_achievements';
const STREAK_DATA_KEY = 'linguaread_streak_data';

// 已解锁的成就
export interface UnlockedAchievement {
  achievementId: string;
  unlockedAt: string;
}

export interface StreakData {
  currentStreak: number;
  lastCheckInDate: string;
  longestStreak: number;
}

// ========== 成就系统相关 ==========

// 获取已解锁成就列表
export const getUnlockedAchievements = (): UnlockedAchievement[] => {
  try {
    const data = localStorage.getItem(ACHIEVEMENTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting unlocked achievements:', error);
    return [];
  }
};

// 解锁成就
export const unlockAchievement = (achievementId: string): UnlockedAchievement | null => {
  try {
    const unlocked = getUnlockedAchievements();
    const exists = unlocked.some(a => a.achievementId === achievementId);
    if (exists) return null;

    const newAchievement: UnlockedAchievement = {
      achievementId,
      unlockedAt: new Date().toISOString(),
    };
    unlocked.push(newAchievement);
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlocked));
    return newAchievement;
  } catch (error) {
    console.error('Error unlocking achievement:', error);
    return null;
  }
};

// 检查成就是否已解锁
export const isAchievementUnlocked = (achievementId: string): boolean => {
  try {
    const unlocked = getUnlockedAchievements();
    return unlocked.some(a => a.achievementId === achievementId);
  } catch (error) {
    console.error('Error checking achievement status:', error);
    return false;
  }
};

// 获取已解锁成就数量
export const getUnlockedCount = (): number => {
  return getUnlockedAchievements().length;
};

// 获取连击数据
export const getStreakData = (): StreakData => {
  try {
    const data = localStorage.getItem(STREAK_DATA_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return { currentStreak: 0, lastCheckInDate: '', longestStreak: 0 };
  } catch (error) {
    console.error('Error getting streak data:', error);
    return { currentStreak: 0, lastCheckInDate: '', longestStreak: 0 };
  }
};

// 更新连击数据（基于打卡）
export const updateStreakOnCheckIn = (): StreakData => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const streakData = getStreakData();

    if (streakData.lastCheckInDate === today) {
      // 今天已经打卡，不更新
      return streakData;
    } else if (streakData.lastCheckInDate === yesterday) {
      // 昨天打卡了，连续天数+1
      streakData.currentStreak += 1;
    } else {
      // 断开，重新开始
      streakData.currentStreak = 1;
    }

    streakData.lastCheckInDate = today;
    if (streakData.currentStreak > streakData.longestStreak) {
      streakData.longestStreak = streakData.currentStreak;
    }

    localStorage.setItem(STREAK_DATA_KEY, JSON.stringify(streakData));
    return streakData;
  } catch (error) {
    console.error('Error updating streak:', error);
    return { currentStreak: 0, lastCheckInDate: '', longestStreak: 0 };
  }
};
