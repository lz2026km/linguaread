import { beforeEach, describe, expect, it } from 'vitest';
import {
  effectiveSleepMinutes,
  getEffectiveParameters,
  PARAMS_RESET_EVENT,
  resetAllParameters,
  type EffectiveParameter,
} from '../learningParams';
import { READER_DEFAULTS, SRS_DEFAULTS, TTS_DEFAULTS } from '../../../constants/defaults';

function findRow(rows: EffectiveParameter[], key: string): EffectiveParameter {
  const row = rows.find((item) => item.key === key);
  if (!row) throw new Error(`缺少参数行：${key}`);
  return row;
}

describe('settings/learningParams', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('空存储时全部显示推荐默认值，且没有「已自定义」标记', () => {
    const rows = getEffectiveParameters();
    expect(rows.length).toBeGreaterThan(15);
    expect(rows.every((row) => !row.customized)).toBe(true);
    expect(findRow(rows, 'fontSize').value).toBe(`${READER_DEFAULTS.fontSize} px`);
    expect(findRow(rows, 'contentWidth').value).toBe(`${READER_DEFAULTS.contentWidth} px`);
    expect(findRow(rows, 'translationFontSize').value).toBe(`${READER_DEFAULTS.translationFontSize} px`);
    expect(findRow(rows, 'ttsSpeed').value).toBe(`${TTS_DEFAULTS.speed.toFixed(2)}×`);
    expect(findRow(rows, 'loopTarget').value).toBe(`${TTS_DEFAULTS.loopTarget} 次`);
    expect(findRow(rows, 'sleepTimer').value).toBe('0 分钟');
    expect(findRow(rows, 'dailyNewCards').value).toBe(`${SRS_DEFAULTS.dailyNewCards} 张`);
    expect(findRow(rows, 'dailyReviews').value).toBe(`${SRS_DEFAULTS.dailyReviews} 张`);
  });

  it('用户已保存的值优先，并标记为已自定义', () => {
    localStorage.setItem('linguaread_reader_font_size', '21');
    localStorage.setItem('linguaread_reader_content_width', '700');
    localStorage.setItem('linguaread_reader_tts', JSON.stringify({ speed: 1.2, pitch: 0.9, voiceURI: 'voice-a' }));
    localStorage.setItem(
      'linguaread_reader_tts_extras',
      JSON.stringify({ sleepEndsAt: null, loopTarget: 5 })
    );
    localStorage.setItem(
      'linguaread_unified_srs_limits_v1',
      JSON.stringify({ newCards: 9, reviews: 55 })
    );

    const rows = getEffectiveParameters();
    expect(findRow(rows, 'fontSize').value).toBe('21 px');
    expect(findRow(rows, 'fontSize').customized).toBe(true);
    expect(findRow(rows, 'contentWidth').value).toBe('700 px');
    expect(findRow(rows, 'ttsSpeed').value).toBe('1.20×');
    expect(findRow(rows, 'ttsPitch').value).toBe('0.90');
    expect(findRow(rows, 'ttsVoice').value).toBe('已指定语音');
    expect(findRow(rows, 'loopTarget').value).toBe('5 次');
    expect(findRow(rows, 'dailyNewCards').value).toBe('9 张');
    expect(findRow(rows, 'dailyReviews').value).toBe('55 张');
  });

  it('损坏的 JSON 与非法数值回退到默认值', () => {
    localStorage.setItem('linguaread_reader_tts', '{not-json');
    localStorage.setItem('linguaread_reader_tts_extras', JSON.stringify({ loopTarget: 'many' }));
    localStorage.setItem('linguaread_unified_srs_limits_v1', '{broken');

    const rows = getEffectiveParameters();
    expect(findRow(rows, 'ttsSpeed').value).toBe(`${TTS_DEFAULTS.speed.toFixed(2)}×`);
    expect(findRow(rows, 'ttsPitch').value).toBe(`${TTS_DEFAULTS.pitch.toFixed(2)}`);
    expect(findRow(rows, 'ttsVoice').value).toBe('自动选择');
    expect(findRow(rows, 'loopTarget').value).toBe(`${TTS_DEFAULTS.loopTarget} 次`);
    expect(findRow(rows, 'dailyNewCards').value).toBe(`${SRS_DEFAULTS.dailyNewCards} 张`);
  });

  it('睡眠定时按截止时间换算，过期或非法值视为关闭', () => {
    const now = 1_000_000;
    expect(effectiveSleepMinutes(null, now)).toBe(0);
    expect(effectiveSleepMinutes('30', now)).toBe(0);
    expect(effectiveSleepMinutes(now + 30 * 60_000, now)).toBe(30);
    expect(effectiveSleepMinutes(now - 60_000, now)).toBe(0);
    expect(effectiveSleepMinutes(now + 999 * 60_000, now)).toBe(120);
  });

  it('恢复默认值覆盖参数但不删除用户数据，并派发事件', () => {
    localStorage.setItem('linguaread_reader_font_size', '30');
    localStorage.setItem('linguaread_reader_tts', JSON.stringify({ speed: 2, pitch: 2, voiceURI: 'x' }));
    localStorage.setItem('linguaread_unified_srs_limits_v1', JSON.stringify({ newCards: 99, reviews: 300 }));
    const userData = JSON.stringify([{ id: 'card-1', word: 'persist' }]);
    localStorage.setItem('linguaread_srs_cards', userData);

    const events: string[] = [];
    const onReset = () => events.push(PARAMS_RESET_EVENT);
    window.addEventListener(PARAMS_RESET_EVENT, onReset);

    resetAllParameters();

    window.removeEventListener(PARAMS_RESET_EVENT, onReset);
    expect(events).toEqual([PARAMS_RESET_EVENT]);
    expect(localStorage.getItem('linguaread_srs_cards')).toBe(userData);
    expect(getEffectiveParameters().every((row) => !row.customized)).toBe(true);
    expect(findRow(getEffectiveParameters(), 'ttsSpeed').value).toBe('0.95×');
  });
});
