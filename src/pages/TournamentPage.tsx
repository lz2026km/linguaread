import React, { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import { Clock, Coins, Flame, Gift, Medal, Shield, Trophy, Users } from 'lucide-react';
import {

  getTotalXp,
  getXpHistoryByDateRange,
} from '../services/gamification/xp';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';

type Tab = 'leaderboard' | 'rules' | 'prizes';

interface Player {
  rank: number;
  avatar: string;
  name: string;
  score: number;
  xp: number;
}

const PLAYERS: Player[] = [
  { rank: 1, avatar: '🦊', name: 'Lily英语达人', score: 9850, xp: 12800 },
  { rank: 2, avatar: '🐼', name: 'WordMaster', score: 9420, xp: 11500 },
  { rank: 3, avatar: '🦁', name: '语法小王子', score: 9180, xp: 10900 },
  { rank: 4, avatar: '🐧', name: 'Emily_2026', score: 8760, xp: 9800 },
  { rank: 5, avatar: '🐨', name: '听力王者', score: 8540, xp: 9400 },
  { rank: 6, avatar: '🦉', name: 'NightOwl', score: 8210, xp: 8900 },
  { rank: 7, avatar: '🐯', name: '口语小超人', score: 7980, xp: 8500 },
  { rank: 8, avatar: '🐰', name: 'Cathy学英语', score: 7720, xp: 8100 },
  { rank: 9, avatar: '🐻', name: '阅读狂人', score: 7450, xp: 7700 },
  { rank: 10, avatar: '🐸', name: 'Frankie', score: 7180, xp: 7300 },
];

const RULES: string[] = [
  '锦标赛每周一 00:00 重置，所有参赛者从零开始。',
  '每日前 3 场比赛计分，之后的比赛只计入练习记录。',
  '答题得分由正确率与答题速度共同决定。',
  '严禁使用任何作弊工具，一经发现立即取消资格。',
  '连续 3 天未参赛将自动退出本周锦标赛。',
  '每周日 23:59 结算排名，奖励将于次日发放。',
  '分数相同时，较早达到该分数的玩家排名更高。',
];

interface Prize {
  title: string;
  emoji: string;
  xp: number;
  badge: string;
  wrapperClass: string;
  xpClass: string;
  badgeClass: string;
}

const PRIZES: Prize[] = [
  {
    title: '第 1 名',
    emoji: '🏆',
    xp: 2000,
    badge: '冠军徽章',
    wrapperClass: 'from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-amber-200 dark:border-amber-800/50',
    xpClass: 'text-amber-600 dark:text-amber-400',
    badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
  },
  {
    title: '第 2-3 名',
    emoji: '🥈',
    xp: 1000,
    badge: '亚军徽章',
    wrapperClass: 'from-gray-50 to-slate-50 dark:from-gray-800 dark:to-slate-800 border-gray-200 dark:border-gray-700',
    xpClass: 'text-indigo-600 dark:text-indigo-400',
    badgeClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  {
    title: '第 4-10 名',
    emoji: '🎖️',
    xp: 500,
    badge: '优胜者徽章',
    wrapperClass: 'from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-200 dark:border-orange-800/50',
    xpClass: 'text-orange-600 dark:text-orange-400',
    badgeClass: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
  },
];

const MEDALS = ['🥇', '🥈', '🥉'];

const getTargetTime = (): number => {
  const now = new Date();
  const target = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(23, 59, 59, 999);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 7);
  }
  return target.getTime();
};

const pad = (n: number): string => String(Math.max(0, n)).padStart(2, '0');

const PlayerRow: React.FC<{ player: Player; isMe?: boolean }> = ({ player, isMe = false }) => (
  <div
    className={`flex items-center gap-3 px-3 sm:px-4 xl:px-8 py-3 rounded-control ${
      isMe
        ? 'bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700'
        : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700'
    }`}
  >
    <span className="w-8 text-center text-sm font-semibold text-text-muted">
      {player.rank <= 3 ? MEDALS[player.rank - 1] : player.rank}
    </span>
    <span className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-lg flex-shrink-0">
      {player.avatar}
    </span>
    <div className="flex-1 min-w-0">
      <p className="flex items-center gap-2 text-sm font-medium text-gray-800 dark:text-gray-100 truncate">
        {player.name}
        {isMe && (
          <span className="px-1.5 py-0.5 rounded-full text-2xs font-semibold bg-indigo-600 text-white flex-shrink-0">
            我
          </span>
        )}
      </p>
      <p className="text-xs text-text-muted">{player.xp.toLocaleString()} XP</p>
    </div>
    <div className="text-right">
      <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
        {player.score.toLocaleString()}
      </p>
      <p className="text-xs text-text-muted">得分</p>
    </div>
  </div>
);

const TournamentPage: React.FC = () => {
  const [tab, setTab] = useState<Tab>('leaderboard');
  const [joined, setJoined] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getTargetTime() - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTargetTime() - Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 本周 XP / 累计 XP 驱动的真实排名
  const { standings, me } = useMemo(() => {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    weekStart.setHours(0, 0, 0, 0);
    const weeklyXp = getXpHistoryByDateRange(weekStart.toISOString(), now.toISOString())
      .reduce((sum, entry) => sum + entry.amount, 0);
    const totalXp = getTotalXp();
    const myScore = weeklyXp + Math.round(totalXp / 10);
    const myEntry: Player = {
      rank: 1,
      avatar: '🐶',
      name: '我',
      score: myScore,
      xp: totalXp,
    };
    const rows = [...PLAYERS, myEntry].sort((a, b) => b.score - a.score);
    rows.forEach((row, i) => { row.rank = i + 1; });
    return {
      standings: rows.slice(0, 10),
      me: rows.find(row => row.name === '我') ?? myEntry,
    };
  }, []);

  const days = Math.floor(timeLeft / 86400000);
  const hours = Math.floor((timeLeft % 86400000) / 3600000);
  const minutes = Math.floor((timeLeft % 3600000) / 60000);
  const seconds = Math.floor((timeLeft % 60000) / 1000);
  const participants = 12847 + (joined ? 1 : 0);

  const tabs: { key: Tab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { key: 'leaderboard', label: '排行榜', icon: Medal },
    { key: 'rules', label: '规则', icon: Shield },
    { key: 'prizes', label: '奖励', icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="锦标赛" />
      <PageContainer width="default">

      <div className="pt-20 pb-24 px-3 sm:px-4 xl:px-8 max-w-3xl mx-auto">
        {/* 锦标赛横幅 */}
        <div className="rounded-card bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-4 sm:p-5 text-white shadow-md mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-6 h-6 text-yellow-300" />
            <h1 className="text-lg font-bold">本周锦标赛</h1>
          </div>

          <div className="flex items-center gap-2 text-sm text-white mb-2">
            <Clock className="w-4 h-4" />
            <span>距离本周结算还有</span>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { value: days, label: '天' },
              { value: hours, label: '时' },
              { value: minutes, label: '分' },
              { value: seconds, label: '秒' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-control bg-white/15 backdrop-blur-sm py-2 text-center"
              >
                <p className="text-xl sm:text-2xl font-bold xl:text-3xl tabular-nums">{pad(item.value)}</p>
                <p className="text-xs text-white">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            <div className="flex items-center gap-2 rounded-control bg-white/15 px-3 py-2">
              <Coins className="w-4 h-4 text-yellow-300 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold">奖池 5000 XP</p>
                <p className="text-xs text-white">前 10 名瓜分</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-control bg-white/15 px-3 py-2">
              <Users className="w-4 h-4 text-yellow-300 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold">{participants.toLocaleString()} 人</p>
                <p className="text-xs text-white">参赛人数</p>
              </div>
            </div>
          </div>

          <Button variant="ghost"
            type="button"
            onClick={() => setJoined(true)}
            disabled={joined}
            className={`mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-control font-semibold transition-all active:scale-[0.99] ${
              joined
                ? 'bg-white/20 text-white cursor-default'
                : 'bg-white text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            <Flame className={`w-4 h-4 ${joined ? '' : 'text-orange-500'}`} />
            {joined ? '已参加' : '参加锦标赛'}
          </Button>
        </div>

        {/* 标签页 */}
        <div className="flex gap-2 mb-4">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <Button variant="ghost"
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-control text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white dark:text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-text-muted border border-gray-100 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Button>
            );
          })}
        </div>

        {/* 排行榜 */}
        {tab === 'leaderboard' && (
          <div className="space-y-2">
            {standings.map((player) => (
              <PlayerRow key={player.rank} player={player} isMe={player.name === '我'} />
            ))}

            <div className="flex items-center gap-3 py-2">
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
              <span className="text-xs text-text-muted">···</span>
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            </div>

            <PlayerRow player={me} isMe />
          </div>
        )}

        {/* 规则 */}
        {tab === 'rules' && (
          <div className="bg-white dark:bg-gray-800 rounded-control p-4 sm:p-5 shadow-e1 border border-gray-100 dark:border-gray-700">
            <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-gray-100 mb-4">
              <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              锦标赛规则
            </h2>
            <ul className="space-y-3">
              {RULES.map((rule, index) => (
                <li key={rule} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-text-muted leading-relaxed">
                    {rule}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 奖励 */}
        {tab === 'prizes' && (
          <div className="space-y-3">
            {PRIZES.map((prize) => (
              <div
                key={prize.title}
                className={`rounded-control p-4 sm:p-5 bg-gradient-to-r border shadow-e1 ${prize.wrapperClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl leading-none">{prize.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 dark:text-gray-100">{prize.title}</h3>
                    <p className={`text-sm font-semibold ${prize.xpClass}`}>
                      +{prize.xp} XP
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${prize.badgeClass}`}>
                    {prize.badge}
                  </span>
                </div>
              </div>
            ))}

            <p className="text-xs text-text-muted text-center pt-1">
              奖励将在每周一 00:00 后自动发放到你的账户
            </p>
          </div>
        )}
      </div>

    
      </PageContainer>
    </div>
  );
};

export default TournamentPage;
