import { useState, useEffect, useCallback } from 'react';
import { VoiceOption } from '../types';
import { getVoiceSettings, saveVoiceSettings, defaultVoiceSettings } from '../utils/storage';
import { cancelScheduledSpeech, speakTextDirect } from '../services/ttsKaraoke';

/** 根据语音名称判断性别（精确匹配避免子串误匹配，如 "female" 包含 "male"） */
function detectGender(name: string): 'male' | 'female' {
  const lower = name.toLowerCase();
  const words = lower.split(/\s+/);
  const maleKeywords = ['male', 'man', 'david', 'james', 'john', 'mark', 'steve', 'daniel', 'richard', 'george', 'michael'];
  const femaleKeywords = ['female', 'woman', 'susan', 'jenny', 'emily', 'samantha', 'victoria', 'zira', 'hazel', 'aria', 'sara'];
  if (words.some((w) => maleKeywords.includes(w)) || lower.includes(' male') || lower.includes('_male')) {
    return 'male';
  }
  if (words.some((w) => femaleKeywords.includes(w)) || lower.includes(' female') || lower.includes('_female')) {
    return 'female';
  }
  return 'female';
}

export const useSpeechSynthesis = () => {
  const [availableVoices, setAvailableVoices] = useState<VoiceOption[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceSettings, setVoiceSettings] = useState(defaultVoiceSettings);
  const [error, setError] = useState('');
  const [isSupported, setIsSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );

  // 加载语音列表（含 voiceschanged 事件与有界轮询，兼容延迟暴露语音的浏览器）
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const loadVoices = () => {
      const voiceList = window.speechSynthesis.getVoices();
      const englishVoices: VoiceOption[] = voiceList
        .filter((v) => v.lang.startsWith('en'))
        .map((v) => ({
          name: v.name,
          voiceURI: v.voiceURI,
          gender: detectGender(v.name),
          lang: v.lang,
        }));
      setAvailableVoices(englishVoices);
      return englishVoices.length;
    };

    let attempts = 0;
    let poll: number | null = null;
    if (loadVoices() === 0) {
      poll = window.setInterval(() => {
        attempts += 1;
        if (loadVoices() > 0 || attempts >= 12) {
          if (poll) window.clearInterval(poll);
          poll = null;
        }
      }, 250);
    }

    const handleVoicesChanged = () => {
      setIsSupported(true);
      loadVoices();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
    if (window.speechSynthesis.onvoiceschanged === undefined || window.speechSynthesis.onvoiceschanged === null) {
      window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
    }

    // 已保存的设置
    setVoiceSettings(getVoiceSettings());

    return () => {
      if (poll) window.clearInterval(poll);
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
      if (window.speechSynthesis.onvoiceschanged === handleVoicesChanged) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // 某些浏览器只在用户交互后才暴露 speechSynthesis，做有界探测
  useEffect(() => {
    const hasSpeechAPI = () =>
      typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined';
    if (hasSpeechAPI()) return;
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (hasSpeechAPI()) setIsSupported(true);
      if (attempts >= 12) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, []);

  // 卸载时取消待播放的语音，避免离开页面后仍然出声
  useEffect(() => () => cancelScheduledSpeech(), []);

  // 播放语音：cancel → resume → 下一任务再 speak，避免 Chrome 吞掉语音
  const speak = useCallback(
    (text: string, onEnd?: () => void) => {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        const message = '当前浏览器不支持语音合成';
        setError(message);
        console.warn(message);
        onEnd?.();
        return;
      }

      // 每次播放都实时读取语音列表，避免 voices 状态滞后
      const allVoices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
      let selectedURI = '';
      if (voiceSettings.voiceURI) {
        // 用户明确选择的语音；若该语音已不存在则回退到默认英文语音
        const selected = allVoices.find((v) => v.voiceURI === voiceSettings.voiceURI);
        selectedURI = selected?.voiceURI ?? allVoices[0]?.voiceURI ?? '';
      } else {
        const targetGender = voiceSettings.voiceGender;
        const matched = allVoices.find((v) => detectGender(v.name) === targetGender);
        selectedURI = (matched ?? allVoices[0])?.voiceURI ?? '';
      }

      setError('');
      const ok = speakTextDirect(text, {
        lang: 'en-US',
        rate: voiceSettings.speechRate,
        voiceURI: selectedURI,
        onStart: () => {
          setIsSpeaking(true);
          setError('');
        },
        onEnd: () => {
          setIsSpeaking(false);
          onEnd?.();
        },
        onError: (reason) => {
          setIsSpeaking(false);
          if (reason !== 'canceled' && reason !== 'interrupted') {
            setError('朗读失败，请检查设备音量或稍后重试');
          }
          onEnd?.();
        },
      });
      if (!ok) {
        setError('当前浏览器不支持语音合成');
        onEnd?.();
      }
    },
    [voiceSettings]
  );

  // 停止播放（同时取消排队中但尚未发声的语音）
  const stop = useCallback(() => {
    cancelScheduledSpeech();
    setIsSpeaking(false);
  }, []);

  // 更新语音设置
  const updateVoiceSettings = useCallback(
    (newSettings: Partial<typeof voiceSettings>) => {
      const updated = { ...voiceSettings, ...newSettings };
      setVoiceSettings(updated);
      saveVoiceSettings(updated);
    },
    [voiceSettings]
  );

  return {
    voices: availableVoices,
    isSpeaking,
    speak,
    stop,
    voiceSettings,
    updateVoiceSettings,
    error,
    isSupported,
  };
};
