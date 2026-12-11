import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useState } from 'react';
import { Mic, AudioLines, Gauge } from 'lucide-react';
import Header from '../components/Header';
import PronunciationCard from '../components/speech/PronunciationCard';
import {
  scorePronunciation,
  compareTexts,
  isSpeechRecognitionSupported,
  isAudioRecordingSupported,
  getSupportedLanguages,
  type PronunciationScore,
} from '../services/speech/index';

const PRACTICE_ITEMS = [
  { word: 'pronunciation', phonetic: '/prəˌnʌnsiˈeɪʃən/', definition: '发音', example: 'Practice improves your pronunciation.' },
  { word: 'conversation', phonetic: '/ˌkɒnvəˈseɪʃən/', definition: '对话', example: 'We had a long conversation about culture.' },
  { word: 'opportunity', phonetic: '/ˌɒpəˈtjuːnəti/', definition: '机会', example: 'This is a great opportunity to learn.' },
];

const SpeechLabPage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [analysis, setAnalysis] = useState<PronunciationScore | null>(null);
  const item = PRACTICE_ITEMS[index];

  const analyze = () => {
    if (!transcript.trim()) return;
    setAnalysis(scorePronunciation(item.word, transcript));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="语音实验室" />
      <PageContainer width="default" className="space-y-5">
        <PageHeader title="语音实验室" subtitle={`语音识别 ${isSpeechRecognitionSupported() ? '可用' : '不可用'} ·
              录音 ${isAudioRecordingSupported() ? '可用' : '不可用'} ·
              支持语言 ${getSupportedLanguages().length} 种`} icon={<Mic className="w-5 h-5 text-indigo-600" />} />

        <p className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          估算评分：分数由语音识别转写文本与本地目标文本比对得出，不是声学发音评测；录音不上传
        </p>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white mb-3">
            <AudioLines className="w-4 h-4 text-violet-500" />跟读练习
          </h2>
          <PronunciationCard
            word={item.word}
            phonetic={item.phonetic}
            definition={item.definition}
            example={item.example}
            onNext={() => {
              setIndex(i => (i + 1) % PRACTICE_ITEMS.length);
              setAnalysis(null);
              setTranscript('');
            }}
          />
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-white mb-3">
            <Gauge className="w-4 h-4 text-emerald-500" />发音分析
          </h2>
          <input value={transcript} onChange={e => setTranscript(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') analyze(); }}
            placeholder="输入你识别到的语音文本（或用上方录音）…"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          <Button variant="ghost" size="sm" onClick={analyze} disabled={!transcript.trim()}
            className="mt-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm disabled:opacity-50">
            分析发音
          </Button>
          {analysis && (
            <div className="mt-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-3 text-sm">
              <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                综合得分 {analysis.overall} · {analysis.feedback}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                字符准确率 {analysis.characterAccuracy}% · 单词准确率 {analysis.wordAccuracy}% ·
                文本相似度 {compareTexts(item.word, transcript).similarity}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                流利度为默认值（没有逐词时间戳时按 80 计）；全部指标仅反映转写文本，不代表真实发音质量。
              </p>
            </div>
          )}
        </section>
      </PageContainer>
    </div>
  );
};

export default SpeechLabPage;
