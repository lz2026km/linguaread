import Button from '../components/ui/Button';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { X, Moon, Sun, ChevronDown, ChevronUp, Settings2, Accessibility, Megaphone, User, Palette, Plug, Shield, HelpCircle, Languages, Bell, Lightbulb, SlidersHorizontal } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import VoiceSelector from '../components/VoiceSelector';
import HighContrastToggle from '../components/a11y/HighContrastToggle';
import ScreenReaderToggle from '../components/settings/ScreenReaderToggle';
import SettingsPanelsBridge from '../components/settings/SettingsPanelsBridge';
import { initFeatureFlags, getAllFeatureFlags, setFeatureFlagOverride, isFeatureEnabled } from '../services/featureFlags/featureFlags';
import { initExperiments, getAllAssignments } from '../services/experiments/abTesting';
import { announce } from '../services/a11y/screenReader';
import { useApp } from '../context/useApp';
import { useToast } from '../components/ui/useToast';
import { APP_VERSION } from '../constants/version';

// 版本历史数据
const versionHistory = [
  {
    version: '7.1.26',
    date: '2026-12-03',
    changes: [
      '离线与推送：本地mock后端让同步队列/push真实可跑，SW重试与payload校验',
      '性能：Header搜索懒加载、数据分包补全、首屏体积优化',
      '阅读器深度重构：useReducer状态整合、统一TTS单例、统一双语对齐、离线缓存接入',
      '功能接线：60簇死服务API接入真实UI、115个静默catch可见化、33个孤儿组件接入',
      '内容质量：112组跨域去重、111条同反义词重写、64篇极短文扩写、字段校正',
      'UI优化：主题双源统一、裸按钮/无障碍标签/twMerge碰撞/对比度修复',
      '版本号统一为v7.1.26',
    ],
  },
  {
    version: '7.1.25',
    date: '2026-09-16',
    changes: [
      '安全加固：API密钥移出客户端、XSS防护、PDF导出转义、URL协议校验',
      '性能优化：首屏chunk拆分、语料懒加载、列表虚拟化、构建分包',
      '交互修复：169项静默失败/假功能/深链/表单校验修复',
      '内容质量：335项模板重写、去重、字段补全、CEFR再平衡、题型多样化',
      'UI优化：297项隐形文字/裸按钮/对比度/页面壳修复',
      '功能接线：86簇孤儿组件与100个服务API全部接入',
      '版本号统一为v7.1.25',
    ],
  },
  {
    version: '7.1.24',
    date: '2026-09-15',
    changes: [
      ' BUG清零：修复78项无反应按钮/假操作/静默失败，所有设置保存真实生效',
      ' 数据大扩充：新增5306项内容+免费接线790项+劣质修复3862项（词汇/测验/文章/试卷/课程/阅读等）',
      ' 新页面：搭配词典与同反义词词典上线，沉睡数据全部可见',
      ' UI结构优化：931个按钮迁移、40页补齐页面壳、83页响应式、骨架屏与空状态全覆盖',
      ' 对比度治理：修复所有蓝底深色字/隐形文字，文字可读性达标',
      ' 版本号统一为v7.1.24',
    ],
  },
  {
    version: '7.1.23',
    date: '2026-09-14',
    changes: [
      '超级升级：全量6077项升级落地（内容4968/UI790/阅读184/功能77/技术债58）',
      '数据大扩充：新增2910项原创内容+接线1471项沉没数据+替换587项劣质内容',
      'UI大境界：全站设计系统落地、按钮/骨架屏/空状态/a11y/i18n全量接入、所有页面商业化达标',
      '阅读大境界：专注模式/TTS正文同步/交互式测评/学习分析/离线同步等184项优化',
      '功能大展现：搜索套件/知识图谱/AI设置/静态页真实数据/新路由全部上线',
      '工程治理：技术债清理、数据完整性修复、安全加固、测试覆盖补齐、性能优化',
      '版本号统一为v7.1.23',
    ],
  },
  {
    version: '7.1.22',
    date: '2026-09-13',
    changes: [
      '结构性UI重构：导航下沉Layout（修复全部无导航页）、统一主题系统、消除嵌套main地标、全站页面壳统一',
      '商业化视觉：品牌色全站收敛为靛蓝紫、184处emoji替换为矢量图标、对比度与圆角阴影规范、1080P/1440P响应式优化',
      '功能全量展现：搜索高级管线(学习排序/分面/联邦/个性化)与搜索套件接入、AI Provider架构、写作实验室、XP成长全链、知识图谱',
      '阅读深度优化：朗读引擎合并、句子级翻译、交互式阅读测评、词汇注释自动生成、断点续读与阅读进度',
      '内容深度化：去重规范化、修复内容整合损失、按CEFR与词频科学加深补充（短文/词汇/语法/试卷/阅读/课程）',
      'BUG修复：V7阅读无答案题、书签定位、空字段补全、缺失资源、数据去重',
      '版本号统一为v7.1.22',
    ],
  },
  {
    version: '7.1.21',
    date: '2026-09-13',
    changes: [
      'UI全面商业化：统一为现代靛蓝紫SaaS视觉，建立完整设计令牌系统，修复顶栏遮挡与侧栏折叠留白',
      '后端能力全量上线：搜索高级套件/通知中心/XP成长体系/AI真实Provider/行为分析事件流/个性化学习路径',
      '阅读体验优化：断点续读、目录书签锚点、三引擎朗读合并、句子级翻译、词汇注释全覆盖、交互式阅读测评',
      'PWA修复：离线页面与图标补全、Service Worker安装修复、manifest接入',
      'BUG修复：乱码清理、死链修复、重复ID去重、推荐引擎修复、列表筛选冲突修复、假数据替换',
      '知识库最大化扩充：接线全部沉没数据并新增原创内容，试卷/题库/词汇/语法/习语/听力/阅读大规模增长',
      '新建页面：短语动词、口语情境、播客、视频',
      '版本号统一为v7.1.21',
    ],
  },
  {
    version: '7.1.20',
    date: '2026-09-13',
    changes: [
      '设置中心：7个设置子页全部路由化（账户/外观/语言/通知/数据/连接应用/帮助）',
      'UI统一：22个深色页全部转为浅色商业主题，修复中英混杂文案',
      '阅读器超级升级：15个专业组件全部接入（阅读设置/目录/全文翻译/沉浸模式/阅读统计/段落导航/逐句跟读/双语分栏/分享卡片/书签管理）',
      '新建阅读工具页：阅读目标/进度总览/标注管理/高亮分类/引用格式',
      '修复重大BUG：longArticlesV7（50篇长文）未接线导致内容不可见',
      '修复导师列表页链接（整页刷新/404路由）与听力页英文文案',
      '数据扩充：文章+120/词汇+350/试卷+279题/语法+110/测验+175/阅读+28/习语+60+/长文+25/听力+8',
      '版本号统一为v7.1.20',
    ],
  },
  {
    version: '7.1.18-1',
    date: '2026-09-12',
    changes: [
      '大型升级：后端服务UI化（108/118服务接入界面，92%）',
      '新建数据管理页（备份/导出/导入/云同步/生词导入）',
      '新建系统状态页（性能监控/长任务/API层/安全防护）',
      '搜索超进化（语义/短语/聚类/编排/同义词/知识图谱等18项）',
      '1080P专业优化：首页六横幅带Dashboard、阅读页级别切换、20+列表页多列网格',
      'DataTable增强（分页/排序/列显隐/密度/CSV导出/行选择）',
      '数据扩充：文章+65/词汇+300/试卷+200题/语法+60/阅读+6/题库+150/习语+60',
      '新增设计系统：Button/PageContainer/PageHeader',
      '修复Update提示被顶栏遮挡问题',
      '优化布局：移除侧栏双重偏移留白',
      '版本号统一为v7.1.18-1',
    ],
  },
  {
    version: '7.1.13-3',
    date: '2026-09-11',
    changes: [
      '全面复原性开发：恢复31个孤立页面路由（个人资料/联赛/日历/目标/导师/博客等）',
      '重建14个被删除页面（俱乐部/学习路径/播客/图片词典/商城/锦标赛等）',
      '修复全部77个TypeScript类型错误（tsc零错误）',
      '修复8个残留乱码文件（登录表单/学习记录/俱乐部等）',
      '侧边栏重构：7大分区60+导航入口',
      '版本号统一为v7.1.13-3',
    ],
  },
  {
    version: '7.1.13-1',
    date: '2026-09-05',
    changes: [
      '版本显示修复',
      'SettingsPage版本历史清理',
    ],
  },
  {
    version: '7.1.13',
    date: '2026-09-05',
    changes: [
      '全面Bug审计：修复47个问题（P0-P3）',
      '内容去重、死代码清理',
      '修复设置页面版本显示',
    ],
  },
  {
    version: '7.1.12',
    date: '2026-09-01',
    changes: [
      '新增ContentQualityGuard内容质量守卫',
      '修复Reader段落渲染',
      '替换Math.random()为公平随机',
      '修复ExamsPage跳转',
      '重写SettingsPage',
      '修复BOM字符问题',
    ],
  },
  {
    version: '7.1.0',
    date: '2026-08-15',
    changes: [
      'UI商业级升级：framer-motion动画、react-i18next国际化',
      '新增命令面板、搜索面板、暗色模式切换',
      '新增Dashboard仪表盘组件',
      '新增Reader阅读器组件',
    ],
  },
  {
    version: '7.0.3',
    date: '2026-08-01',
    changes: [
      '架构重构：storage模块化拆分',
      '修复关键Bug，清理死代码',
    ],
  },
  {
    version: '6.6.2',
    date: '2026-05-06',
    changes: [
      '新增「今日学习」四步路径引导模块',
      '新增「考前冲刺」快捷入口',
      '新增长篇文章词汇悬停注释功能',
      '新增学习数据可视化报告（周曲线/雷达图/饼图）',
      '全页面暗黑模式覆盖完善',
    ],
  },
  {
    version: '6.6.0',
    date: '2026-05-06',
    changes: [
      '全面检查29个页面，所有功能验证正常',
      '优化页面控件，提升用户体验',
    ],
  },
  {
    version: '6.5.0',
    date: '2026-04-28',
    changes: [
      'articles 扩充至 400 篇，longArticles 50 篇',
      'grammar 扩充至 724 条，quiz 400 题',
      '新增 idioms 200 条、dailyQuotes 100 条',
      '新增每日谚语首页 Banner',
      '新增 /idioms 和 /daily-quote 页面',
      'courses 扩充至 132 单元，exams 大幅扩充',
    ],
  },
  {
    version: '6.0.3',
    date: '2026-04-27',
    changes: [
      '修复语音设置男声选择后仍播放女声的问题',
    ],
  },
  {
    version: '6.0.2',
    date: '2026-04-27',
    changes: [
      '修复考试试卷集区域显示异常问题',
      '新增快速浏览和学习小贴士模块',
      '优化首页布局填充',
    ],
  },
  {
    version: '6.0.1',
    date: '2026-04-26',
    changes: [
      '首页布局优化：中间列增加内容填充，消除大块留白',
      '修复考试试卷集下方空白问题',
      '版本号更新为v6.0.1',
    ],
  },
  {
    version: '6.0',
    date: '2026-04-27',
    changes: [
      '新增桌面端可折叠侧边栏，16个功能入口，适配深色模式',
      '重构首页为响应式卡片网格，小中大屏自适应',
      '新增全局搜索页面 SearchPage，支持课程/语法/文章/试卷搜索',
      '笔记/标注功能集成到 ArticleReaderPage，阅读时可直接记笔记',
      '考试系统大幅扩充：新增9套完整试卷225道题（初中/高中/大学）',
      '长篇文章从模板占位符升级为15篇真实长篇英文文章（含翻译）',
      'Tailwind CSS 响应式布局优化',
    ],
  },
  {
    version: '5.7',
    date: '2026-04-26',
    changes: [
      '全面重编教材内容，填充PEP人教版小学/初中/高中/大学英语真实课本结构',
      '小学英语扩充至24个单元（3-6年级，每年级2册x6单元）',
      '初中英语扩充至12个单元（七年级上下册各6单元）',
      '高中英语扩充至12个单元（必修1-3，各4单元）',
      '大学英语扩充至12个单元（综合教程上下册各6单元）',
    ],
  },
  {
    version: '5.5.5',
    date: '2026-04-26',
    changes: [
      '语法扩充：高中42条(58→100)、大学60条(100→160)，总计451个语法专题',
      '大学语法新增：虚拟语气高级、倒装强调省略、同位语分裂句、非谓语动词深化、独立主格结构、名词化、模糊限制语、学术摘要写作等60个专业专题',
      '高中语法新增：wish/would rather/as if虚拟语气、否定词倒装、Only倒装、Here/There倒装、were/had/could替代if、强调句do强调、并列句/条件句省略等42个专题',
      '文章扩充：elementary 30→50篇、junior 30→50篇、senior 30→50篇、university 20→40篇，共计190篇文章',
      '新增大学词汇quiz题库30题(algorithm/hypothesis/paradox/philosophy/cognitive/sustainable等学术词汇)',
    ],
  },
  {
    version: '5.5',
    date: '2026-04-25',
    changes: [
      '新增学习统计面板(StatsPage)：累计阅读天数、连续打卡、本周热力图、今日学习时长、打卡按钮',
      '新增成就系统(AchievementPage)：20个成就徽章，实时计算解锁状态，阅读/测试/打卡/探索/特殊五大类',
      'BottomNav新增统计(BarChart3)和成就(Trophy)入口',
      'storage.ts新增成就相关存取函数',
    ],
  },
  {
    version: '5.3.5',
    date: '2026-04-26',
    changes: [
      '语法教程全面扩充：小学50→80个专题，初中111个，高中58个，大学42→100个，总计349个语法专题',
      '大学语法大幅新增58个专题，覆盖从句高级、虚拟语气深化、倒装强调省略、修辞分析、长难句、学术写作、翻译技巧等专业内容',
    ],
  },
  {
    version: '5.3',
    date: '2026-04-25',
    changes: [
      '新增考试试卷集页面，整张试卷连答案一起展示，方便学习',
      '扩充试卷数量，每个级别从2套增加到3套',
      '新增阅读理解题型，初中/高中/大学各有一套含阅读理解的试卷',
      '新增完形填空题型，高中/大学级别增加填空题训练',
    ],
  },
  {
    version: '5.2.5',
    date: '2026-04-24',
    changes: [
      '修复文章列表页点击大学分类文章时崩溃的严重bug（articles数组concat错误导致undefined）',
      '修复getArticleById函数缺少空值防护导致运行时崩溃',
      '优化构建配置：articles chunk从1.56MB降至921KB（移除长文重复数据）',
      '构建版本标识更新为v5.2.5',
    ],
  },
  {
    version: '5.2',
    date: '2026-04-23',
    changes: [
      '课程体系重磅升级：初中单元 50→70 个，高中单元 4→50 个，大学英语 3 门课 28 单元，合计 283 个教学单元',
      '单词游戏彻底重构：6 种游戏模式（拼写/听力/卡片/反应/翻译/思维）各有独立题库，每种 30 题，共 180 题',
      '修复单词游戏点击错位 bug：选项 key 改为文本值而非 index，避免 React 渲染错乱',
      '语法专题大幅扩充：小学/初中/高中/大学四级语法体系，专题数量翻倍',
      '版本历史补全：v5.2/v5.1 完整记录本次所有更新内容',
    ],
  },
  {
    version: '5.1',
    date: '2026-04-23',
    changes: [
      '数据大幅扩充：短篇文章 500→800 篇，长篇文章 120→200 篇',
      '搜索功能重构：支持全文检索（中英文内容），搜索词高亮，热门搜索标签，字数范围筛选',
      '阅读体验优化：顶部进度条实时显示，剩余字数/阅读时间估算，段落快速导航',
      '模块架构重构：修复循环导入问题，使用 concat 合并数组，优化构建性能',
      '手机兼容性修复：语音合成 API 空值防护，解决部分手机浏览器崩溃问题',
    ],
  },
  {
    version: '5.0',
    date: '2026-04-20',
    changes: [
      '全面扩充数据内容：文章500篇、长文120篇、课程137单元、语法104专题、Quiz 1030题、测验996题',
      '修复循环导入导致的构建错误，articles 与 longArticles 模块解耦',
      '修复手机浏览器语音合成（speechSynthesis）兼容性崩溃问题',
      '重构文章数据架构，解决模块展开顺序导致的 undefined 错误',
      '优化构建打包策略，提升生产环境加载性能',
    ],
  },
  {
    version: '4.5',
    date: '2026-02-27',
    changes: [
      '新增AI英语助手功能，支持智能问答、语法解析、学习指导',
      '新增英文小视频学习模块，沉浸式英语视频学习',
      '优化大屏手机适配，提升平板和大屏手机使用体验',
      '优化翻译控件显示，点击单词后中英文展示更加自然清晰',
      '新增护眼褐色阅读背景主题',
    ],
  },
  {
    version: '4.1.5',
    date: '2026-02-25',
    changes: [
      '修复阅读背景点击选择BUG，优化背景切换体验',
      '大幅扩展单词中文翻译词库，涵盖1300+常用词汇',
      '优化翻译显示效果，确保中文翻译完整展示',
    ],
  },
  {
    version: '4.1.1',
    date: '2026-02-25',
    changes: [
      '每日推荐改为可折叠形式，点击标题栏展开内容',
      '新增每天一个国家栏目，每日推送英文国家介绍',
      '优化首页布局和信息展示',
    ],
  },
  {
    version: '4.0',
    date: '2026-02-25',
    changes: [
      '新增单词小游戏功能，趣味背单词',
      '新增英语学习方法栏目，整合多种学习技巧',
      '留言板增加打分功能，支持1-5星评价',
      '优化单词翻译显示中文注解，帮助理解记忆',
      '阅读界面支持背景更换（纹理、华丽、自然、夜间等多种主题）',
    ],
  },
  {
    version: '3.7',
    date: '2026-02-24',
    changes: [
      '新增英文书籍下载功能，预留下载端口',
      '升级笔记功能，支持划线标色（黄、绿、蓝、粉、橙五色）',
      '支持对选中文本插入批示和注释',
      '新增书籍页面，可下载经典英文原著',
      '优化高亮笔记显示和管理',
    ],
  },
  {
    version: '3.6',
    date: '2026-02-24',
    changes: [
      '新增笔记功能，支持对文章重点段落进行标记和注释',
      '新增游客留言板，可以留下宝贵意见',
      '优化阅读体验，笔记与文章完美结合',
    ],
  },
  {
    version: '3.5',
    date: '2026-02-23',
    changes: [
      '美化每日推荐，显示更多文章',
      '简化主界面，点击级别直接跳转文章',
      '删除浏览全部文章控件',
      '新增考试试卷集功能',
      '包含小学、初中、高中、大学分类',
      '每类2套试卷，每套30题含答案',
    ],
  },
  {
    version: '3.1',
    date: '2026-02-23',
    changes: [
      '修复手机端点击阅读错误',
      '修复手机端点击设置错误',
      '新增学习打卡功能',
      '累计阅读时长控件优化',
      '打卡统计（本月/本年）',
    ],
  },
  {
    version: '3.0.2',
    date: '2026-02-23',
    changes: [
      '修复语音设置中女性声音测试问题',
      '新增阅读字体设置（字体选择）',
      '新增夜晚阅读模式',
      '补齐版本历史信息',
    ],
  },
  {
    version: '3.0.1',
    date: '2026-02-23',
    changes: [
      '版本历史功能上线',
      '添加软件所有人信息',
    ],
  },
  {
    version: '3.0',
    date: '2026-02-23',
    changes: [
      '新增英语官方课程模块',
      '涵盖小学、初中、高中、大学官方教材',
      '课程阅读进度追踪',
      '课程书签功能',
      '单元导航（上一单元/下一单元）',
    ],
  },
  {
    version: '2.9.1',
    date: '2026-02-23',
    changes: [
      '新增100篇经典文学作品',
      '按难度分类（小学/初中/高中/大学）',
    ],
  },
  {
    version: '2.9',
    date: '2026-02-23',
    changes: [
      '新增文章搜索功能（按名称、作者、难度）',
      '新增浏览历史记录',
      '点击单词可保存到生词本',
      '新增生词本独立标签页',
    ],
  },
  {
    version: '2.6',
    date: '2026-02-23',
    changes: [
      '修复单词测试题目重复问题',
      '修复手机端阅读体验问题',
      '新增阅读时长统计',
      '新增大学语法内容',
      '语法内容支持朗读',
    ],
  },
  {
    version: '2.5',
    date: '2026-02-23',
    changes: [
      '新增高中语法内容',
      '语法分类优化',
      '性能优化和bug修复',
    ],
  },
  {
    version: '2.0',
    date: '2026-02-23',
    changes: [
      '新增语法学习模块',
      '新增单词测试功能',
      'UI界面优化',
      '新增语音设置',
    ],
  },
  {
    version: '1.1',
    date: '2026-02-23',
    changes: [
      '优化单词点击交互',
      '新增文章收藏功能',
      '修复部分机型兼容性问题',
      '增加更多文章内容',
    ],
  },
  {
    version: '1.0',
    date: '2026-02-23',
    changes: [
      '双语文章阅读（小学/初中/高中/大学）',
      '单词点击显示音标和释义',
      '单词点击朗读',
      '单词收藏功能',
      '文章收藏功能',
      '语法学习模块',
      '单词测试模块',
    ],
  },
];

type FlagMap = ReturnType<typeof getAllFeatureFlags>;
type ExperimentAssignment = ReturnType<typeof getAllAssignments>[number];

const SettingsPage: React.FC = () => {
  const { t } = useTranslation();
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [flags, setFlags] = useState<FlagMap>({});
  const [assignments, setAssignments] = useState<ExperimentAssignment[]>([]);
  const [a11yStatus, setA11yStatus] = useState('');
  const { darkMode, toggleDarkMode } = useApp();
  const { toast } = useToast();

  useEffect(() => {
    try {
      initFeatureFlags({ flags: {} });
      setFlags(getAllFeatureFlags());
    } catch (error) {
      console.error('[Settings] Feature flag service unavailable:', error);
      setFlags({});
      toast({ description: t('settings.flagsUnavailable', '功能开关服务不可用，正在显示默认配置'), variant: 'warning' });
    }

    try {
      initExperiments([], 'local');
      setAssignments(getAllAssignments());
    } catch (error) {
      console.error('[Settings] Experiment service unavailable:', error);
      setAssignments([]);
      toast({ description: t('settings.experimentsUnavailable', 'Experiment service unavailable — showing default assignments'), variant: 'warning' });
    }
  }, [t, toast]);

  const handleFlagToggle = (flag: string) => {
    try {
      const next = !isFeatureEnabled(flag);
      setFeatureFlagOverride(flag, next);
      setFlags(getAllFeatureFlags());
    } catch (error) {
      console.error('[Settings] Could not override feature flag:', error);
      toast({
        description: t('settings.flagOverrideFailed', '功能开关更新失败，已保留原状态'),
        variant: 'error',
      });
    }
  };

  const handleAnnounceTest = () => {
    try {
      announce('屏幕阅读器公告测试：无障碍功能运行正常。');
      setA11yStatus('已发送屏幕阅读器公告测试，请留意语音播报');
    } catch (error) {
      console.error('[Settings] Screen reader announcement failed:', error);
      setA11yStatus('屏幕阅读器公告服务不可用');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack title={t('settings.pageTitle', '设置')} />

      <SettingsPanelsBridge />

      <PageContainer width="default">
        <PageHeader
          title={t('settings.pageTitle', '设置')}
          subtitle={t('settings.pageSubtitle', '个性化你的学习体验')}
          icon={<SlidersHorizontal className="w-5 h-5" />}
        />
        {/* 设置中心入口 */}
        <section className="mb-6">
          <div className={`rounded-2xl shadow-sm border overflow-hidden ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className={`px-4 sm:px-6 pt-4 pb-2`}>
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>设置中心</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-px bg-gray-100 dark:bg-gray-700">
              {[
                { to: '/settings/account', icon: User, label: '账户设置', desc: '邮箱/密码' },
                { to: '/settings/appearance', icon: Palette, label: '外观设置', desc: '主题/字号' },
                { to: '/settings/language', icon: Languages, label: '语言设置', desc: '界面语言' },
                { to: '/settings/notifications', icon: Bell, label: '通知设置', desc: '提醒/免打扰' },
                { to: '/settings/data', icon: Shield, label: '数据隐私', desc: '导出/删除' },
                { to: '/settings/apps', icon: Plug, label: '连接应用', desc: '第三方同步' },
                { to: '/settings/help', icon: HelpCircle, label: '帮助中心', desc: 'FAQ/指南' },
                { to: '/data-management', icon: Settings2, label: '数据管理', desc: '备份/导入' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 p-4 transition-colors ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-surface hover:bg-indigo-50'}`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-indigo-900/60 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-medium truncate ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>{item.label}</p>
                      <p className={`text-xs truncate ${darkMode ? 'text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 语音设置 */}
        <section className="mb-6">
          <VoiceSelector />
        </section>

        {/* 夜晚阅读模式 */}
        <section className="mb-6">
          <div className={`rounded-2xl p-4 sm:p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-indigo-400 mr-2" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-500 mr-2" />
                )}
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>夜晚阅读模式</h3>
              </div>
              <Button variant="ghost"
                onClick={toggleDarkMode}
                role="switch"
                aria-checked={darkMode}
                aria-label={t('settings.darkMode', '夜晚阅读模式')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors !px-0 ${
                  darkMode ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-surface transition-transform ${
                    darkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </Button>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
              开启后在阅读时可获得更舒适的夜间阅读体验
            </p>
          </div>
        </section>

        {/* 高级设置 */}
        <section className="mb-6">
          <div className={`rounded-2xl shadow-sm border overflow-hidden ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <Button variant="ghost"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="w-full flex items-center justify-between p-4 sm:p-6"
            >
              <div className="flex items-center">
                <Settings2 className={`w-5 h-5 mr-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>高级设置</h3>
              </div>
              {showAdvanced ? (
                <ChevronUp className={`w-5 h-5 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
              ) : (
                <ChevronDown className={`w-5 h-5 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`} />
              )}
            </Button>

            {showAdvanced && (
              <div className={`px-4 sm:px-6 pb-4 sm:pb-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                {/* 功能开关 */}
                <div className="pt-4">
                  <h4 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>功能开关</h4>
                  {Object.keys(flags).length === 0 ? (
                    <p className={`text-sm py-3 text-center rounded-xl ${darkMode ? 'text-gray-600 dark:text-gray-300 bg-gray-700/50' : 'text-gray-500 bg-gray-50'}`}>
                      暂无可用功能开关
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(flags)
                        .sort(([a], [b]) => a.localeCompare(b))
                        .map(([name, value]) => {
                          const enabled = isFeatureEnabled(name);
                          return (
                            <div
                              key={name}
                              className={`flex items-center justify-between rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            >
                              <div className="min-w-0 pr-3">
                                <p className={`text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{name}</p>
                                <p className={`text-xs truncate ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>当前值：{String(value)}</p>
                              </div>
                              <Button variant="ghost"
                                onClick={() => handleFlagToggle(name)}
                                role="switch"
                                aria-checked={enabled}
                                aria-label={`功能开关 ${name}`}
                                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${enabled ? 'bg-indigo-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}
                              >
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-surface transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                              </Button>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* 实验分组 */}
                <div className="pt-5">
                  <h4 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-700'}`}>实验分组</h4>
                  {assignments.length === 0 ? (
                    <p className={`text-sm py-3 text-center rounded-xl ${darkMode ? 'text-gray-600 dark:text-gray-300 bg-gray-700/50' : 'text-gray-500 bg-gray-50'}`}>
                      暂无实验分组数据
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {assignments.map((item) => (
                        <div
                          key={item.experimentId}
                          className={`rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className={`text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.experimentId}</p>
                            <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full shrink-0">{item.variantId}</span>
                          </div>
                          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                            分配时间：{new Date(item.assignedAt).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 无障碍 */}
        <section className="mb-6">
          <div className={`rounded-2xl p-4 sm:p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center">
              <Accessibility className={`w-5 h-5 mr-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>无障碍</h3>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
              为屏幕阅读器用户提供语音公告支持，可开启高对比度模式提升可读性
            </p>

            <div className="mt-4 space-y-3">
              <div className={`flex items-center justify-between rounded-xl px-3 py-2.5 border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>高对比度模式</span>
                <HighContrastToggle showLabel={false} />
              </div>

              <ScreenReaderToggle />

              <Button variant="ghost"
                onClick={handleAnnounceTest}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white dark:text-white text-sm font-medium px-4 py-2.5 transition-colors"
              >
                <Megaphone className="w-4 h-4" />
                屏幕阅读器公告测试
              </Button>

              {a11yStatus && (
                <p role="status" className={`text-sm text-center ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
                  {a11yStatus}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 应用信息 */}
        <section className="mt-8">
          <div className={`rounded-2xl p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>关于应用</h3>
            <div className="space-y-3">
              <div
                className={`flex justify-between items-center cursor-pointer hover:bg-gray-50 -mx-2 px-2 py-1 rounded-lg ${darkMode ? 'hover:bg-gray-700' : ''}`}
                onClick={() => setShowVersionHistory(true)}
              >
                <span className={darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}>版本</span>
                <div className="flex items-center gap-2">
                  <span className={darkMode ? 'text-white font-medium' : 'text-gray-800 font-medium'}>{APP_VERSION}</span>
                  <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">查看历史</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className={darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}>功能</span>
                <span className={`${darkMode ? 'text-white' : 'text-gray-800'} font-medium text-right`}>双语阅读 + 单词测试 + 官方课程</span>
              </div>
              <div className="flex justify-between items-center">
                <span className={darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}>软件所有人</span>
                <span className={darkMode ? 'text-white font-medium' : 'text-gray-800 font-medium'}>LZ</span>
              </div>
            </div>
          </div>
        </section>

        {/* 使用提示 */}
        <section className="mt-6">
          <div className={`rounded-2xl p-4 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-amber-50 border-amber-100'}`}>
            <h4 className={`font-medium mb-2 flex items-center gap-1.5 ${darkMode ? 'text-white' : 'text-amber-800'}`}>
              <Lightbulb className="w-4 h-4" />{t('settings.tips', '使用提示')}
            </h4>
            <ul className={`text-sm space-y-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-amber-700'}`}>
              <li>• 点击单词可查看音标和释义</li>
              <li>• 点击喇叭图标可朗读文章</li>
              <li>• 单词测试时可设置自动播放读音</li>
              <li>• 在设置中可选择男声/女声</li>
            </ul>
          </div>
        </section>
      </PageContainer>

      {/* 版本历史弹窗 */}
      {showVersionHistory && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className={`rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-surface'}`}>
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>版本历史</h3>
              <Button
                onClick={() => setShowVersionHistory(false)}
                aria-label={t('settings.closeVersionHistory', '关闭版本历史')}
                variant="ghost"
                size="sm"
                className="!px-2"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="overflow-y-auto max-h-[calc(80vh-60px)] p-4">
              <div className="space-y-4">
                {versionHistory.map((item) => (
                  <div key={item.version} className={`p-4 rounded-xl border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>v{item.version}</h4>
                      <span className={`text-xs ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>{item.date}</span>
                    </div>
                    <ul className={`text-sm space-y-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
                      {item.changes.map((change, cIndex) => (
                        <li key={cIndex}>• {change}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
