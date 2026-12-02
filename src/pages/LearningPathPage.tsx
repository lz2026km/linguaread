import Button from '../components/ui/Button';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import {
  Lock,
  CheckCircle,
  ChevronRight,
  Trophy,
  Flame,
  Star,
  Target,
  BookOpen,
  GraduationCap,
  Zap,
  Clock,
  Play,
} from 'lucide-react';
import {
  analyzeSkillGaps,
  generateLearningPath,
  updateSkillScore,
  type LearningPath,
  type SkillGap,
} from '../services/search/advanced/personalizedPath';
import {
  getReadArticlesCount,
  getFavoriteCount,
  getReadingTime,
  getQuizHistory,
} from '../utils/storage';

type StageStatus = 'completed' | 'active' | 'locked';

interface LearningStage {
  id: number;
  title: string;
  description: string;
  units: number;
  completed: number;
  xp: number;
  status: StageStatus;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
}

const STAGES: LearningStage[] = [
  {
    id: 1,
    title: '小学基础',
    description: '从字母、音标和日常问候开始，打好发音与基础词汇的底子。',
    units: 12,
    completed: 12,
    xp: 500,
    status: 'completed',
    icon: GraduationCap,
    gradient: 'from-sky-500 to-indigo-600',
  },
  {
    id: 2,
    title: '初中进阶',
    description: '掌握 1600 核心词汇与基础语法，能进行简单的日常对话。',
    units: 15,
    completed: 15,
    xp: 800,
    status: 'completed',
    icon: BookOpen,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 3,
    title: '高中提升',
    description: '攻克长难句与 3500 词汇，提升阅读速度与写作表达能力。',
    units: 18,
    completed: 8,
    xp: 1200,
    status: 'active',
    icon: Target,
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    id: 4,
    title: '大学精通',
    description: '学习四六级与考研核心内容，能读懂原版外刊与学术文章。',
    units: 20,
    completed: 0,
    xp: 2000,
    status: 'locked',
    icon: Zap,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 5,
    title: '考试冲刺',
    description: '真题模考与专项突破，针对雅思、托福、四六级查漏补缺。',
    units: 10,
    completed: 0,
    xp: 2500,
    status: 'locked',
    icon: Trophy,
    gradient: 'from-rose-500 to-red-600',
  },
];

const TIPS = [
  {
    icon: Target,
    title: '设定小目标',
    content: '每天完成 1 个单元，小步快跑比临时突击更有效。',
  },
  {
    icon: Clock,
    title: '固定学习时间',
    content: '每天留出 20-30 分钟专属时间，形成稳定的学习节奏。',
  },
  {
    icon: BookOpen,
    title: '学练结合',
    content: '新知识当天复习，并在阅读与听力中反复巩固。',
  },
  {
    icon: Star,
    title: '奖励自己',
    content: '每完成一个阶段就给自己一个小奖励，保持学习动力。',
  },
];

const PRIORITY_STYLES: Record<SkillGap['priority'], string> = {
  high: 'bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400',
  medium: 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  low: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
};

const SKILL_LABELS_ZH: Record<string, string> = {
  reading: '阅读',
  writing: '写作',
  listening: '听力',
  speaking: '口语',
  grammar: '语法',
  vocabulary: '词汇',
};

const LearningPathPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [skillGaps, setSkillGaps] = useState<SkillGap[]>([]);
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null);

  // 从本地阅读/测试/词汇历史推导技能水平，生成个性化路径
  useEffect(() => {
    try {
      const quizHistory = getQuizHistory();
      const quizAvg =
        quizHistory.length > 0
          ? quizHistory.reduce(
              (sum, h) => sum + (h.totalQuestions > 0 ? h.correctAnswers / h.totalQuestions : 0),
              0
            ) / quizHistory.length
          : 0;

      const derived: Record<string, number> = {
        reading: Math.min(1, getReadArticlesCount() / 20),
        vocabulary: Math.min(1, getFavoriteCount() / 100),
        grammar: quizAvg * 0.9,
        listening: Math.min(1, getReadingTime() / 36000) * 0.6,
        writing: quizAvg * 0.5,
      };

      for (const [skill, score] of Object.entries(derived)) {
        updateSkillScore(skill, score);
      }

      const targets: Record<string, number> = {
        reading: 0.8,
        vocabulary: 0.8,
        grammar: 0.75,
        listening: 0.7,
        writing: 0.7,
      };

      const gaps = analyzeSkillGaps(targets);
      setSkillGaps(gaps);
      if (gaps.length > 0) {
        const top = gaps[0];
        setLearningPath(generateLearningPath(top.skill, top.targetLevel, top.currentLevel));
      }
    } catch {
      setSkillGaps([]);
      setLearningPath(null);
    }
  }, []);

  const hasPersonalizedPath = !!learningPath && learningPath.nodes.length > 0;

  const totalUnits = STAGES.reduce((sum, stage) => sum + stage.units, 0);
  const completedUnits = STAGES.reduce((sum, stage) => sum + stage.completed, 0);
  const percent = Math.round((completedUnits / totalUnits) * 100);

  const handleStageClick = (stage: LearningStage) => {
    if (stage.status === 'locked') return;
    navigate('/courses');
  };

  const getBadgeClass = (status: StageStatus) => {
    if (status === 'completed') {
      return 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400';
    }
    if (status === 'active') {
      return 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400';
    }
    return 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400';
  };

  const getStatusText = (status: StageStatus) => {
    if (status === 'completed') return '已完成';
    if (status === 'active') return '进行中';
    return '未解锁';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title={t('learningPath.title', '学习路径')} />

      <PageContainer width="default">
        <PageHeader
          title={t('learningPath.title', '学习路径')}
          subtitle={t('learningPath.subtitle', '根据你的学习数据定制专属成长路线')}
          icon={<Target className="w-5 h-5" />}
        />
        {/* 总体进度 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">总体进度</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  已完成 {completedUnits}/{totalUnits} 单元
                </p>
              </div>
            </div>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{percent}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-800 dark:text-gray-100">
                <CheckCircle className="w-4 h-4 text-green-500" />
                {completedUnits}
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">完成单元</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-800 dark:text-gray-100">
                <Zap className="w-4 h-4 text-amber-500" />
                4200
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">获得经验</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-800 dark:text-gray-100">
                <Flame className="w-4 h-4 text-orange-500" />
                12
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">连续学习</p>
            </div>
          </div>
        </div>

        {/* 个性化学习路径（基于真实历史数据生成） */}
        {hasPersonalizedPath && learningPath && (
          <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100">
                {learningPath.nameZh}
              </h2>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {learningPath.descriptionZh}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 约 {learningPath.totalDuration} 分钟
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> {learningPath.nodes.length} 个节点
              </span>
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" /> 目标：
                {SKILL_LABELS_ZH[learningPath.targetSkill] || learningPath.targetSkill}
              </span>
            </div>

            {skillGaps.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {skillGaps.slice(0, 5).map(gap => (
                  <span
                    key={gap.skill}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${PRIORITY_STYLES[gap.priority]}`}
                  >
                    {SKILL_LABELS_ZH[gap.skill] || gap.skill}{' '}
                    {Math.round(gap.currentLevel * 100)} → {Math.round(gap.targetLevel * 100)}
                  </span>
                ))}
              </div>
            )}

            <ol className="mt-4 space-y-3">
              {learningPath.nodes.map((node, index) => (
                <li key={node.id} className="flex gap-3">
                  <div
                    className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      node.completed
                        ? 'bg-green-500 text-white'
                        : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'
                    }`}
                  >
                    {node.completed ? <CheckCircle className="w-4 h-4" /> : index + 1}
                  </div>
                  <div className="flex-1 min-w-0 pb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                        {node.titleZh}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                        {node.type === 'assessment' ? '测评' : node.type === 'review' ? '复习' : node.type === 'exercise' ? '练习' : '模块'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      难度 {Math.round(node.difficulty * 100)}% · 约 {node.estimatedDuration} 分钟
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 阶段时间轴（无个性化数据时的回退） */}
        {!hasPersonalizedPath && (
        <div className="relative">
          <div
            className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-700"
            aria-hidden="true"
          />
          <div className="space-y-4">
            {STAGES.map(stage => {
              const Icon = stage.icon;
              const isCompleted = stage.status === 'completed';
              const isActive = stage.status === 'active';
              const isLocked = stage.status === 'locked';
              const stagePercent =
                stage.units === 0 ? 0 : Math.round((stage.completed / stage.units) * 100);

              return (
                <div key={stage.id} className="relative flex gap-3 sm:gap-4">
                  <div
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-5 ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : isActive
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : isLocked ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      stage.id
                    )}
                  </div>

                  <Button
                    type="button"
                    disabled={isLocked}
                    onClick={() => handleStageClick(stage)}
                    className={`flex-1 text-left bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border transition-all ${
                      isActive
                        ? 'border-indigo-300 dark:border-indigo-500/50 ring-1 ring-indigo-200 dark:ring-indigo-500/30'
                        : 'border-gray-100 dark:border-gray-700'
                    } ${
                      isLocked
                        ? 'opacity-60 cursor-not-allowed'
                        : 'hover:shadow-md hover:-translate-y-0.5 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stage.gradient} flex items-center justify-center flex-shrink-0 ${
                          isLocked ? 'grayscale' : ''
                        }`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-gray-800 dark:text-gray-100">{stage.title}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${getBadgeClass(stage.status)}`}>
                            {getStatusText(stage.status)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          完成 {stage.completed}/{stage.units} 单元
                        </span>
                        <span className="text-gray-400 dark:text-gray-500 flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          +{stage.xp} XP
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isCompleted ? 'bg-green-500' : 'bg-indigo-500'}`}
                          style={{ width: `${stagePercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        第 {stage.id} 阶段 · 共 {stage.units} 单元
                      </span>
                      {isCompleted && (
                        <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                          复习一遍
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                      {isActive && (
                        <span className="text-xs font-medium text-white bg-indigo-600 rounded-full px-3 py-1 flex items-center gap-1">
                          <Play className="w-3 h-3" />
                          继续学习
                        </span>
                      )}
                      {isLocked && (
                        <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
                          <Lock className="w-3.5 h-3.5" />
                          完成上一阶段解锁
                        </span>
                      )}
                    </div>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
        )}

        {/* 学习建议 */}
        <section className="mt-8">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            学习建议
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map((tip, index) => {
              const TipIcon = tip.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <TipIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{tip.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                      {tip.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </PageContainer>
    </div>
  );
};

export default LearningPathPage;
