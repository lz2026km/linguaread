import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Users,
  Flame,
  CalendarCheck,
  X,
  LogOut,
  UserPlus,
  Check,
} from 'lucide-react';
import Header from '../components/Header';
import PageHeader from '../components/ui/PageHeader';
import PageContainer from '../components/ui/PageContainer';
import EmptyState from '../components/ui/EmptyState';
import { safeGet, safeSet } from '../utils/storage';
import { useToast } from '../components/ui/useToast';

const GROUPS_KEY = 'linguaread_study_groups';
const JOINED_KEY = 'linguaread_study_groups_joined';

type GroupCategory = '每日打卡' | '考试互助' | '口语练习' | '阅读共读';

interface CheckInRecord {
  id: number;
  member: string;
  emoji: string;
  time: string;
  message: string;
}

interface StudyGroup {
  id: number;
  emoji: string;
  name: string;
  description: string;
  category: GroupCategory;
  members: number;
  todayCheckIns: number;
  weeklyCheckIns: number;
  memberEmojis: string[];
  checkIns: CheckInRecord[];
}

const CATEGORY_TABS: ('全部' | GroupCategory)[] = ['全部', '每日打卡', '考试互助', '口语练习', '阅读共读'];

const CATEGORY_STYLES: Record<GroupCategory, string> = {
  '每日打卡': 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
  '考试互助': 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  '口语练习': 'bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400',
  '阅读共读': 'bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400',
};

const SAMPLE_GROUPS: StudyGroup[] = [
  {
    id: 1,
    emoji: '🌅',
    name: '清晨朗读团',
    description: '每天早上 6:30 一起朗读英文美文，用声音唤醒耳朵和大脑。',
    category: '每日打卡',
    members: 1286,
    todayCheckIns: 342,
    weeklyCheckIns: 2158,
    memberEmojis: ['👩', '🧑', '👨', '👧'],
    checkIns: [
      { id: 1, member: '小林', emoji: '👩', time: '06:42', message: '今天朗读了《The Road Not Taken》，元音饱满多了！' },
      { id: 2, member: 'Amy', emoji: '🧑', time: '06:55', message: '连续打卡第 21 天，早起读英语真的会上瘾。' },
      { id: 3, member: '张伟', emoji: '👨', time: '07:10', message: '求推荐适合晨读的短诗，五分钟能读完的那种～' },
    ],
  },
  {
    id: 2,
    emoji: '📚',
    name: '雅思冲刺营',
    description: '备考雅思的伙伴互相监督，分享真题资源、口语题库和提分经验。',
    category: '考试互助',
    members: 1534,
    todayCheckIns: 268,
    weeklyCheckIns: 1892,
    memberEmojis: ['👩', '👨', '🧑', '👩'],
    checkIns: [
      { id: 1, member: '王芳', emoji: '👩', time: '08:05', message: '今天模考听力 7.5，终于突破瓶颈了！' },
      { id: 2, member: 'Leo', emoji: '👨', time: '09:12', message: '口语 Part 2 新题整理好了，评论区自取。' },
      { id: 3, member: '陈晨', emoji: '🧑', time: '10:30', message: '写作 Task 2 求互批，题目：远程办公的利弊。' },
    ],
  },
  {
    id: 3,
    emoji: '🎬',
    name: '美剧口语角',
    description: '用经典美剧片段练配音和连读，在追剧中说出地道口语。',
    category: '口语练习',
    members: 2145,
    todayCheckIns: 196,
    weeklyCheckIns: 1420,
    memberEmojis: ['🧑', '👧', '👨'],
    checkIns: [
      { id: 1, member: '刘洋', emoji: '🧑', time: '昨天 22:15', message: '《老友记》第一集跟读十遍，连读终于顺了！' },
      { id: 2, member: 'Sarah', emoji: '👧', time: '今天 09:30', message: '本周挑战《摩登家庭》，求小伙伴点评发音。' },
      { id: 3, member: '赵敏', emoji: '👨', time: '今天 11:02', message: '整理了美剧高频口语 50 句，欢迎收藏～' },
    ],
  },
  {
    id: 4,
    emoji: '📖',
    name: '外刊精读社',
    description: '每周精读一篇经济学人、纽约时报，积累高级表达和背景知识。',
    category: '阅读共读',
    members: 968,
    todayCheckIns: 152,
    weeklyCheckIns: 1050,
    memberEmojis: ['👩', '🧑', '👨'],
    checkIns: [
      { id: 1, member: '刘洋', emoji: '👩', time: '今天 08:20', message: '本周经济学人讲 AI 教育，长难句已拆解完毕。' },
      { id: 2, member: 'Sarah', emoji: '🧑', time: '昨天 21:40', message: '坚持精读三个月，考研阅读正确率明显提升。' },
      { id: 3, member: '赵敏', emoji: '👨', time: '今天 12:05', message: '求推荐适合入门的英文外刊，词汇量 5000 左右。' },
    ],
  },
  {
    id: 5,
    emoji: '✍️',
    name: '词组听写吧',
    description: '每天听写 20 个高频词组，晚上互相批改，专治提笔就忘。',
    category: '每日打卡',
    members: 742,
    todayCheckIns: 118,
    weeklyCheckIns: 860,
    memberEmojis: ['👨', '👩', '🧑'],
    checkIns: [
      { id: 1, member: '张伟', emoji: '👨', time: '今天 07:30', message: '今天听写全对，固定搭配终于有感觉了。' },
      { id: 2, member: 'Amy', emoji: '👩', time: '今天 08:10', message: '第 14 天打卡，把错词都整理到生词本啦。' },
      { id: 3, member: '小林', emoji: '🧑', time: '昨天 22:45', message: '今天的词组有点难，晚上再复习一遍。' },
    ],
  },
  {
    id: 6,
    emoji: '🎯',
    name: '考研英语互助组',
    description: '考研英语一、二互助答疑，长难句拆解和作文模板一起进步。',
    category: '考试互助',
    members: 1180,
    todayCheckIns: 205,
    weeklyCheckIns: 1340,
    memberEmojis: ['👩', '👨', '👧'],
    checkIns: [
      { id: 1, member: '李明', emoji: '👩', time: '今天 10:15', message: '2019 年阅读 Text 3 的第三题求解析。' },
      { id: 2, member: '周倩', emoji: '👨', time: '今天 14:20', message: '作文模板整理完了，今晚群里语音讲解。' },
      { id: 3, member: '孙浩', emoji: '👧', time: '昨天 23:05', message: '每日一句长难句 day 45，坚持就是胜利！' },
    ],
  },
  {
    id: 7,
    emoji: '🎤',
    name: '英语角自由谈',
    description: '每晚 9 点语音房自由开麦，话题从旅行聊到职场，开口就是进步。',
    category: '口语练习',
    members: 1876,
    todayCheckIns: 174,
    weeklyCheckIns: 1210,
    memberEmojis: ['🧑', '👩', '👨', '👧'],
    checkIns: [
      { id: 1, member: 'Nina', emoji: '🧑', time: '今天 21:10', message: '今晚话题：你最喜欢的旅行城市。' },
      { id: 2, member: '王磊', emoji: '👩', time: '昨天 21:30', message: '第一次开麦有点紧张，大家超友善！' },
      { id: 3, member: 'Kevin', emoji: '👨', time: '昨天 22:05', message: '聊了 40 分钟，流利度比上周好多了。' },
    ],
  },
  {
    id: 8,
    emoji: '🐻',
    name: '英文原著共读',
    description: '每月共读一本英文原著，从《小王子》读到《傲慢与偏见》。',
    category: '阅读共读',
    members: 856,
    todayCheckIns: 96,
    weeklyCheckIns: 720,
    memberEmojis: ['👩', '🐻', '🧑'],
    checkIns: [
      { id: 1, member: '小雅', emoji: '👩', time: '今天 09:45', message: '《小王子》第 5 章读完，生词量刚刚好。' },
      { id: 2, member: 'Tom', emoji: '🐻', time: '昨天 20:12', message: '买了纸质书边读边做笔记，体验拉满。' },
      { id: 3, member: '陈晨', emoji: '🧑', time: '今天 13:25', message: '下个月想读《动物农场》，有人一起吗？' },
    ],
  },
  {
    id: 9,
    emoji: '🌙',
    name: '睡前单词打卡',
    description: '睡前 15 分钟背单词，打卡后互相道晚安，仪式感拉满。',
    category: '每日打卡',
    members: 1320,
    todayCheckIns: 288,
    weeklyCheckIns: 1960,
    memberEmojis: ['🌙', '👩', '👨'],
    checkIns: [
      { id: 1, member: '小林', emoji: '🌙', time: '今天 22:40', message: '今晚背完 Unit 12，晚安各位。' },
      { id: 2, member: '王芳', emoji: '👩', time: '昨天 23:15', message: '用词根记忆法效率翻倍，强烈推荐。' },
      { id: 3, member: 'Leo', emoji: '👨', time: '今天 22:55', message: '打卡第 100 天！感谢大家的陪伴。' },
    ],
  },
  {
    id: 10,
    emoji: '🧠',
    name: '四六级刷题团',
    description: '四六级真题刷题挑战，每天一套听力或阅读，成绩晒图互相监督。',
    category: '考试互助',
    members: 1045,
    todayCheckIns: 163,
    weeklyCheckIns: 1120,
    memberEmojis: ['👨', '👩', '🧑'],
    checkIns: [
      { id: 1, member: '周倩', emoji: '👨', time: '今天 15:30', message: '听力 Section A 错了 2 个，继续加油。' },
      { id: 2, member: '孙浩', emoji: '👩', time: '今天 16:45', message: '阅读 170 分打卡，比上次进步 15 分！' },
      { id: 3, member: '张伟', emoji: '🧑', time: '昨天 19:20', message: '六级词汇书过完一遍了，开始刷真题。' },
    ],
  },
];

const StudyGroupsPage: React.FC = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<'全部' | GroupCategory>('全部');
  const [joinedIds, setJoinedIds] = useState<number[]>(() => safeGet<number[]>(JOINED_KEY, [1, 6, 9]));
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState<GroupCategory>('每日打卡');
  const [customGroups, setCustomGroups] = useState<StudyGroup[]>(() => safeGet<StudyGroup[]>(GROUPS_KEY, []));

  useEffect(() => { safeSet(GROUPS_KEY, customGroups); }, [customGroups]);
  useEffect(() => { safeSet(JOINED_KEY, joinedIds); }, [joinedIds]);

  const allGroups = useMemo(() => [...customGroups, ...SAMPLE_GROUPS], [customGroups]);

  const filteredGroups = useMemo(() => {
    if (selectedCategory === '全部') return allGroups;
    return allGroups.filter(group => group.category === selectedCategory);
  }, [allGroups, selectedCategory]);

  const joinedCount = joinedIds.length;
  const activeCount = allGroups.filter(group => group.todayCheckIns > 0).length;
  const weeklyTotal = allGroups
    .filter(group => joinedIds.includes(group.id))
    .reduce((sum, group) => sum + group.weeklyCheckIns, 0);

  const toggleJoin = (groupId: number) => {
    setJoinedIds(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    );
  };

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const created: StudyGroup = {
      id: Date.now(),
      emoji: '🌟',
      name,
      description: newDescription.trim() || '这是一个新创建的学习小组，快来一起打卡吧！',
      category: newCategory,
      members: 1,
      todayCheckIns: 0,
      weeklyCheckIns: 0,
      memberEmojis: ['🧑', '👩', '🐣'],
      checkIns: [],
    };
    setCustomGroups(prev => [created, ...prev]);
    setJoinedIds(prev => [...prev, created.id]);
    setNewName('');
    setNewDescription('');
    setNewCategory('每日打卡');
    setShowCreateModal(false);
    toast({ description: t('studyGroups.created', '小组已创建并加入'), variant: 'success' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title={t('studyGroups.title', '学习小组')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('studyGroups.title', '学习小组')}
          subtitle={t('studyGroups.subtitle', '找到同伴，一起坚持下去')}
          icon={<Users className="w-5 h-5" />}
          actions={
            <Button variant="ghost" onClick={() => setShowCreateModal(true)} size="sm" icon={<Plus className="w-4 h-4" />}>
              {t('studyGroups.create', '创建小组')}
            </Button>
          }
        />

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-500/10 rounded-lg flex items-center justify-center mb-2">
              <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <p className="text-xl font-bold text-gray-800 dark:text-gray-100">{joinedCount}</p>
            <p className="text-xs text-gray-500 dark:text-gray-300">我加入的小组</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-500/10 rounded-lg flex items-center justify-center mb-2">
              <Flame className="w-4 h-4 text-orange-500" />
            </div>
            <p className="text-xl font-bold text-gray-800 dark:text-gray-100">{activeCount}</p>
            <p className="text-xs text-gray-500 dark:text-gray-300">活跃小组</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="w-8 h-8 bg-green-100 dark:bg-green-500/10 rounded-lg flex items-center justify-center mb-2">
              <CalendarCheck className="w-4 h-4 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-xl font-bold text-gray-800 dark:text-gray-100">{weeklyTotal.toLocaleString()}</p>
            <p className="text-xs text-gray-500 dark:text-gray-300">本周打卡</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {CATEGORY_TABS.map(category => (
            <Button variant="soft"
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredGroups.map(group => {
            const joined = joinedIds.includes(group.id);
            return (
              <div
                key={group.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedGroup(group)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedGroup(group);
                  }
                }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-500/40 transition"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-2xl flex-shrink-0">
                    {group.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{group.name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] flex-shrink-0 ${CATEGORY_STYLES[group.category]}`}>
                        {group.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 line-clamp-2 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center mt-3">
                  {group.memberEmojis.slice(0, 4).map((emoji, index) => (
                    <span
                      key={`${emoji}-${index}`}
                      className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm border-2 border-white dark:border-gray-800 -ml-2 first:ml-0"
                    >
                      {emoji}
                    </span>
                  ))}
                  <span className="text-[10px] text-gray-500 dark:text-gray-300 ml-2">
                    等 {group.members.toLocaleString()} 人
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 dark:text-gray-300">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      人数 {group.members.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarCheck className="w-3.5 h-3.5 text-green-500" />
                      今日打卡 {group.todayCheckIns}
                    </span>
                  </div>
                  <Button variant="outline"
                    onClick={event => {
                      event.stopPropagation();
                      toggleJoin(group.id);
                    }}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      joined
                        ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-500/30'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white dark:text-white'
                    }`}
                  >
                    {joined ? <Check className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                    {joined ? '已加入' : '加入'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredGroups.length === 0 && (
          <EmptyState
            icon={<Users className="w-12 h-12" />}
            title={t('studyGroups.emptyTitle', '该分类下还没有小组')}
            description={t('studyGroups.emptyDesc', '快来创建第一个小组吧')}
            action={{ label: t('studyGroups.create', '创建小组'), onClick: () => setShowCreateModal(true) }}
          />
        )}
      </PageContainer>

      {selectedGroup && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedGroup(null)}
          />
          <div className="relative w-full sm:max-w-lg max-h-[88vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-3xl shadow-2xl">
            <div className="relative p-5 bg-gradient-to-br from-indigo-500 to-violet-600 sm:rounded-t-3xl">
              <Button variant="ghost"
                onClick={() => setSelectedGroup(null)}
                aria-label="关闭"
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/30 text-white"
              >
                <X className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl flex-shrink-0">
                  {selectedGroup.emoji}
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-white truncate">{selectedGroup.name}</h2>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px]">
                    {selectedGroup.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl py-3">
                  <p className="text-base font-bold text-gray-800 dark:text-gray-100">
                    {selectedGroup.members.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-300 mt-0.5">成员人数</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl py-3">
                  <p className="text-base font-bold text-green-600 dark:text-green-400">
                    {selectedGroup.todayCheckIns}
                  </p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-300 mt-0.5">今日打卡</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl py-3">
                  <p className="text-base font-bold text-orange-500">{selectedGroup.weeklyCheckIns}</p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-300 mt-0.5">本周打卡</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {selectedGroup.description}
              </p>

              <div>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-2">最近打卡</h4>
                {selectedGroup.checkIns.length > 0 ? (
                  <div className="space-y-3">
                    {selectedGroup.checkIns.map(record => (
                      <div key={record.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-gray-700 dark:text-gray-200">
                            {record.emoji} {record.member}
                          </span>
                          <span className="text-[10px] text-gray-500 dark:text-gray-300">{record.time}</span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{record.message}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 text-center">
                    暂无打卡记录，快来成为第一个打卡的人吧
                  </p>
                )}
              </div>

              {joinedIds.includes(selectedGroup.id) ? (
                <Button variant="outline"
                  onClick={() => {
                    toggleJoin(selectedGroup.id);
                    setSelectedGroup(null);
                  }}
                  className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-500/30 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  退出小组
                </Button>
              ) : (
                <Button variant="ghost"
                  onClick={() => toggleJoin(selectedGroup.id)}
                  className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white dark:text-white transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  加入小组
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCreateModal(false)}
          />
          <form
            onSubmit={handleCreate}
            className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-gray-800 dark:text-gray-100">创建学习小组</h2>
              <Button variant="ghost"
                type="button"
                onClick={() => setShowCreateModal(false)}
                aria-label="关闭"
                className="p-1.5 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                  小组名称
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={event => setNewName(event.target.value)}
                  placeholder="例如：晨读打卡小分队"
                  maxLength={20}
                  required
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                  小组简介
                </label>
                <textarea
                  value={newDescription}
                  onChange={event => setNewDescription(event.target.value)}
                  placeholder="介绍一下小组的学习目标和打卡规则..."
                  rows={3}
                  maxLength={100}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                  小组分类
                </label>
                <select
                  value={newCategory}
                  onChange={event => setNewCategory(event.target.value as GroupCategory)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {(['每日打卡', '考试互助', '口语练习', '阅读共读'] as GroupCategory[]).map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <Button variant="ghost"
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                取消
              </Button>
              <Button variant="ghost"
                type="submit"
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
              >
                创建小组
              </Button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

export default StudyGroupsPage;
