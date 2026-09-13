import { VoiceSettings } from '../../types';

// Storage Keys
const VOICE_SETTINGS_KEY = 'linguaread_voice_settings';

// ========== 语音设置相关 ==========

// 默认语音设置
export const defaultVoiceSettings: VoiceSettings = {
  voiceGender: 'female',
  voiceURI: '',
  speechRate: 0.8,
  autoPlayInQuiz: true,
};

// 获取语音设置
export const getVoiceSettings = (): VoiceSettings => {
  try {
    const data = localStorage.getItem(VOICE_SETTINGS_KEY);
    return data ? { ...defaultVoiceSettings, ...JSON.parse(data) } : defaultVoiceSettings;
  } catch (error) {
    console.error('Error getting voice settings:', error);
    return defaultVoiceSettings;
  }
};

// 保存语音设置
export const saveVoiceSettings = (settings: VoiceSettings): void => {
  try {
    localStorage.setItem(VOICE_SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving voice settings:', error);
  }
};
