import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button';
import React, { useState } from 'react';
import { Check, Copy, Gift, Trophy, Users, Sparkles, MessageCircle, Send, Flame, Link2 } from 'lucide-react';
import Header from '../components/Header';
import { useShare } from '../hooks/useShare';
import { useToast } from '../components/ui/useToast';

const REFERRAL_CODE = 'LZ2026ABC';
const INVITED_COUNT = 2;
const INVITE_TARGET = 5;

interface ShareOption {
  key: string;
  label: string;
  Icon: typeof MessageCircle;
  copiedLabel: string;
}

const SHARE_OPTIONS: ShareOption[] = [
  { key: 'wechat', label: '微信', Icon: MessageCircle, copiedLabel: '已分享' },
  { key: 'qq', label: 'QQ', Icon: Send, copiedLabel: '已分享' },
  { key: 'weibo', label: '微博', Icon: Flame, copiedLabel: '已分享' },
  { key: 'link', label: '复制链接', Icon: Link2, copiedLabel: '已复制' },
];

interface Milestone {
  count: number;
  reward: string;
  done: boolean;
}

const MILESTONES: Milestone[] = [
  { count: 1, reward: '500 金币', done: true },
  { count: 3, reward: '1500 金币', done: false },
  { count: 5, reward: '30天会员', done: false },
];

interface RankItem {
  rank: number;
  name: string;
  count: number;
}

const LEADERBOARD: RankItem[] = [
  { rank: 1, name: '学习达人', count: 12 },
  { rank: 2, name: '英语小王子', count: 9 },
  { rank: 3, name: '每日打卡君', count: 7 },
  { rank: 4, name: '单词猎人', count: 5 },
  { rank: 5, name: '努力的小明', count: 4 },
];

const MEDALS: Record<number, string> = {
  1: '🥇',
  2: '🥈',
  3: '🥉',
};

interface ReferralRecord {
  name: string;
  date: string;
  reward: string;
}

const RECORDS: ReferralRecord[] = [
  { name: '小明', date: '2026-09-01', reward: '+500 金币 + 7天会员' },
  { name: 'Lily', date: '2026-08-18', reward: '+500 金币 + 7天会员' },
];

const ReferralsPage: React.FC = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { share, isSupported } = useShare();
  const [copied, setCopied] = useState(false);
  const [activeShare, setActiveShare] = useState<string | null>(null);

  const progress = Math.min(100, Math.round((INVITED_COUNT / INVITE_TARGET) * 100));
  // No real invite backend is wired up: use the app's own origin so the URL is
  // at least resolvable, and label it as a demo in the UI.
  const inviteUrl = `${window.location.origin}/register?ref=${encodeURIComponent(REFERRAL_CODE)}`;

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('[Referrals] Copy failed:', error);
      toast({ description: t('referrals.copyFailed', '复制失败，请手动复制'), variant: 'error' });
      return false;
    }
  };

  const handleCopyCode = () => {
    void copyToClipboard(REFERRAL_CODE).then((ok) => {
      if (!ok) return;
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = async (option: ShareOption) => {
    const ok = isSupported
      ? await share({ title: t('referrals.shareTitle', 'Join me on LinguaRead'), text: t('referrals.shareText', 'Use my invite code to learn together!'), url: inviteUrl })
      : false;

    if (!ok) {
      if (option.key === 'qq') {
        window.open(`https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(inviteUrl)}&title=${encodeURIComponent('LinguaRead 邀请')}`, '_blank', 'noopener,noreferrer');
      } else if (option.key === 'weibo') {
        window.open(`https://service.weibo.com/share/share.php?url=${encodeURIComponent(inviteUrl)}&title=${encodeURIComponent('LinguaRead 邀请')}`, '_blank', 'noopener,noreferrer');
      } else {
        const copiedOk = await copyToClipboard(inviteUrl);
        if (!copiedOk) return;
        toast({
          description: option.key === 'wechat'
            ? t('referrals.wechatHint', '链接已复制，打开微信粘贴给好友')
            : t('referrals.linkCopied', '邀请链接已复制'),
          variant: 'success',
        });
      }
    }
    setActiveShare(option.key);
    window.setTimeout(() => setActiveShare(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title="邀请好友" />

      <PageContainer width="default">
        <div role="status" className="mb-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
          {t('referrals.demoNotice', '演示页面：邀请码、好友记录与排行榜均为示例数据；邀请链接不会跳转到真实站点。')}
        </div>
        <PageHeader title={t('referrals.title', '邀请好友')} subtitle={t('referrals.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />

        <div className="rounded-card bg-gradient-to-r from-indigo-500 to-violet-600 text-white p-5 sm:p-6 shadow-lg mb-5">
          <div className="flex items-center gap-4">
            <Gift className="w-10 h-10 sm:w-12 sm:h-12" aria-hidden="true" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold mb-1">邀请好友，一起学习</h2>
              <p className="text-sm text-white/85 leading-relaxed">
                每邀请 1 位好友获得 500 金币 + 7天会员
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-sm mb-5 transition-shadow hover:shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <Gift className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-semibold text-gray-800 dark:text-gray-100">我的邀请码</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 text-center py-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 border border-dashed border-indigo-300 dark:border-indigo-700">
              <span className="text-xl sm:text-2xl font-bold tracking-widest text-indigo-600 dark:text-indigo-400 font-mono">
                {REFERRAL_CODE}
              </span>
            </div>
            <Button variant="ghost"
              onClick={handleCopyCode}
              className={`flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                copied
                  ? 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300'
                  : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制' : '复制'}
            </Button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-sm mb-5 transition-shadow hover:shadow-md">
          <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">分享给好友</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-2">
            {SHARE_OPTIONS.map((option) => {
              const isActive = activeShare === option.key;
              return (
                <Button variant="outline"
                  key={option.key}
                  onClick={() => void handleShare(option)}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-colors ${
                    isActive
                      ? 'border-green-300 bg-green-50 dark:border-green-700 dark:bg-green-900/30'
                      : 'border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 hover:bg-indigo-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <option.Icon className="w-6 h-6" aria-hidden="true" />
                  <span
                    className={`text-xs ${
                      isActive
                        ? 'text-green-600 dark:text-green-300'
                        : 'text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {isActive ? option.copiedLabel : option.label}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-sm mb-5 transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-semibold text-gray-800 dark:text-gray-100">邀请进度</h2>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-300">
              已邀请 <span className="font-semibold text-indigo-600 dark:text-indigo-400">{INVITED_COUNT}</span> 人 / 目标 {INVITE_TARGET} 人
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden mb-5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="space-y-3">
            {MILESTONES.map((milestone) => (
              <div key={milestone.count} className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold ${
                    milestone.done
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300'
                  }`}
                >
                  {milestone.done ? <Check className="w-4 h-4" /> : milestone.count}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-gray-200">
                    邀请 {milestone.count} 人：{milestone.reward}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
                    milestone.done
                      ? 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300'
                      : 'bg-gray-100 text-gray-600 dark:text-gray-300 dark:bg-gray-700 dark:text-gray-500'
                  }`}
                >
                  {milestone.done ? '已达成' : '未达成'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-sm mb-5 transition-shadow hover:shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h2 className="font-semibold text-gray-800 dark:text-gray-100">本周邀请榜</h2>
          </div>
          <div className="space-y-3">
            {LEADERBOARD.map((item) => (
              <div key={item.rank} className="flex items-center gap-3">
                <div className="w-8 text-center">
                  {MEDALS[item.rank] ? (
                    <span className="text-xl">{MEDALS[item.rank]}</span>
                  ) : (
                    <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-xs text-gray-500 dark:text-gray-300">
                      {item.rank}
                    </span>
                  )}
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-sm flex-shrink-0">
                  {item.name.charAt(0)}
                </div>
                <p className="flex-1 text-sm text-gray-700 dark:text-gray-200 truncate">
                  {item.name}
                </p>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium whitespace-nowrap">
                  {item.count} 人
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-sm transition-shadow hover:shadow-md">
          <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">邀请记录</h2>
          <div className="space-y-3">
            {RECORDS.map((record) => (
              <div
                key={`${record.name}-${record.date}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50"
              >
                <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-semibold flex-shrink-0">
                  {record.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                    {record.name}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
                    {record.date} 加入
                  </p>
                </div>
                <span className="text-xs text-green-600 dark:text-green-400 whitespace-nowrap">
                  {record.reward}
                </span>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default ReferralsPage;
