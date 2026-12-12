/**
 * 「学习参数」设置面板的数据源。
 * 汇总当前真正生效的参数值（用户已保存值优先，缺键/损坏回退到新默认值），
 * 并提供一次性恢复推荐默认值的操作。
 */
import {
  DEFAULT_TYPOGRAPHY,
  FONT_OPTIONS,
  loadTranslationFontSize,
  loadTypography,
  savePreset,
  saveTranslationFontSize,
  saveTypography,
} from '../../components/reader/readerSettings';
import {
  READER_DEFAULTS,
  SRS_DEFAULTS,
  TTS_DEFAULTS,
  TTS_LIMITS,
} from '../../constants/defaults';
import { DEFAULT_PARAMETERS } from '../../services/srs/fsrs';
import { LEECH_THRESHOLD, getDailyLimits, setDailyLimits } from '../../services/srs/unifiedDeck';
import { getObjectSetting, removeStorageItem, setStorageItem } from '../../utils/storageHelpers';

export type ParameterGroup = '阅读排版' | '语音朗读' | '复习计划';

export const PARAMETER_GROUPS: ParameterGroup[] = ['阅读排版', '语音朗读', '复习计划'];

export interface EffectiveParameter {
  key: string;
  group: ParameterGroup;
  label: string;
  /** 当前实际生效值（已格式化为可展示文本）。 */
  value: string;
  /** 推荐默认值（同样格式化）。 */
  defaultValue: string;
  /** 用户是否改过该项。 */
  customized: boolean;
}

/** 参数恢复后派发此事件，便于同页其他组件刷新展示。 */
export const PARAMS_RESET_EVENT = 'linguaread:params-reset';

const THEME_LABELS: Record<string, string> = {
  default: '默认',
  warm: '温暖',
  cool: '清爽',
  nature: '自然',
  elegant: '优雅',
  luxury: '华丽',
  dark: '夜间模式',
  sepia: '护眼',
  'high-contrast': '高对比度',
};

interface StoredTtsSettings {
  speed?: unknown;
  voiceURI?: unknown;
  pitch?: unknown;
}

interface StoredTtsExtras {
  sleepEndsAt?: unknown;
  loopSentenceIndex?: unknown;
  loopTarget?: unknown;
  rangeStart?: unknown;
  rangeEnd?: unknown;
}

function finiteNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

/** 从持久化的截止时间换算出仍在倒计时的睡眠定时分钟数。 */
export function effectiveSleepMinutes(deadline: unknown, now: number = Date.now()): number {
  if (typeof deadline !== 'number' || !Number.isFinite(deadline)) {
    return TTS_DEFAULTS.sleepMinutes;
  }
  const remaining = Math.ceil((deadline - now) / 60_000);
  if (remaining <= 0) return TTS_DEFAULTS.sleepMinutes;
  return Math.min(remaining, TTS_LIMITS.maxSleepMinutes);
}

function makeRow(
  key: string,
  group: ParameterGroup,
  label: string,
  value: string,
  defaultValue: string
): EffectiveParameter {
  return { key, group, label, value, defaultValue, customized: value !== defaultValue };
}

/**
 * 读取全部当前生效值。读取过程不会写入 localStorage，
 * 因此不会破坏用户已有数据。
 */
export function getEffectiveParameters(): EffectiveParameter[] {
  const typography = loadTypography();
  const translationFontSize = loadTranslationFontSize();
  const tts = getObjectSetting<StoredTtsSettings>('reader_tts', {});
  const extras = getObjectSetting<StoredTtsExtras>('reader_tts_extras', {});
  const limits = getDailyLimits();

  const speed = finiteNumber(tts.speed, TTS_DEFAULTS.speed);
  const pitch = finiteNumber(tts.pitch, TTS_DEFAULTS.pitch);
  const voiceURI = typeof tts.voiceURI === 'string' ? tts.voiceURI : TTS_DEFAULTS.voiceURI;
  const loopTarget = finiteNumber(extras.loopTarget, TTS_DEFAULTS.loopTarget);
  const sleepMinutes = effectiveSleepMinutes(extras.sleepEndsAt);

  const fontName =
    FONT_OPTIONS.find((option) => option.id === typography.fontFamily)?.name ?? '自定义字体';
  const themeName = THEME_LABELS[typography.theme] ?? typography.theme;

  return [
    makeRow('fontSize', '阅读排版', '正文字号', `${typography.fontSize} px`, `${READER_DEFAULTS.fontSize} px`),
    makeRow('lineHeight', '阅读排版', '行高', `${typography.lineHeight.toFixed(2)} 倍`, `${READER_DEFAULTS.lineHeight.toFixed(2)} 倍`),
    makeRow('letterSpacing', '阅读排版', '字间距', `${typography.letterSpacing.toFixed(2)} em`, `${READER_DEFAULTS.letterSpacing.toFixed(2)} em`),
    makeRow('contentWidth', '阅读排版', '内容宽度', `${typography.contentWidth} px`, `${READER_DEFAULTS.contentWidth} px`),
    makeRow('fontFamily', '阅读排版', '正文字体', fontName, FONT_OPTIONS.find((option) => option.id === READER_DEFAULTS.fontFamily)?.name ?? '衬线体'),
    makeRow('theme', '阅读排版', '阅读主题', themeName, THEME_LABELS[READER_DEFAULTS.theme] ?? '默认'),
    makeRow('translationFontSize', '阅读排版', '译文栏字号', `${translationFontSize} px`, `${READER_DEFAULTS.translationFontSize} px`),

    makeRow('ttsSpeed', '语音朗读', '朗读语速', `${speed.toFixed(2)}×`, `${TTS_DEFAULTS.speed.toFixed(2)}×`),
    makeRow('ttsPitch', '语音朗读', '朗读音调', `${pitch.toFixed(2)}`, `${TTS_DEFAULTS.pitch.toFixed(2)}`),
    makeRow('ttsVoice', '语音朗读', '朗读语音', voiceURI ? '已指定语音' : '自动选择', '自动选择'),
    makeRow('loopTarget', '语音朗读', '单句循环', `${loopTarget} 次`, `${TTS_DEFAULTS.loopTarget} 次`),
    makeRow('sleepTimer', '语音朗读', '睡眠定时', `${sleepMinutes} 分钟`, `${TTS_DEFAULTS.sleepMinutes} 分钟`),

    makeRow('dailyNewCards', '复习计划', '每日新卡', `${limits.newCards} 张`, `${SRS_DEFAULTS.dailyNewCards} 张`),
    makeRow('dailyReviews', '复习计划', '每日复习', `${limits.reviews} 张`, `${SRS_DEFAULTS.dailyReviews} 张`),
    makeRow('reviewBatchSize', '复习计划', '单次复习量', `${SRS_DEFAULTS.reviewBatchSize} 张`, `${SRS_DEFAULTS.reviewBatchSize} 张`),
    makeRow('retention', '复习计划', '目标记忆率', `${Math.round(DEFAULT_PARAMETERS.requestRetention * 100)}%`, `${Math.round(SRS_DEFAULTS.requestRetention * 100)}%`),
    makeRow('maximumInterval', '复习计划', '最长间隔', `${SRS_DEFAULTS.maximumInterval} 天`, `${SRS_DEFAULTS.maximumInterval} 天`),
    makeRow('leechThreshold', '复习计划', '生卡挂起阈值', `${LEECH_THRESHOLD} 次`, `${SRS_DEFAULTS.leechThreshold} 次`),
  ];
}

/**
 * 恢复所有可重置参数为推荐默认值。
 * 只改参数键，不删除卡片、收藏、历史等用户数据。
 */
export function resetAllParameters(): void {
  saveTypography(DEFAULT_TYPOGRAPHY);
  saveTranslationFontSize(READER_DEFAULTS.translationFontSize);
  savePreset('custom');

  // 旧版独立键清理：granular 键已写入，旧键不会再被读取。
  removeStorageItem('font_size');
  removeStorageItem('font_family');
  removeStorageItem('background_theme');

  setStorageItem('reader_tts', {
    speed: TTS_DEFAULTS.speed,
    voiceURI: TTS_DEFAULTS.voiceURI,
    pitch: TTS_DEFAULTS.pitch,
  });
  setStorageItem('reader_tts_extras', {
    sleepEndsAt: null,
    loopSentenceIndex: null,
    loopTarget: TTS_DEFAULTS.loopTarget,
    rangeStart: null,
    rangeEnd: null,
  });

  setDailyLimits({
    newCards: SRS_DEFAULTS.dailyNewCards,
    reviews: SRS_DEFAULTS.dailyReviews,
  });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(PARAMS_RESET_EVENT));
  }
}
