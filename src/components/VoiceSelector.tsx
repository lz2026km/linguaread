import React from 'react';
import { Volume2, User, Settings } from 'lucide-react';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import Button from './ui/Button';


interface VoiceSelectorProps {
  onTestVoice?: () => void;
}

const VoiceSelector: React.FC<VoiceSelectorProps> = ({ onTestVoice }) => {
  const { voices, voiceSettings, updateVoiceSettings, speak, error: ttsError } = useSpeechSynthesis();

  // 测试当前选择的语音
  const handleTestVoice = () => {
    speak('Hello, this is a test.', onTestVoice);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-6 shadow-e1 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center mb-4">
        <Volume2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-2" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">语音设置</h3>
      </div>

      {/* 语音性别选择 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
          <User className="w-4 h-4 inline mr-1" />
          语音类型
        </label>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline"
            onClick={() => updateVoiceSettings({ voiceGender: 'female' })}
            aria-pressed={voiceSettings.voiceGender === 'female'}
            className={`p-3 rounded-control border-2 transition-all flex items-center justify-center space-x-2 ${
              voiceSettings.voiceGender === 'female'
                ? 'border-pink-500 bg-pink-50 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300'
                : 'border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500'
            }`}
          >
            <span className="text-2xl" aria-hidden="true">👩</span>
            <span className="font-medium">女声</span>
          </Button>
          <Button variant="outline"
            onClick={() => updateVoiceSettings({ voiceGender: 'male' })}
            aria-pressed={voiceSettings.voiceGender === 'male'}
            className={`p-3 rounded-control border-2 transition-all flex items-center justify-center space-x-2 ${
              voiceSettings.voiceGender === 'male'
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                : 'border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500'
            }`}
          >
            <span className="text-2xl" aria-hidden="true">👨</span>
            <span className="font-medium">男声</span>
          </Button>
        </div>
      </div>

      {/* 语音选择 */}
      {voices.length > 0 && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2" htmlFor="voice-select">
            <Settings className="w-4 h-4 inline mr-1" />
            选择具体语音
          </label>
          <select
            id="voice-select"
            value={voiceSettings.voiceURI}
            onChange={(e) => updateVoiceSettings({ voiceURI: e.target.value })}
            className="w-full p-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-control focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">默认</option>
            {voices
              .filter(v => v.gender === voiceSettings.voiceGender)
              .map((voice) => (
                <option key={voice.voiceURI} value={voice.voiceURI}>
                  {voice.name} ({voice.lang})
                </option>
              ))}
          </select>
        </div>
      )}

      {/* 朗读速度 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2" htmlFor="voice-rate">
          朗读速度: {voiceSettings.speechRate.toFixed(1)}x
        </label>
        <input
          id="voice-rate"
          type="range"
          min="0.5"
          max="1.5"
          step="0.1"
          value={voiceSettings.speechRate}
          onChange={(e) => updateVoiceSettings({ speechRate: parseFloat(e.target.value) })}
          className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-text-muted mt-1">
          <span>慢</span>
          <span>正常</span>
          <span>快</span>
        </div>
      </div>

      {/* 测试按钮 */}
      <Button variant="ghost"
        onClick={handleTestVoice}
        className="w-full py-2.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 rounded-control font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/60 transition-all flex items-center justify-center space-x-2"
      >
        <Volume2 className="w-4 h-4" aria-hidden="true" />
        <span>测试语音</span>
      </Button>
      {ttsError && (
        <p role="status" className="mt-2 text-xs text-amber-600 dark:text-amber-400">{ttsError}</p>
      )}

      {/* 测试时自动播放 */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-gray-700 dark:text-gray-200">测试时自动播放读音</span>
        <Button variant="ghost"
          onClick={() => updateVoiceSettings({ autoPlayInQuiz: !voiceSettings.autoPlayInQuiz })}
          role="switch"
          aria-checked={voiceSettings.autoPlayInQuiz}
          aria-label="测试时自动播放读音"
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            voiceSettings.autoPlayInQuiz ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              voiceSettings.autoPlayInQuiz ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </Button>
      </div>
    </div>
  );
};

export default VoiceSelector;
