import { beforeEach, describe, expect, it } from 'vitest';
import {
  getNumberSetting,
  getObjectSetting,
  getStorageItem,
  getStorageVersion,
  setStorageItem,
} from '../storageHelpers';

describe('storageHelpers 参数读取', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('数值参数：缺键、损坏、NaN、类型错误回退，合法值（含 0）保留', () => {
    expect(getNumberSetting('reader_font_size', 18)).toBe(18);

    localStorage.setItem('linguaread_reader_font_size', '{bad');
    expect(getNumberSetting('reader_font_size', 18)).toBe(18);

    localStorage.setItem('linguaread_reader_font_size', 'NaN');
    expect(getNumberSetting('reader_font_size', 18)).toBe(18);

    localStorage.setItem('linguaread_reader_font_size', '"twenty"');
    expect(getNumberSetting('reader_font_size', 18)).toBe(18);

    localStorage.setItem('linguaread_reader_font_size', '22');
    expect(getNumberSetting('reader_font_size', 18)).toBe(22);

    localStorage.setItem('linguaread_reader_font_size', '0');
    expect(getNumberSetting('reader_font_size', 18)).toBe(0);
  });

  it('对象参数：缺键、数组、损坏回退，合法对象保留', () => {
    expect(getObjectSetting('reader_tts', { speed: 0.95 })).toEqual({ speed: 0.95 });

    localStorage.setItem('linguaread_reader_tts', '[1,2]');
    expect(getObjectSetting('reader_tts', { speed: 0.95 })).toEqual({ speed: 0.95 });

    localStorage.setItem('linguaread_reader_tts', '{oops');
    expect(getObjectSetting('reader_tts', { speed: 0.95 })).toEqual({ speed: 0.95 });

    setStorageItem('reader_tts', { speed: 1.1, pitch: 0.8 });
    expect(getObjectSetting<{ speed: number; pitch: number }>('reader_tts', { speed: 0.95, pitch: 1 })).toEqual({
      speed: 1.1,
      pitch: 0.8,
    });
  });

  it('存储版本来自统一登记表且用户已保存版本优先', () => {
    expect(getStorageVersion()).toBe(7);
    localStorage.setItem('linguaread_storage_version', '5');
    expect(getStorageVersion()).toBe(5);
    expect(getStorageItem('storage_version', 7)).toBe(5);
  });
});
