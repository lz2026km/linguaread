import { PRESET_LABELS, loadPreset, loadTypography } from '../reader/readerSettings';
import { getVoiceSettings } from '../../utils/storage';

export interface ParamRow {
  label: string;
  value: string;
}

/** 只读摘要：把散落在阅读器 / 语音存储里的关键学习参数汇到一处。 */
export function readLearningParams(levelLabel?: string): ParamRow[] {
  let presetLabel = '自定义';
  let fontSize = 18;
  let speechRate = 0.8;

  try {
    presetLabel = PRESET_LABELS[loadPreset()] ?? '自定义';
  } catch {
    // 使用默认值
  }
  try {
    fontSize = loadTypography().fontSize;
  } catch {
    // 使用默认值
  }
  try {
    speechRate = getVoiceSettings().speechRate;
  } catch {
    // 使用默认值
  }

  const rate = Number.isFinite(speechRate) ? speechRate : 0.8;
  const size = Number.isFinite(fontSize) ? fontSize : 18;

  return [
    { label: '学习级别', value: levelLabel || '未设置' },
    { label: '阅读预设', value: presetLabel },
    { label: '正文字号', value: `${size}px` },
    { label: '语音语速', value: `${rate.toFixed(1)}×` },
  ];
}
