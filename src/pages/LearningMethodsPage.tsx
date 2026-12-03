import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button';
import React, { useState } from 'react';
import { BookOpen, Headphones, PenTool, Users, Video, Mic, Globe, GraduationCap, ChevronDown, ChevronUp, Play, Sparkles, Lightbulb, Library, CalendarDays } from 'lucide-react';
import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';

// The resource list lives in a data file that is not owned here; map names to
// real destinations locally so the chips can become working links.
const RESOURCE_URLS: Record<string, string> = {
  '书虫系列': 'https://www.oupin.com/',
  '牛津书虫': 'https://www.oup.com/',
  '床头灯系列': 'https://www.douban.com/search?q=%E5%BA%8A%E5%A4%B4%E7%81%AF%E8%8B%B1%E8%AF%AD',
  'VOA慢速英语': 'https://learningenglish.voanews.com/',
  'BBC Learning English': 'https://www.bbc.co.uk/learningenglish',
  'TED演讲': 'https://www.ted.com/talks',
  '英语流利说': 'https://www.liulishuo.com/',
  '多邻国': 'https://www.duolingo.com/',
  'HelloTalk': 'https://www.hellotalk.com/',
  ' Grammarly': 'https://www.grammarly.com/',
  '作文批改网': 'https://www.pigai.org/',
  'Lang-8': 'https://lang-8.com/',
  '剑桥英语语法': 'https://www.cambridge.org/',
  'English Grammar in Use': 'https://www.englishgrammar.org/',
  '旋元佑文法': 'https://www.books.com.tw/search/query/key/%E6%97%8B%E5%85%83%E4%BD%91',
  'YouTube': 'https://www.youtube.com/results?search_query=english+learning',
  'Netflix': 'https://www.netflix.com/',
  'B站英语区': 'https://search.bilibili.com/all?keyword=%E8%8B%B1%E8%AF%AD%E5%AD%A6%E4%B9%A0',
  'Tandem': 'https://www.tandem.net/',
  'Speaky': 'https://www.speaky.com/',
  '牛津高阶词典': 'https://www.oald.com/',
  '朗文当代词典': 'https://www.ldoceonline.com/',
  '柯林斯词典': 'https://www.collinsdictionary.com/',
};

const METHOD_ROUTES: Record<number, string> = {
  1: '/books',
  2: '/listening',
  3: '/speaking',
  4: '/writing',
  5: '/grammar',
  6: '/video-learning',
  7: '/study-groups',
  8: '/vocabulary',
};

interface LearningMethod {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  tips: string[];
  resources: { name: string; url: string }[];
}

const learningMethods: LearningMethod[] = [
  {
    id: 1,
    title: '阅读原版书籍',
    titleEn: 'Reading Original Books',
    description: '通过阅读英文原版书籍来提高词汇量和语感',
    icon: <BookOpen className="w-6 h-6" />,
    color: 'bg-amber-500',
    tips: [
      '从简单的儿童读物开始',
      '遇到生词先尝试根据上下文猜意思',
      '准备一个生词本记录新单词',
      '每天保持30分钟阅读时间',
    ],
    resources: [
      { name: '书虫系列', url: '' },
      { name: '牛津书虫', url: '' },
      { name: '床头灯系列', url: '' },
    ],
  },
  {
    id: 2,
    title: '听力训练',
    titleEn: 'Listening Practice',
    description: '通过听英语音频来提高听力理解能力',
    icon: <Headphones className="w-6 h-6" />,
    color: 'bg-orange-500',
    tips: [
      '先听大意，再听细节',
      '可以选择带字幕的听力材料',
      '反复听同一段材料直到完全理解',
      '注意不同口音的英语',
    ],
    resources: [
      { name: 'VOA慢速英语', url: '' },
      { name: 'BBC Learning English', url: '' },
      { name: 'TED演讲', url: '' },
    ],
  },
  {
    id: 3,
    title: '口语练习',
    titleEn: 'Speaking Practice',
    description: '通过模仿和跟读来提高口语表达',
    icon: <Mic className="w-6 h-6" />,
    color: 'bg-rose-500',
    tips: [
      '每天跟读5-10分钟',
      '录音对比自己的发音',
      '参加英语角或语言交换',
      '用英语描述每天的生活',
    ],
    resources: [
      { name: '英语流利说', url: '' },
      { name: '多邻国', url: '' },
      { name: 'HelloTalk', url: '' },
    ],
  },
  {
    id: 4,
    title: '写作训练',
    titleEn: 'Writing Practice',
    description: '通过写作来巩固语法和表达能力',
    icon: <PenTool className="w-6 h-6" />,
    color: 'bg-orange-500',
    tips: [
      '从写日记开始',
      '注意语法和拼写',
      '请老师或native speaker帮忙批改',
      '学习优秀范文',
    ],
    resources: [
      { name: ' Grammarly', url: '' },
      { name: '作文批改网', url: '' },
      { name: 'Lang-8', url: '' },
    ],
  },
  {
    id: 5,
    title: '语法学习',
    titleEn: 'Grammar Study',
    description: '系统学习英语语法规则',
    icon: <GraduationCap className="w-6 h-6" />,
    color: 'bg-red-500',
    tips: [
      '理解规则背后的逻辑',
      '通过例句记忆规则',
      '做大量练习巩固',
      '在阅读中注意语法结构',
    ],
    resources: [
      { name: '剑桥英语语法', url: '' },
      { name: 'English Grammar in Use', url: '' },
      { name: '旋元佑文法', url: '' },
    ],
  },
  {
    id: 6,
    title: '看英文视频',
    titleEn: 'Watching English Videos',
    description: '通过观看英文视频来学习地道的表达',
    icon: <Video className="w-6 h-6" />,
    color: 'bg-pink-500',
    tips: [
      '先看中文字幕，再看英文字幕',
      '记录有趣的表达和短语',
      '选择自己感兴趣的内容',
      '反复观看直到能听懂',
    ],
    resources: [
      { name: 'YouTube', url: '' },
      { name: 'Netflix', url: '' },
      { name: 'B站英语区', url: '' },
    ],
  },
  {
    id: 7,
    title: '语言交换',
    titleEn: 'Language Exchange',
    description: '与母语者进行语言交换',
    icon: <Users className="w-6 h-6" />,
    color: 'bg-yellow-600',
    tips: [
      '找固定的语言伙伴',
      '提前准备好话题',
      '互相帮助对方的母语',
      '保持积极开放的心态',
    ],
    resources: [
      { name: 'HelloTalk', url: '' },
      { name: 'Tandem', url: '' },
      { name: 'Speaky', url: '' },
    ],
  },
  {
    id: 8,
    title: '使用词典',
    titleEn: 'Using Dictionaries',
    description: '正确使用词典来扩展词汇量',
    icon: <Globe className="w-6 h-6" />,
    color: 'bg-amber-500',
    tips: [
      '使用英英词典更好',
      '注意单词的多种含义',
      '学习例句了解用法',
      '记录词组和固定搭配',
    ],
    resources: [
      { name: '牛津高阶词典', url: '' },
      { name: '朗文当代词典', url: '' },
      { name: '柯林斯词典', url: '' },
    ],
  },
];

const LearningMethodsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/70 via-orange-50/30 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Header title="英语学习方法" />

      <PageContainer width="default" className="xl:max-w-[1200px] 2xl:max-w-[1500px]">
        <PageHeader title={t('learningMethods.title', '英语学习方法')} subtitle={t('learningMethods.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />

        {/* 学习方法分类说明 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 mb-4 shadow-sm border border-amber-100 dark:border-amber-900/40">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <GraduationCap className="w-5 h-5" />
            <span className="font-medium">八大英语学习方法</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            结合多种学习方式，全面提升听说读写能力
          </p>
        </div>

        {/* 学习方法列表 */}
        <div className="space-y-3">
          {learningMethods.map((method) => (
            <div
              key={method.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              {/* 标题栏 */}
              <Button
                onClick={() => toggleExpand(method.id)}
                variant="ghost"
              className="w-full p-4 flex items-center justify-between hover:bg-amber-50 dark:hover:bg-gray-700/60 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center text-white`}>
                    {method.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100">{method.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300">{method.titleEn}</p>
                  </div>
                </div>
                {expandedId === method.id ? (
                  <ChevronUp className="w-5 h-5 text-amber-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-amber-500" />
                )}
              </Button>

              {/* 展开内容 */}
              {expandedId === method.id && (
                <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 mb-3">{method.description}</p>

                  {/* 学习技巧 */}
                  <div className="mb-3">
                    <h4 className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2 flex items-center gap-1.5"><Lightbulb className="w-4 h-4 text-amber-500" aria-hidden="true" />学习技巧</h4>
                    <ul className="space-y-1">
                      {method.tips.map((tip, index) => (
                        <li key={index} className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-2">
                          <span className="text-amber-600">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 推荐资源 */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2 flex items-center gap-1.5"><Library className="w-4 h-4 text-indigo-500" aria-hidden="true" />推荐资源</h4>
                    <div className="flex flex-wrap gap-2">
                      {method.resources.map((resource, index) => {
                        const href = resource.url || RESOURCE_URLS[resource.name];
                        return href ? (
                          <a
                            key={index}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 text-xs rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors"
                          >
                            {resource.name}
                          </a>
                        ) : (
                          <span key={index} className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                            {resource.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* 开始学习按钮 */}
                  <Button variant="ghost"
                    onClick={() => navigate(METHOD_ROUTES[method.id] || '/articles')}
                    className="w-full mt-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white dark:text-white text-sm rounded-lg hover:from-amber-600 hover:to-orange-700 flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    开始学习
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 学习计划建议 */}
        <div className="mt-6 bg-gradient-to-r from-amber-500 to-orange-600 dark:from-amber-700 dark:to-orange-800 rounded-xl p-4 text-white">
          <h3 className="font-semibold mb-3 flex items-center gap-1.5"><CalendarDays className="w-4 h-4" aria-hidden="true" />每日学习计划建议</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-16 text-xs text-white">早晨:</span>
              <span>听力训练 15分钟 + 单词复习 10分钟</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-xs text-white">上午:</span>
              <span>语法学习 20分钟 + 阅读 15分钟</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-xs text-white">下午:</span>
              <span>口语跟读 10分钟 + 写作练习 15分钟</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-xs text-white">晚上:</span>
              <span>视频学习 15分钟 + 游戏巩固 10分钟</span>
            </div>
          </div>
        </div>
      </PageContainer>

    </div>
  );
};

export default LearningMethodsPage;
