/**
 * v7.1.39 参数调优：全应用「默认参数」唯一登记表。
 *
 * 设计原则：
 * 1. 所有面向用户的可调参数集中在此处，并用中文说明取值理由；
 * 2. 兼容旧数据：本地存储缺键、JSON 损坏、类型错误或数值越界时，
 *    读取层回退到这里的新默认值；
 * 3. 用户已经保存过的合法值永远优先，不会被新默认值覆盖；
 * 4. 「参考项」是本工作区不持有的模块（如测验页、搜索服务、目标服务）的
 *    既有默认值，仅在此登记以便统一查阅，不在本文件之外的模块中强行改写。
 */

// ───────────────────────── 阅读排版 ─────────────────────────
/**
 * 长文中英文阅读的推荐排版。字号 18px 兼顾中英文清晰度与单屏字数；
 * 行高 1.8 落在 1.75–1.85 的舒适区间；内容宽度由 720 放宽到 760px，
 * 在 720–780 区间内减少长句换行次数，但不至于让视线移动过远。
 */
export const READER_DEFAULTS = {
  fontSize: 18,
  lineHeight: 1.8,
  letterSpacing: 0,
  contentWidth: 760,
  fontFamily: 'serif',
  theme: 'default',
  /** 全文译文面板字号：由 15 提升到 16，译文阅读更省力。 */
  translationFontSize: 16,
} as const;

/** 排版参数的安全区间，读取旧数据时用于裁剪异常值。 */
export const READER_LIMITS = {
  minFontSize: 14,
  maxFontSize: 32,
  minLineHeight: 1.4,
  maxLineHeight: 2.2,
  maxLetterSpacing: 0.08,
  minContentWidth: 640,
  maxContentWidth: 900,
  minTranslationFontSize: 12,
  maxTranslationFontSize: 24,
} as const;

// ───────────────────────── 语音朗读 ─────────────────────────
/**
 * 朗读默认参数。语速从 1.0 下调到 0.95，略慢于母语速度，更利于长文理解；
 * 音调保持 1.0（自然音色）；声音留空表示自动选择系统可用语音。
 * 睡眠定时默认关闭（0），避免用户未主动设置时意外停止播放。
 * 句循环默认重复 3 次（仅当用户主动开启循环时才生效），比原来的 1 次
 * 更符合跟读/影子练习的使用场景。
 */
export const TTS_DEFAULTS = {
  speed: 0.95,
  pitch: 1,
  voiceURI: '',
  sleepMinutes: 0,
  loopTarget: 3,
} as const;

/** 朗读参数边界，与播放器内部 clamp 保持一致。 */
export const TTS_LIMITS = {
  minSpeed: 0.5,
  maxSpeed: 2,
  minPitch: 0,
  maxPitch: 2,
  maxLoopTarget: 20,
  maxSleepMinutes: 120,
} as const;

/** 睡眠定时可选项（分钟），0 表示关闭。 */
export const SLEEP_TIMER_OPTIONS = [0, 5, 10, 15, 30, 45, 60, 90, 120] as const;

// ───────────────────────── 间隔重复（SRS） ─────────────────────────
/**
 * FSRS 调度参数。目标记忆保留率维持 0.9（业界常用值，过于保守会显著增加复习量）；
 * 最长间隔由 36500 天（100 年，形同没有上限）收紧到 3650 天（10 年），
 * 对正常卡片无感知，但避免极端参数产生无意义超长排期。
 * w 权重沿用 FSRS 官方推荐值，不做臆测性调整。
 */
export const SRS_DEFAULTS = {
  requestRetention: 0.9,
  maximumInterval: 3650,
  w: [
    0.4072, 1.1829, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234,
    1.533, 0.0867, 0.7233, 1.6698, 0.1344, 1.0148, 2.0271, 0.0963,
    0.9098, 2.4667, 0.0898, 2.3987,
  ],
  /** 单次取出的复习卡数量：20 → 15，降低一次学习的心理负担。 */
  reviewBatchSize: 15,
  /** 每日新卡上限：20 → 15，给复习留出余量。 */
  dailyNewCards: 15,
  /** 每日复习上限：100 → 80，保守下调，避免堆积后一次性爆量。 */
  dailyReviews: 80,
  /** 连续答错 8 次 → 6 次即标记为「生卡」并挂起，减少无效重复。 */
  leechThreshold: 6,
} as const;

// ───────────────────── 学习 / 检索（参考登记） ─────────────────────
/**
 * 以下默认值由其他模块持有（本工作区不修改这些模块），在此统一登记，
 * 方便设置页展示与后续跨模块对齐。数值保持现有行为，未做激进调整。
 */
export const LEARNING_REFERENCE_DEFAULTS = {
  /** 每日学习目标（分钟）：入学测评与每日计划服务的既有默认值。 */
  dailyGoalMinutes: 15,
  /** 每日学习目标（词数）：目标服务的「每日 10 词」默认目标。 */
  dailyGoalWords: 10,
  /** 测验默认题量：测验页既有默认值。 */
  quizBatchSize: 20,
  /** 考试题库分页大小：备考页既有默认值。 */
  examPageSize: 20,
  /** 搜索默认结果数：高级搜索 hook / 搜索后端既有默认值。 */
  searchResultLimit: 20,
  /** 联想词缓存 3 分钟。 */
  suggestionCacheTtlMs: 3 * 60 * 1000,
  /** 搜索索引缓存 10 分钟。 */
  indexCacheTtlMs: 10 * 60 * 1000,
  /** 查询结果缓存 1 分钟。 */
  queryCacheTtlMs: 60 * 1000,
  /** 语料缓存 5 分钟。 */
  corpusCacheTtlMs: 5 * 60 * 1000,
  /** API 响应缓存 5 分钟。 */
  apiCacheTtlMs: 5 * 60 * 1000,
} as const;

// ─────────────────── 全局语音（参考登记） ───────────────────
/**
 * 设置页「语音设置」使用的是另一套独立语音配置（utils/storage/voice.ts），
 * 与阅读器朗读钩子不是同一份数据。此处登记其既有默认值，避免日后混淆。
 */
export const VOICE_REFERENCE_DEFAULTS = {
  speechRate: 0.8,
  voiceGender: 'female',
  autoPlayInQuiz: true,
} as const;

// ───────────────────────── 存储 ─────────────────────────
/** 存储结构版本；缺失时按该版本处理，不覆盖用户已有数据。 */
export const STORAGE_VERSION = 7;
