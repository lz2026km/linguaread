import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BookOpen, Brain, Check, ChevronDown, GraduationCap,
  Headphones, Languages, MessageCircle, Sparkles, Star, Target, Trophy, Zap,
} from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import SEOProvider from '../components/seo/SEOProvider';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import PricingTable, { type Plan } from '../components/ui/PricingTable';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  {
    icon: Brain,
    zh: { title: '智能间隔复习', body: '基于 FSRS 记忆算法，在遗忘临界点精确推送复习，让每个单词都记得牢。' },
    en: { title: 'Smart Spaced Repetition', body: 'FSRS-based scheduling surfaces words right before you forget them.' },
  },
  {
    icon: BookOpen,
    zh: { title: '海量分级阅读', body: '从新闻到文学，按你的词汇量自动分级，生词即点即查，阅读不再中断。' },
    en: { title: 'Graded Reading', body: 'News to literature, leveled to your vocabulary with instant lookups.' },
  },
  {
    icon: MessageCircle,
    zh: { title: 'AI 口语陪练', body: '7×24 小时对话伙伴，即时纠正发音与表达，让你开口不再紧张。' },
    en: { title: 'AI Speaking Partner', body: 'A 24/7 conversation partner that corrects pronunciation in real time.' },
  },
  {
    icon: Headphones,
    zh: { title: '沉浸式听力', body: '精选播客、视频与跟读素材，配合字幕与逐句复听，听力稳步提升。' },
    en: { title: 'Immersive Listening', body: 'Podcasts, video and shadowing with captions and sentence replay.' },
  },
  {
    icon: Target,
    zh: { title: '个性化学习路径', body: '诊断你的强弱项，自动生成每日计划，每一步都朝目标前进。' },
    en: { title: 'Personalized Paths', body: 'Diagnose gaps, generate a daily plan, and progress toward your goal.' },
  },
  {
    icon: Trophy,
    zh: { title: '游戏化激励', body: '连续签到、成就徽章与排行榜，把坚持变成一件有成就感的事。' },
    en: { title: 'Gameified Motivation', body: 'Streaks, badges and leaderboards make consistency rewarding.' },
  },
];

const testimonials = [
  {
    name: '林小雨',
    role: '雅思 7.5 · 大学生',
    quote: '三个月从 5.5 到 7.5，AI 口语陪练帮我改掉了不敢开口的毛病。',
    quoteEn: 'I went from 5.5 to 7.5 in three months. The AI speaking partner changed everything.',
  },
  {
    name: '陈默',
    role: '考研英语 · 在职备考',
    quote: '每天通勤路上刷闪卡，间隔复习真的比我自己背单词效率高很多。',
    quoteEn: 'Flashcards on my commute and spaced repetition beat my old routines by miles.',
  },
  {
    name: 'Alex Chen',
    role: 'Product Manager · IELTS',
    quote: 'The reading levels are spot on. I finally finished an English novel without a dictionary.',
    quoteEn: 'The reading levels are spot on. I finally finished an English novel without a dictionary.',
  },
];

const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    nameZh: '免费版',
    price: 0,
    period: '月',
    description: '适合刚入门的探索者',
    features: ['100 每日复习卡', '3 篇分级阅读/天', '基础学习统计'],
    featuresZh: ['100 张每日复习卡', '每天 3 篇分级阅读', '基础学习统计'],
    cta: '免费开始',
  },
  {
    id: 'plus',
    name: 'Plus',
    nameZh: '进阶版',
    price: 39,
    period: '月',
    description: '适合认真备考的学习者',
    features: ['无限复习卡', '全部阅读与听力素材', 'AI 口语陪练', '个性化学习路径'],
    featuresZh: ['无限复习卡', '全部阅读与听力素材', 'AI 口语陪练', '个性化学习路径'],
    popular: true,
    cta: '升级进阶版',
  },
  {
    id: 'pro',
    name: 'Pro',
    nameZh: '专业版',
    price: 89,
    period: '月',
    description: '适合冲刺高分的进阶用户',
    features: ['Plus 全部功能', '1 对 1 真人导师', '写作深度批改', '优先客服支持'],
    featuresZh: ['Plus 全部功能', '1 对 1 真人导师', '写作深度批改', '优先客服支持'],
    cta: '选择专业版',
  },
];

const faqs = [
  {
    zh: { q: '零基础可以使用吗？', a: '可以。系统会先做一次水平测评，再为你生成从入门开始的学习路径。' },
    en: { q: 'Can beginners use it?', a: 'Yes. A short placement test generates a learning path starting at your level.' },
  },
  {
    zh: { q: '数据会跨设备同步吗？', a: '登录后学习记录、生词本和进度会在所有设备间自动同步。' },
    en: { q: 'Does data sync across devices?', a: 'Yes. After sign-in your progress, word bank and notes sync automatically.' },
  },
  {
    zh: { q: '可以随时取消订阅吗？', a: '可以随时取消，已支付周期内的功能会保留到到期日。' },
    en: { q: 'Can I cancel anytime?', a: 'Yes. Paid features remain available until the end of your billing period.' },
  },
  {
    zh: { q: 'AI 批改的准确率如何？', a: 'AI 批改覆盖语法、用词与结构，并给出改进建议；真人导师提供更深入的反馈。' },
    en: { q: 'How accurate is AI feedback?', a: 'AI covers grammar, vocabulary and structure; human tutors provide deeper feedback.' },
  },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [locale] = useState<'zh' | 'en'>('zh');
  const zh = locale === 'zh';

  return (
    <div className="min-h-screen surface text-text-primary overflow-hidden">
      <SEOProvider>
        <SEOHead
          title="老刘爱英语 — 更聪明的英语学习方式"
          description="AI 驱动的词汇、阅读、听力与口语学习平台。用更短的时间，走得更远。"
          keywords="英语学习, 背单词, 间隔重复, AI 口语, 分级阅读, IELTS, TOEFL"
          ogType="website"
        />
      </SEOProvider>

      {/* Hero */}
      <section className="relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 2xl:pt-32 2xl:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_60%)]" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="max-w-default mx-auto text-center"
        >
          <Badge variant="info" size="md">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {zh ? 'AI 驱动 ·  smarter learning' : 'AI-powered · smarter learning'}
            </span>
          </Badge>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            {zh ? '让每一次学习，' : 'Make every study session '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              {zh ? '都更有价值' : 'count'}
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            {zh
              ? '智能间隔复习、海量分级阅读、24 小时 AI 口语陪练。一个平台，覆盖词汇、语法、听力与备考的每一步。'
              : 'Smart spaced repetition, graded reading and a 24/7 AI speaking partner. One platform for vocabulary, grammar, listening and test prep.'}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/register">
              <Button variant="ghost" size="lg" iconRight={<ArrowRight className="w-4 h-4" />} className="w-full sm:w-auto">
                {zh ? '免费开始学习' : 'Start learning free'}
              </Button>
            </Link>
            <Link to="/courses">
              <Button aria-label="开始水平测试" size="lg" variant="outline" icon={<GraduationCap className="w-4 h-4" />} className="w-full sm:w-auto">
                {zh ? '浏览课程' : 'Explore courses'}
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted">
            {zh ? '无需信用卡 · 30 秒完成注册' : 'No credit card required · Sign up in 30 seconds'}
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="max-w-wide mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 xl:gap-6 rounded-card surface-raised border border-default p-6 xl:p-8 shadow-e1"
        >
          {[
            { value: 120000, suffix: '+', zh: '活跃学习者', en: 'Active learners' },
            { value: 5000, suffix: '+', zh: '精选阅读素材', en: 'Reading materials' },
            { value: 98, suffix: '%', zh: '复习完成率', en: 'Review completion' },
            { value: 35, suffix: '+', zh: '覆盖考试类型', en: 'Exam types' },
          ].map((stat) => (
            <div key={stat.zh} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                <AnimatedNumber value={stat.value} />{stat.suffix}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-muted">{zh ? stat.zh : stat.en}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Feature grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 surface-raised">
        <div className="max-w-wide mx-auto">
          <div className="text-center max-w-narrow mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold">
              {zh ? '为高效学习而设计' : 'Designed for effective learning'}
            </h2>
            <p className="mt-3 text-muted">
              {zh ? '六个核心能力，覆盖输入、输出与复习的完整闭环。' : 'Six capabilities covering input, output and review.'}
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.zh.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="rounded-card surface border border-default p-6 shadow-e1 hover:shadow-e2 transition-shadow duration-base"
                >
                  <div className="w-11 h-11 rounded-control bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-e1">
                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{zh ? feature.zh.title : feature.en.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{zh ? feature.zh.body : feature.en.body}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-wide mx-auto">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">{zh ? '三步，开始你的进步' : 'Three steps to progress'}</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12">
            {[
              { icon: Target, zh: '测一测', en: 'Assess', body: '5 分钟水平测评，找到你的起点。', bodyEn: 'A 5-minute placement test finds your starting point.' },
              { icon: Zap, zh: '学一学', en: 'Learn', body: '每日计划自动推送，碎片时间也能高效学习。', bodyEn: 'Daily plans fit into even the busiest schedule.' },
              { icon: Trophy, zh: '看一看', en: 'Progress', body: '可视化统计与成就系统，让进步清晰可见。', bodyEn: 'Visual stats and achievements make progress visible.' },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.zh} className="relative text-center">
                  <div className="mx-auto w-14 h-14 rounded-full bg-indigo-50 dark:bg-indigo-500/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="absolute -top-1 left-1/2 translate-x-4 rounded-full bg-indigo-600 px-1.5 py-0.5 text-2xs font-bold text-white shadow-e1">
                    0{i + 1}
                  </div>
                  <h3 className="mt-4 font-semibold text-lg">{zh ? step.zh : step.en}</h3>
                  <p className="mt-2 text-sm text-muted">{zh ? step.body : step.bodyEn}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 surface-raised">
        <div className="max-w-wide mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl font-bold">
            {zh ? '他们的进步，真实可见' : 'Real progress, real stories'}
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
            {testimonials.map((item) => (
              <figure key={item.name} className="rounded-card surface border border-default p-6 shadow-e1 flex flex-col">
                <div className="flex gap-0.5 text-amber-400" aria-label="5 星评价">
                  {Array.from({ length: 5 }, (_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-text-secondary flex-1">
                  “{zh ? item.quote : item.quoteEn}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar name={item.name} size="md" />
                  <div>
                    <div className="text-sm font-semibold">{item.name}</div>
                    <div className="text-xs text-muted">{item.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-wide mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold">{zh ? '选择适合你的方案' : 'Pick the plan that fits'}</h2>
            <p className="mt-3 text-muted">{zh ? '随时可升级或取消，年付更划算。' : 'Upgrade or cancel anytime. Annual billing saves more.'}</p>
          </div>
          <PricingTable
            plans={plans}
            locale={zh ? 'zh' : 'en'}
            onSelect={(plan) => navigate(`/register?plan=${encodeURIComponent(plan.id)}`)}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 surface-raised">
        <div className="max-w-default mx-auto">
          <h2 className="text-center text-3xl sm:text-4xl font-bold">{zh ? '常见问题' : 'Frequently asked questions'}</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={index} className="rounded-card surface border border-default shadow-e1">
                  <Button variant="ghost" size="sm"
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-card"
                  >
                    <span>{zh ? faq.zh.q : faq.en.q}</span>
                    <ChevronDown className={`w-4 h-4 flex-shrink-0 text-muted transition-transform duration-fast ${open ? 'rotate-180' : ''}`} />
                  </Button>
                  {open && (
                    <p className="px-5 pb-4 text-sm text-muted leading-relaxed">{zh ? faq.zh.a : faq.en.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-default mx-auto rounded-card bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-14 text-center text-white shadow-e3">
          <Languages className="w-10 h-10 mx-auto opacity-90" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-bold">{zh ? '今天，就是开始的最好时机' : 'The best time to start is today'}</h2>
          <p className="mt-3 text-white/85">
            {zh ? '加入 12 万+ 学习者，用更聪明的方法，抵达更远的终点。' : 'Join 120,000+ learners and go further with smarter methods.'}
          </p>
          <Link to="/register" className="inline-block mt-8">
            <Button size="lg" variant="secondary" iconRight={<ArrowRight className="w-4 h-4" />}>
              {zh ? '立即免费开始' : 'Get started free'}
            </Button>
          </Link>
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-white/85">
            <Check className="w-3.5 h-3.5" /> {zh ? '无需信用卡' : 'No credit card'}
            <span className="mx-1">·</span>
            <Check className="w-3.5 h-3.5" /> {zh ? '随时取消' : 'Cancel anytime'}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
