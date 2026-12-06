import EmptyState from '../components/ui/EmptyState';
import React, { useState, useMemo, useEffect } from 'react';
import Header from '../components/Header';
import {
  Search,
  Users,
  Flame,
  CheckCircle,
  BookOpen,
  GraduationCap,
  Trophy,
  Star,
  Target,
  Zap,
  Play, Inbox} from 'lucide-react';
import { getClubs as getServiceClubs } from '../services/social/clubService';
import type { Club as ServiceClub } from '../services/social/clubService';
import ClubCard from '../components/clubs/ClubCard';
import ClubDetail from '../components/clubs/ClubDetail';
import ClubLeaderboard from '../components/clubs/ClubLeaderboard';
import { addComment, getCommentsByArticle } from '../services/social/comments';
import { addReaction, getParagraphReactions } from '../services/social/reactions';
import { getTotalXp } from '../services/gamification/xp';
import { getLeagueTier } from '../components/leagues/leagueUtils';
import { sanitizeText } from '../services/security/sanitize';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import SocialWidgets from '../components/social/SocialWidgets';
import PromotionModal from '../components/leagues/PromotionModal';
import FeedbackModal from '../components/feedback/FeedbackModal';


type ClubCategory = '英语角' | '阅读分享' | '考试备考' | '口语练习' | '写作交流';

interface ClubPost {
  id: number;
  author: string;
  content: string;
  time: string;
  likes: number;
}

interface Club {
  id: number;
  name: string;
  description: string;
  category: ClubCategory;
  members: number;
  maxMembers?: number;
  activity: number;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  rules: string[];
  posts: ClubPost[];
  levelZh?: string;
}

const CATEGORIES = ['全部', '英语角', '阅读分享', '考试备考', '口语练习', '写作交流'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const MEMBER_POOL = ['小林', 'Amy', '张伟', '王芳', 'Leo', '陈晨', '刘洋', 'Sarah', '赵敏'];

const CLUBS: Club[] = [
  {
    id: 1,
    name: '晨读英语角',
    description: '每天清晨一起朗读英文美文，用声音开启元气满满的英语学习日。',
    category: '英语角',
    members: 1286,
    activity: 92,
    icon: BookOpen,
    gradient: 'from-sky-500 to-indigo-600',
    rules: [
      '每天早晨 7:00-7:30 群内语音打卡',
      '打卡内容为当日朗读音频，时长不少于 1 分钟',
      '互相点评时保持友善，禁止广告与灌水',
    ],
    posts: [
      { id: 1, author: '小林', content: '今天朗读了《The Road Not Taken》，感觉元音饱满多了！', time: '10 分钟前', likes: 24 },
      { id: 2, author: 'Amy', content: '连续打卡第 21 天，早起读英语真的会上瘾。', time: '1 小时前', likes: 18 },
      { id: 3, author: '张伟', content: '求推荐适合晨读的英文诗歌，越短越好～', time: '3 小时前', likes: 9 },
    ],
  },
  {
    id: 2,
    name: '美剧口语社',
    description: '通过经典美剧片段模仿地道发音，在轻松追剧中练出流利口语。',
    category: '口语练习',
    members: 2145,
    activity: 88,
    icon: Play,
    gradient: 'from-pink-500 to-rose-500',
    rules: [
      '每周完成 2 个片段配音并提交',
      '发帖请附上原片段与自己的版本',
      '禁止剧透正在更新的剧集',
    ],
    posts: [
      { id: 1, author: '王芳', content: '《老友记》第一季第一集的连读太经典了，跟读十遍终于顺了！', time: '30 分钟前', likes: 31 },
      { id: 2, author: 'Leo', content: '本周挑战《摩登家庭》片段，求小伙伴点评发音。', time: '2 小时前', likes: 12 },
      { id: 3, author: '陈晨', content: '整理了美剧高频口语 50 句，评论区自取～', time: '5 小时前', likes: 47 },
    ],
  },
  {
    id: 3,
    name: '外刊精读营',
    description: '每周精读一篇经济学人、纽约时报等外刊，积累高级表达与背景知识。',
    category: '阅读分享',
    members: 968,
    activity: 76,
    icon: GraduationCap,
    gradient: 'from-emerald-500 to-teal-600',
    rules: [
      '每周精读一篇外刊文章并提交笔记',
      '笔记需包含生词、长难句分析与个人思考',
      '鼓励用英文写摘要，中文写心得',
    ],
    posts: [
      { id: 1, author: '刘洋', content: '本周《经济学人》讲 AI 教育，长难句已拆解，欢迎讨论。', time: '1 小时前', likes: 26 },
      { id: 2, author: 'Sarah', content: '坚持精读三个月，考研阅读正确率肉眼可见地提升了。', time: '4 小时前', likes: 35 },
      { id: 3, author: '赵敏', content: '求推荐适合入门的英文外刊，词汇量 5000 左右。', time: '昨天 20:30', likes: 8 },
    ],
  },
  {
    id: 4,
    name: '雅思冲刺团',
    description: '备考雅思的伙伴互相监督打卡，分享真题资源与提分经验。',
    category: '考试备考',
    members: 1534,
    activity: 95,
    icon: Trophy,
    gradient: 'from-amber-500 to-orange-600',
    rules: [
      '每周至少完成一套真题并上传成绩',
      '口语与写作作业需互评',
      '凌晨 12 点后请勿在群内发消息',
    ],
    posts: [
      { id: 1, author: 'Leo', content: '剑 18 Test 2 阅读 7.5，终于稳定住了！', time: '45 分钟前', likes: 21 },
      { id: 2, author: '小林', content: '写作小作文图表题模板分享，评论区见。', time: '3 小时前', likes: 16 },
      { id: 3, author: '王芳', content: '还有 30 天考试，求口语互练搭子。', time: '6 小时前', likes: 11 },
    ],
  },
  {
    id: 5,
    name: '四级必胜军',
    description: '大学英语四级备考互助小组，每日单词打卡与周末模拟考试。',
    category: '考试备考',
    members: 3120,
    activity: 90,
    icon: Target,
    gradient: 'from-red-500 to-rose-600',
    rules: [
      '每日打卡 20 个四级核心词汇',
      '周末进行一次模拟考试',
      '欢迎分享错题与解题技巧',
    ],
    posts: [
      { id: 1, author: '张伟', content: '第三次模考 480 分了，从 380 一路爬上来的！', time: '2 小时前', likes: 42 },
      { id: 2, author: '陈晨', content: '听力短对话总走神怎么办？求前辈经验。', time: '5 小时前', likes: 13 },
      { id: 3, author: '赵敏', content: '整理的四级高频词组 100 个，需要的留言～', time: '昨天 22:10', likes: 29 },
    ],
  },
  {
    id: 6,
    name: '英语写作工坊',
    description: '每周一个写作主题，互评互改，从句子到篇章稳步提升写作水平。',
    category: '写作交流',
    members: 742,
    activity: 68,
    icon: Star,
    gradient: 'from-violet-500 to-violet-600',
    rules: [
      '每周完成一个主题写作任务',
      '提交后至少点评两位同伴的文章',
      '点评请具体到句子，拒绝只发“写得好”',
    ],
    posts: [
      { id: 1, author: 'Sarah', content: '本周主题：My Favorite Season，已交稿求狠批。', time: '1 小时前', likes: 15 },
      { id: 2, author: '刘洋', content: '分享一个让作文更地道的小技巧：多用具体动词。', time: '4 小时前', likes: 33 },
      { id: 3, author: 'Amy', content: '被老师夸句式多样，感谢工坊三个月的互相点评！', time: '昨天 19:45', likes: 27 },
    ],
  },
  {
    id: 7,
    name: '原版小说共读',
    description: '从《夏洛的网》到《哈利波特》，每月共读一本英文原版小说。',
    category: '阅读分享',
    members: 1108,
    activity: 73,
    icon: Users,
    gradient: 'from-cyan-500 to-teal-500',
    rules: [
      '每月共读一本英文原版小说',
      '每周日晚上进行线上读书分享',
      '鼓励摘抄喜欢的句子并说明理由',
    ],
    posts: [
      { id: 1, author: '赵敏', content: '《夏洛的网》第三章读完，夏洛真的太温柔了。', time: '2 小时前', likes: 19 },
      { id: 2, author: 'Leo', content: '《小王子》金句摘抄，附生词注释。', time: '6 小时前', likes: 38 },
      { id: 3, author: '王芳', content: '下个月想读《哈利波特》，有一起的吗？', time: '昨天 21:00', likes: 22 },
    ],
  },
  {
    id: 8,
    name: '配音打卡社',
    description: '每天一段英文配音打卡，用模仿纠正语音语调，练出漂亮发音。',
    category: '口语练习',
    members: 1893,
    activity: 97,
    icon: Flame,
    gradient: 'from-fuchsia-500 to-pink-600',
    rules: [
      '每天完成一段 30 秒以上英文配音',
      '提交作品时附上原文与难点标注',
      '每周评选一次最佳配音之星',
    ],
    posts: [
      { id: 1, author: '陈晨', content: '给《疯狂动物城》树懒配音，语速放慢真的好难！', time: '25 分钟前', likes: 36 },
      { id: 2, author: 'Sarah', content: '本周最佳配音诞生，恭喜小林同学！', time: '3 小时前', likes: 24 },
      { id: 3, author: '小林', content: '配音一个月，连读和弱读进步肉眼可见。', time: '昨天 18:20', likes: 17 },
    ],
  },
  {
    id: 9,
    name: '托福 110 挑战',
    description: '目标托福 110+ 的高分冲刺社群，TPO 精练与口语模考不停歇。',
    category: '考试备考',
    members: 856,
    activity: 81,
    icon: Zap,
    gradient: 'from-indigo-500 to-indigo-700',
    rules: [
      '每周至少完成 2 篇 TPO 阅读与听力',
      '独立写作需在 30 分钟内完成并互评',
      '定期组织线上口语模考',
    ],
    posts: [
      { id: 1, author: 'Leo', content: 'TPO 74 听力 28 分，精听真的有效！', time: '1 小时前', likes: 28 },
      { id: 2, author: '刘洋', content: '口语 Task 1 万能理由整理好了，评论区自取。', time: '5 小时前', likes: 41 },
      { id: 3, author: '张伟', content: '组队报名下周六的口语模考，还差 2 人。', time: '昨天 20:00', likes: 10 },
    ],
  },
];

const SERVICE_CATEGORY_MAP: Record<string, ClubCategory> = {
  阅读: '阅读分享',
  写作: '写作交流',
  口语: '口语练习',
  考试: '考试备考',
  综合: '英语角',
};

const CATEGORY_ICONS: Record<ClubCategory, React.ComponentType<{ className?: string }>> = {
  英语角: Users,
  阅读分享: BookOpen,
  考试备考: Trophy,
  口语练习: Play,
  写作交流: Star,
};

const toLocalClub = (serviceClub: ServiceClub, index: number): Club => {
  const category = SERVICE_CATEGORY_MAP[serviceClub.categoryZh] ?? '英语角';
  const templates = CLUBS.filter((club) => club.category === category);
  const template =
    templates.length > 0
      ? templates[index % templates.length]
      : CLUBS[index % CLUBS.length];
  const activity =
    serviceClub.maxMembers > 0
      ? Math.min(100, Math.round((serviceClub.memberCount / serviceClub.maxMembers) * 100))
      : template.activity;

  return {
    id: index + 1,
    name: serviceClub.nameZh || serviceClub.name,
    description: serviceClub.descriptionZh || serviceClub.description,
    category,
    members: serviceClub.memberCount,
    maxMembers: serviceClub.maxMembers,
    activity,
    icon: CATEGORY_ICONS[category] ?? Users,
    gradient: serviceClub.coverColor || template.gradient,
    rules: template.rules,
    posts: template.posts,
    levelZh: serviceClub.levelZh,
  };
};

/** 俱乐部动态的评论 / 点赞，复用社交服务（按帖子 id 作为文章 id 存取）。 */
const ClubPostInteractions: React.FC<{ postKey: string; baseLikes: number; clubId: number }> = ({
  postKey,
  baseLikes,
  clubId,
}) => {
  const [version, setVersion] = useState(0);
  const [draft, setDraft] = useState('');
  const comments = useMemo(
    () => { void version; return getCommentsByArticle(postKey).slice(0, 5); },
    [postKey, version]
  );
  const reactions = useMemo(
    () => { void version; return getParagraphReactions(postKey, 0); },
    [postKey, version]
  );
  const likeCount = baseLikes + (reactions.find(r => r.emoji === '👍')?.count ?? 0);

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center gap-3 text-2xs text-text-muted">
        <Button variant="ghost"
          onClick={() => { addReaction(postKey, 0, '👍'); setVersion(v => v + 1); }}
          className="flex items-center gap-1 hover:text-indigo-600"
        >
          👍 {likeCount} 人点赞
        </Button>
        <span>💬 {comments.length} 条评论</span>
      </div>
      {comments.length > 0 && (
        <div className="space-y-1">
          {comments.map(c => (
            <p key={c.id} className="text-2xs text-gray-600 dark:text-text-muted">
              <span className="font-medium">{c.author}：</span>{c.content}
            </p>
          ))}
        </div>
      )}
      <div className="flex gap-1">
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => {
            if (e.key !== 'Enter' || !draft.trim()) return;
            addComment(postKey, sanitizeText(draft.trim()));
            setDraft('');
            setVersion(v => v + 1);
          }}
          placeholder={`在「${clubId} 号俱乐部」互动…`}
          className="flex-1 min-w-0 px-2 py-1 rounded text-2xs border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700"
        />
        <Button variant="primary"
          onClick={() => {
            if (!draft.trim()) return;
            addComment(postKey, sanitizeText(draft.trim()));
            setDraft('');
            setVersion(v => v + 1);
          }}
          className="px-2 py-1 rounded text-2xs bg-indigo-600 text-white"
        >
          发送
        </Button>
      </div>
    </div>
  );
};

const coverFor = (name: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="112"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--chart-indigo)"/><stop offset="1" stop-color="var(--brand-accent)"/></linearGradient></defs><rect width="400" height="112" fill="url(#g)"/><text x="200" y="64" text-anchor="middle" fill="white" font-size="22">${name.slice(0, 12)}</text></svg>`
  )}`;

const ClubsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('全部');
  const [joinedIds, setJoinedIds] = useState<number[]>([2, 5]);
  const [clubs, setClubs] = useState<Club[]>(CLUBS);
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [useComponentDetail, setUseComponentDetail] = useState(false);

  useEffect(() => {
    try {
      const serviceClubs = getServiceClubs();
      if (serviceClubs.length > 0) {
        setClubs(serviceClubs.map(toLocalClub));
      }
    } catch {
      setClubs(CLUBS);
    }
  }, []);

  const memberTotal = (club: Club) => club.members + (joinedIds.includes(club.id) ? 1 : 0);

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return clubs.filter(club => {
      const matchSearch =
        keyword === '' ||
        club.name.toLowerCase().includes(keyword) ||
        club.description.toLowerCase().includes(keyword);
      const matchCategory = category === '全部' || club.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category, clubs]);

  const toggleJoin = (id: number) => {
    setJoinedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const previewMembers = (id: number) => MEMBER_POOL.slice(id % 3, (id % 3) + 5);

  const SelectedIcon = selectedClub?.icon;
  const [showPromotion, setShowPromotion] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="学习俱乐部" />
      <PageContainer width="wide">
      <div className="pt-20 pb-4 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-5xl 2xl:max-w-[1600px] mx-auto">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setShowPromotion(true)} className="px-3 py-1.5 text-sm rounded-control border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800">
            League status
          </button>
          <button type="button" onClick={() => setShowFeedback(true)} className="px-3 py-1.5 text-sm rounded-control border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800">
            Feedback
          </button>
        </div>
        <PromotionModal
          isOpen={showPromotion}
          onClose={() => setShowPromotion(false)}
          type="promotion"
          fromTier="gold"
          toTier="diamond"
          rank={3}
        />
        <FeedbackModal isOpen={showFeedback} onClose={() => setShowFeedback(false)} />
        <SocialWidgets articleId="clubs" mode="clubs" />
      </div>

      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-5xl 2xl:max-w-[1600px] mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">学习俱乐部</h1>
          <span className="ml-auto text-sm text-text-muted">{clubs.length} 个俱乐部</span>
        </div>
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          演示数据：俱乐部、成员与活动均为本地示例内容
        </p>

        {/* 搜索框 */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="搜索俱乐部名称或简介..."
            aria-label="搜索俱乐部"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <Button variant="ghost"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        <p className="text-sm text-text-muted mb-4">
          {filtered.length === clubs.length ? '全部俱乐部' : `找到 ${filtered.length} 个俱乐部`}
        </p>

        {/* 俱乐部卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {filtered.map(club => {
            const joined = joinedIds.includes(club.id);
            return (
              <div key={club.id} className="space-y-2">
                <ClubCard
                  id={String(club.id)}
                  name={club.name}
                  description={club.description}
                  coverImage={coverFor(club.name)}
                  memberCount={memberTotal(club)}
                  postCount={club.posts.length}
                  category={club.category}
                  isJoined={joined}
                  onClick={() => setSelectedClub(club)}
                />
                <div className="flex items-center justify-between px-1 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-orange-500" />活跃度 {club.activity}%
                    {club.maxMembers ? ` · 上限 ${club.maxMembers}` : ''}
                  </span>
                  <Button variant="ghost"
                    onClick={() => toggleJoin(club.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 transition-colors ${
                      joined
                        ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-500/30'
                        : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
                    }`}
                  >
                    {joined && <CheckCircle className="w-3.5 h-3.5" />}
                    {joined ? '已加入' : '加入'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <EmptyState icon={<Inbox />} title="没有找到匹配的俱乐部" size="sm" />

        {/* 俱乐部排行榜（由成员学习积分生成） */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-card p-5 shadow-e1 border border-gray-100 dark:border-gray-700">
          <ClubLeaderboard
            entries={MEMBER_POOL.map((name, index) => {
              const xp = getTotalXp() > 0
                ? Math.max(0, getTotalXp() - index * 120)
                : 3200 - index * 240;
              return {
                id: `member-${index}`,
                name: index === 0 ? `${name}（我）` : name,
                avatar: name.charAt(0),
                xp: Math.max(100, xp),
                tier: getLeagueTier(xp),
                articlesRead: 120 - index * 9,
                rank: index + 1,
              };
            })}
          />
        </div>
      </div>

      {/* 俱乐部详情弹窗 */}
      {selectedClub && SelectedIcon && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedClub(null)}
            aria-hidden="true"
          />
          <div className="relative w-full sm:max-w-lg max-h-[88vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-3xl shadow-2xl">
            <div className={`relative p-5 bg-gradient-to-br ${selectedClub.gradient} sm:rounded-t-3xl`}>
              <Button variant="ghost"
                onClick={() => setSelectedClub(null)}
                className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/20 hover:bg-black/30 text-white text-xs"
              >
                关闭
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-card bg-white/20 flex items-center justify-center flex-shrink-0">
                  <SelectedIcon className="w-7 h-7 text-white" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-white truncate">{selectedClub.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-2xs">
                      {selectedClub.category}
                    </span>
                    {selectedClub.levelZh && (
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-2xs">
                        {selectedClub.levelZh}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-5">
              <Button variant="ghost"
                onClick={() => setUseComponentDetail(v => !v)}
                className="w-full px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs"
              >
                {useComponentDetail ? '返回简版详情' : '使用完整组件详情（成员 / 动态 / 规则）'}
              </Button>

              {useComponentDetail ? (
                <ClubDetail
                  club={{
                    id: String(selectedClub.id),
                    name: selectedClub.name,
                    description: selectedClub.description,
                    coverImage: coverFor(selectedClub.name),
                    memberCount: memberTotal(selectedClub),
                    postCount: selectedClub.posts.length,
                    category: selectedClub.category,
                    rules: selectedClub.rules,
                    isJoined: joinedIds.includes(selectedClub.id),
                    members: MEMBER_POOL.map((name, index) => ({
                      id: `member-${index}`,
                      name,
                      avatar: name.charAt(0),
                      role: (index === 0 ? 'owner' : index === 1 ? 'admin' : 'member') as 'owner' | 'admin' | 'member',
                      xp: 1200 - index * 90,
                      tier: getLeagueTier(1200 - index * 90),
                      joinedAt: new Date(Date.now() - index * 86400000).toISOString(),
                    })),
                  }}
                  onJoin={() => toggleJoin(selectedClub.id)}
                  onLeave={() => toggleJoin(selectedClub.id)}
                />
              ) : (
              <>
              {/* 数据概览 */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-control py-3">
                  <p className="text-base font-bold text-gray-800 dark:text-gray-100">{memberTotal(selectedClub)}</p>
                  <p className="text-2xs text-text-muted mt-0.5">成员</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-control py-3">
                  <p className="text-base font-bold text-orange-500">{selectedClub.activity}%</p>
                  <p className="text-2xs text-text-muted mt-0.5">活跃度</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-control py-3">
                  <p className="text-base font-bold text-gray-800 dark:text-gray-100">{selectedClub.posts.length}</p>
                  <p className="text-2xs text-text-muted mt-0.5">今日动态</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-text-muted leading-relaxed">
                {selectedClub.description}
              </p>

              {/* 成员预览 */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">成员预览</h4>
                <div className="flex items-center">
                  {previewMembers(selectedClub.id).map((name) => (
                    <div
                      key={name}
                      title={name}
                      className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-medium border-2 border-white dark:border-gray-800 -ml-2 first:ml-0"
                    >
                      {name.charAt(0)}
                    </div>
                  ))}
                  <span className="text-xs text-text-muted ml-2">
                    等 {memberTotal(selectedClub)} 位成员
                  </span>
                </div>
              </div>

              {/* 俱乐部规则 */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">俱乐部规则</h4>
                <ul className="space-y-2">
                  {selectedClub.rules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2 text-xs text-gray-600 dark:text-text-muted leading-relaxed">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 动态 */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">最新动态</h4>
                <div className="space-y-3">
                  {selectedClub.posts.map(post => (
                    <div key={post.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-control p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-200">{post.author}</span>
                        <span className="text-2xs text-text-muted">{post.time}</span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-text-muted leading-relaxed">{post.content}</p>
                      <ClubPostInteractions
                        postKey={`club-${selectedClub.id}-post-${post.id}`}
                        baseLikes={post.likes}
                        clubId={selectedClub.id}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 加入按钮 */}
              <Button variant="ghost"
                onClick={() => toggleJoin(selectedClub.id)}
                className={`w-full py-3 rounded-control text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                  joinedIds.includes(selectedClub.id)
                    ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-500/30'
                    : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
                }`}
              >
                {joinedIds.includes(selectedClub.id) && <CheckCircle className="w-4 h-4" />}
                {joinedIds.includes(selectedClub.id) ? '已加入，去打卡' : '加入俱乐部'}
              </Button>
              </>
              )}
            </div>
          </div>
        </div>
      )}

    
      </PageContainer>
    </div>
  );
};

export default ClubsPage;
