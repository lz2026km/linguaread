import React, { useMemo, useState } from 'react';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
import { Trophy, Clock, AlertCircle, Medal, ChevronRight, Crown, Star, UserRound, ChevronLeft } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../context/useApp';
import { getWrongWords } from '../utils/storage';
import { getTotalXp } from '../services/gamification/xp';
import { collectLocalLearningMetrics } from '../components/analytics/localLearningStats';
import {
  readingLeaderboard,
  wrongWordsLeaderboard,
  DEMO_PARTICIPANT_LABEL,
  type LeaderboardUser,
} from '../data/mockLeaderboard';
import { allMockLeaderboard } from '../data/mockContent';

type TabType = 'total' | 'reading' | 'wrong';

const PAGE_SIZE = 10;

interface LeaderboardItem {
  rank: number;
  name: string;
  avatar: string;
  value: number;
  label: string;
  isMe?: boolean;
  isDemo?: boolean;
  level?: string;
}

const TAB_DATA: Record<TabType, LeaderboardUser[]> = {
  total: allMockLeaderboard,
  reading: readingLeaderboard,
  wrong: wrongWordsLeaderboard,
};

const TAB_LABEL: Record<TabType, string> = {
  total: '综合积分',
  reading: '阅读时长（分钟）',
  wrong: '已攻克错词',
};

const LEVEL_LABEL: Record<string, string> = {
  elementary: '初级',
  junior: '中级',
  senior: '高级',
  university: '大学',
};

const LeaderboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('total');
  const [page, setPage] = useState(1);
  const { quizHistory } = useApp();

  const userStats = useMemo(() => {
    const metrics = collectLocalLearningMetrics();
    const totalXp = getTotalXp();
    const masteredWrongWords = getWrongWords().filter(w => w.mastered).length;
    const quizScore = quizHistory.reduce((acc, h) => acc + h.correctAnswers * 10, 0);
    return {
      total: totalXp + quizScore + metrics.totalCheckIns * 20 + metrics.achievements * 30,
      reading: Math.round(metrics.readingSecondsTotal / 60),
      wrong: masteredWrongWords,
      readingMinutes: Math.round(metrics.readingSecondsTotal / 60),
      checkIns: metrics.totalCheckIns,
      achievements: metrics.achievements,
      hasData: metrics.hasData,
    };
  }, [quizHistory]);

  const leaderboard = useMemo(() => {
    const rows: LeaderboardItem[] = TAB_DATA[activeTab].map(entry => ({
      rank: 0,
      name: entry.nickname,
      avatar: entry.avatar,
      value: entry.score,
      label: `${LEVEL_LABEL[entry.level] ?? entry.level} · ${DEMO_PARTICIPANT_LABEL}`,
      isDemo: true,
      level: entry.level,
    }));

    if (userStats.hasData) {
      rows.push({
        rank: 0,
        name: '我（本机学习记录）',
        avatar: '🙂',
        value: userStats[activeTab],
        label: '我的成绩 · 本地数据',
        isMe: true,
      });
    }

    const merged = rows.sort((a, b) => b.value - a.value);
    merged.forEach((row, i) => {
      row.rank = i + 1;
    });
    return merged;
  }, [activeTab, userStats]);

  const totalPages = Math.max(1, Math.ceil(leaderboard.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = leaderboard.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const myRank = userStats.hasData ? (leaderboard.find(item => item.isMe)?.rank ?? null) : null;

  const selectTab = (key: TabType) => {
    setActiveTab(key);
    setPage(1);
  };

  const tabs = [
    { key: 'total' as TabType, label: '总分', icon: Trophy },
    { key: 'reading' as TabType, label: '阅读时长', icon: Clock },
    { key: 'wrong' as TabType, label: '攻克错词', icon: AlertCircle },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-amber-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-text-muted" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="w-5 h-5 flex items-center justify-center text-sm text-text-muted">{rank}</span>;
  };

  const podium = leaderboard.slice(0, 3);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-indigo-50 via-violet-50/40 to-white text-text-primary dark:from-slate-950 dark:via-indigo-950/30 dark:to-slate-900">
      <div className="bg-mesh pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <Header showBack title="排行榜" />

      <PageContainer width="default" className="relative xl:max-w-6xl">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h1 className="text-2xl font-bold text-text-primary">学习排行榜</h1>
          </div>
          <p className="text-sm text-text-muted">你的成绩由本机学习记录实时计算，未连接在线排行榜服务</p>
          <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
            {DEMO_PARTICIPANT_LABEL}数据：其他用户与积分为本地模拟，仅用于界面展示
          </p>
        </div>

        {!userStats.hasData && (
          <div role="status" className="mb-5 flex items-start gap-3 rounded-card border border-amber-200 bg-amber-50 p-4 text-left dark:border-amber-900/50 dark:bg-amber-900/20">
            <AlertCircle className="mt-0.5 w-5 h-5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">暂无本地学习数据</p>
              <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">
                完成一次阅读、测验或打卡后，你的真实成绩才会加入榜单。下方条目均为{DEMO_PARTICIPANT_LABEL}用户，不代表真实学习者。
              </p>
            </div>
          </div>
        )}

        {/* 领先者展示台 */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {podium.map((item, idx) => (
            <div
              key={`${item.rank}-${item.name}`}
              className={`surface-card hover-lift flex min-w-0 flex-col items-center justify-center gap-1.5 p-4 sm:p-5 ${
                idx === 0
                  ? 'border-amber-300/70 bg-gradient-to-b from-amber-50 via-white to-violet-50/40 shadow-glow dark:border-amber-700/50 dark:from-amber-950/30 dark:via-gray-900 dark:to-violet-950/20'
                  : 'bg-gradient-to-b from-white to-surface-raised dark:from-gray-800 dark:to-gray-900'
              }`}
            >
              {getRankIcon(item.rank)}
              <span className="text-3xl my-2" aria-hidden>{item.avatar}</span>
              <p className="text-sm font-medium text-text-primary text-center truncate max-w-full">
                {item.name}
                {item.isDemo && (
                  <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                    {DEMO_PARTICIPANT_LABEL}
                  </span>
                )}
              </p>
              <p className="text-xs font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">{item.value.toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="relative mb-6 overflow-hidden rounded-card bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-5 text-white shadow-glow">
          <div className="bg-mesh absolute inset-0 opacity-90" aria-hidden="true" />
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
          <div className="relative z-10">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-white/90 text-sm flex items-center gap-1"><UserRound className="w-4 h-4" />我的排名</p>
              <p className="text-3xl font-bold tabular-nums">{myRank === null ? '—' : `#${myRank}`}</p>
              {myRank === null && <p className="text-[11px] text-white/80">暂无本地记录，无法计算排名</p>}
            </div>
            <div className="flex items-center gap-5">
              <div className="text-center">
                <p className="text-white/90 text-xs">累计积分</p>
                <p className="font-bold">{userStats.total.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-white/90 text-xs">阅读</p>
                <p className="font-bold">{userStats.readingMinutes}min</p>
              </div>
              <div className="text-center">
                <p className="text-white/90 text-xs">打卡</p>
                <p className="font-bold">{userStats.checkIns}天</p>
              </div>
              <div className="text-center hidden sm:block">
                <p className="text-white/90 text-xs">成就</p>
                <p className="font-bold">{userStats.achievements}</p>
              </div>
            </div>
          </div>
          </div>
        </div>

        <div className="mb-4 flex rounded-control border border-subtle bg-surface p-1 shadow-e1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <Button variant={isActive ? 'soft' : 'ghost'} size="sm"
                key={tab.key}
                onClick={() => selectTab(tab.key)}
                aria-pressed={isActive}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : ''}`} />
                <span className="text-sm font-medium">{tab.label}</span>
              </Button>
            );
          })}
        </div>
        <p className="text-xs text-text-muted mb-3 text-center">排序依据：{TAB_LABEL[activeTab]}（按本机记录降序）</p>

        <div className="space-y-2" aria-live="polite">
          {visibleRows.map((item) => (
            <div
              key={`${item.name}-${item.rank}`}
              className={`flex items-center rounded-control border px-4 py-3 transition-all duration-fast motion-safe:hover:-translate-y-px ${
                item.isMe
                  ? 'border-violet-300 bg-gradient-to-r from-indigo-50 to-violet-50 shadow-e1 ring-1 ring-violet-200 dark:border-violet-700/60 dark:from-indigo-950/40 dark:to-violet-950/30 dark:ring-violet-800/40'
                  : 'surface-card hover-lift'
              }`}
            >
              <div className="w-10 flex items-center justify-center">{getRankIcon(item.rank)}</div>
              <span className="text-2xl mr-3" aria-hidden>{item.avatar}</span>
              <div className="flex-1 ml-1 min-w-0">
                <p className={`font-medium truncate ${item.isMe ? 'text-indigo-700 dark:text-indigo-200' : 'text-text-primary'}`}>
                  {item.name}
                  {item.isDemo && (
                    <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 align-middle text-[10px] font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                      {DEMO_PARTICIPANT_LABEL}
                    </span>
                  )}
                </p>
                <p className="text-xs text-text-muted">{item.label}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold tabular-nums text-indigo-600 dark:text-indigo-300">
                  {item.value.toLocaleString()}
                </span>
                {item.isMe ? (
                  <Star className="w-4 h-4 text-amber-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-text-muted" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 分页：保持排序不变，只切换可见区间 */}
        <nav className="mt-5 flex items-center justify-center gap-3" aria-label="排行榜分页">
          <Button
            variant="outline"
            size="sm"
            disabled={safePage <= 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            上一页
          </Button>
          <span className="text-xs tabular-nums text-text-muted" aria-live="polite">
            第 {safePage} / {totalPages} 页
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            iconRight={<ChevronRight className="w-4 h-4" />}
          >
            下一页
          </Button>
        </nav>

        <div className="mt-6 text-center text-xs text-text-muted">
          <p>所有其他用户均为{DEMO_PARTICIPANT_LABEL}数据；你的成绩来自本机学习记录，未连接在线排行榜服务</p>
          <p className="mt-1">积分 = XP + 答题得分 + 打卡奖励 + 成就奖励</p>
        </div>
      </PageContainer>
    </div>
  );
};

export default LeaderboardPage;
