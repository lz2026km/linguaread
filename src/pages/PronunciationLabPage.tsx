import { useTranslation } from 'react-i18next';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Target, TrendingUp, Mic, Square } from 'lucide-react';
import Header from '../components/Header';
import PageHeader from '../components/ui/PageHeader';
import PageContainer from '../components/ui/PageContainer';
import PronunciationLab from '../components/ui/PronunciationLab';
import { useApp } from '../context/useApp';
import {
  SpeechRecognitionService,
  isSpeechRecognitionSupported,
} from '../services/speech/speechRecognition';
import {
  scorePronunciation,
  type PronunciationScore,
} from '../services/speech/pronunciationScorer';
import { getPronunciationStats, trackPronunciation } from '../services/audio/audioAnalytics';
import Button from '../components/ui/Button';
import {
  minimalPairs,
  wordStressItems,
  sentenceStressItems,
  connectedSpeechItems,
  type MinimalPair,
  type WordStressItem,
  type SentenceStressItem,
  type ConnectedSpeechItem,
} from '../data/pronunciation';

function speakText(text: string, rate = 0.9): void {
  if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

interface ShadowingScorePanelProps {
  words: string[];
  darkMode: boolean;
}

const ShadowingScorePanel: React.FC<ShadowingScorePanelProps> = ({ words, darkMode }) => {
  const [targetWord, setTargetWord] = useState(words[0] ?? '');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [score, setScore] = useState<PronunciationScore | null>(null);
  const [error, setError] = useState('');
  const [supported] = useState<boolean>(() => {
    try {
      return 'webkitSpeechRecognition' in window || isSpeechRecognitionSupported();
    } catch {
      return false;
    }
  });
  const [stats, setStats] = useState<{ totalAttempts: number; averageScore: number; uniqueWords: number }>(() => {
    try {
      return getPronunciationStats();
    } catch {
      return { totalAttempts: 0, averageScore: 0, uniqueWords: 0 };
    }
  });
  const recognitionRef = useRef<SpeechRecognitionService | null>(null);

  useEffect(() => {
    if (!words.includes(targetWord)) {
      setTargetWord(words[0] ?? '');
    }
  }, [words, targetWord]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!transcript) return;
    try {
      const result = scorePronunciation(targetWord, transcript);
      setScore(result);
      try {
        trackPronunciation(targetWord, result.overall);
        setStats(getPronunciationStats());
      } catch (trackError) {
        console.error('Error tracking pronunciation:', trackError);
      }
    } catch (scoreError) {
      console.error('Error scoring pronunciation:', scoreError);
    }
  }, [transcript, targetWord]);

  const handleToggleRecording = () => {
    if (!supported) return;
    if (isRecording) {
      try {
        recognitionRef.current?.stop();
      } catch (stopError) {
        console.error('Error stopping speech recognition:', stopError);
      }
      setIsRecording(false);
      return;
    }
    setTranscript('');
    setScore(null);
    setError('');
    try {
      const service = new SpeechRecognitionService({
        language: 'en-US',
        continuous: false,
        interimResults: true,
        onResult: (result) => {
          if (result.isFinal && result.transcript.trim()) {
            setTranscript(result.transcript);
          }
        },
        onError: (err) => {
          setError(err.message);
          setIsRecording(false);
        },
        onEnd: () => setIsRecording(false),
      });
      recognitionRef.current = service;
      if (service.start()) {
        setIsRecording(true);
      } else {
        setError('无法启动语音识别，请检查麦克风权限。');
      }
    } catch (startError) {
      console.error('Error starting speech recognition:', startError);
      setError('语音识别启动失败，请稍后重试。');
      setIsRecording(false);
    }
  };

  const metrics = score
    ? [
        { label: '准确度', value: score.characterAccuracy },
        { label: '单词准确', value: score.wordAccuracy },
        { label: '流利度', value: score.fluencyScore },
      ]
    : [];

  return (
    <div className={`rounded-card p-4 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="flex items-center gap-2 mb-3">
        <Mic className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
        <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          跟读评分
        </h3>
        <span className={`ml-auto text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          录音次数 {stats.totalAttempts} · 平均分 {stats.averageScore}
        </span>
      </div>

      {!supported ? (
        <p className="text-sm text-amber-600 dark:text-amber-400">
          当前浏览器不支持语音识别（webkitSpeechRecognition），建议使用 Chrome / Edge 最新版。
        </p>
      ) : (
        <>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {words.map((word) => (
              <Button variant="ghost"
                key={word}
                onClick={() => {
                  setTargetWord(word);
                  setTranscript('');
                  setScore(null);
                  setError('');
                }}
                className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                  targetWord === word
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                      ? 'bg-gray-700 text-text-muted hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {word}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost"
              onClick={handleToggleRecording}
              className={`flex items-center gap-2 px-4 py-2 rounded-control text-sm font-medium text-white dark:text-white transition-colors ${
                isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {isRecording ? '停止录音' : '开始跟读'}
            </Button>
            <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
              目标词：<span className="font-medium">{targetWord}</span>
            </span>
          </div>

          {error && <p className="text-xs text-red-500 dark:text-red-400 mb-2">{error}</p>}

          {transcript && (
            <p className={`text-sm mb-2 ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
              识别结果：<span className="italic">{transcript}</span>
            </p>
          )}

          {score && (
            <div className={`rounded-control p-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <div className="flex items-baseline justify-between mb-2">
                <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                  综合得分
                </span>
                <span className="text-2xl font-bold xl:text-3xl text-indigo-600 dark:text-indigo-400">
                  {score.overall}
                </span>
              </div>
              <div className="space-y-2">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={darkMode ? 'text-text-muted' : 'text-text-muted'}>
                        {metric.label}
                      </span>
                      <span className={darkMode ? 'text-text-muted' : 'text-gray-600'}>
                        {metric.value}%
                      </span>
                    </div>
                    <div className={`h-1.5 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                      <div
                        className="h-1.5 rounded-full bg-indigo-500"
                        style={{ width: `${Math.min(100, Math.max(0, metric.value))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className={`mt-2 text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                {score.feedback}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

const WORD_SETS: Array<{ id: string; label: string; labelZh: string; words: string[] }> = [
  {
    id: 'common',
    label: 'Common Words',
    labelZh: '常用词汇',
    words: ['beautiful', 'environment', 'government', 'particular', 'important', 'different', 'remember', 'understand'],
  },
  {
    id: 'challenging',
    label: 'Challenging Words',
    labelZh: '挑战词汇',
    words: ['extraordinary', 'pronunciation', 'architecture', 'Wednesday', 'lieutenant', 'chocolate', 'temperature', 'knowledge'],
  },
  {
    id: 'academic',
    label: 'Academic Words',
    labelZh: '学术词汇',
    words: ['hypothesis', 'methodology', 'phenomenon', 'paradigm', 'infrastructure', 'contemporary', 'empirical', 'hierarchical'],
  },
  {
    id: 'business',
    label: 'Business Words',
    labelZh: '商务词汇',
    words: ['entrepreneur', 'negotiate', 'strategic', 'investment', 'collaboration', 'conference', 'opportunity', 'management'],
  },
];

type DrillTab = 'pairs' | 'wordStress' | 'sentenceStress' | 'connected';

const DRILL_TABS: Array<{ id: DrillTab; label: string }> = [
  { id: 'pairs', label: '最小对立' },
  { id: 'wordStress', label: '单词重音' },
  { id: 'sentenceStress', label: '句子重音' },
  { id: 'connected', label: '连读弱读' },
];

const PhonemeDrill: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const [tab, setTab] = useState<DrillTab>('pairs');
  const contrasts = useMemo(() => Array.from(new Set(minimalPairs.map((pair) => pair.contrast))), []);
  const [contrast, setContrast] = useState('all');
  const pairs = useMemo(
    () => (contrast === 'all' ? minimalPairs : minimalPairs.filter((pair) => pair.contrast === contrast)),
    [contrast]
  );
  const [pairIndex, setPairIndex] = useState(0);
  const pair: MinimalPair | undefined = pairs[pairIndex % Math.max(pairs.length, 1)];
  const [target, setTarget] = useState<'A' | 'B'>('A');
  const [answer, setAnswer] = useState<'A' | 'B' | null>(null);
  const [pairScore, setPairScore] = useState({ correct: 0, total: 0 });

  const [wordIndex, setWordIndex] = useState(0);
  const wordItem: WordStressItem | undefined = wordStressItems[wordIndex % Math.max(wordStressItems.length, 1)];
  const [stressAnswer, setStressAnswer] = useState<number | null>(null);

  const [sentenceIndex, setSentenceIndex] = useState(0);
  const sentenceItem: SentenceStressItem | undefined =
    sentenceStressItems[sentenceIndex % Math.max(sentenceStressItems.length, 1)];
  const [sentenceRevealed, setSentenceRevealed] = useState(false);

  const [connectedIndex, setConnectedIndex] = useState(0);
  const connectedItem: ConnectedSpeechItem | undefined =
    connectedSpeechItems[connectedIndex % Math.max(connectedSpeechItems.length, 1)];

  useEffect(() => {
    setPairIndex(0);
  }, [contrast]);

  useEffect(() => {
    setTarget(Math.random() < 0.5 ? 'A' : 'B');
    setAnswer(null);
  }, [pair?.id]);

  useEffect(() => {
    setStressAnswer(null);
  }, [wordIndex]);

  useEffect(() => {
    setSentenceRevealed(false);
  }, [sentenceIndex]);

  const card = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const muted = 'text-text-muted';

  const choosePair = (side: 'A' | 'B') => {
    if (answer || !pair) return;
    setAnswer(side);
    setPairScore((prev) => ({
      correct: prev.correct + (side === target ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  return (
    <div className={`rounded-card p-4 border ${card}`}>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>音位训练</h3>
        <span className={`ml-auto text-xs ${muted}`}>
          {minimalPairs.length} 组最小对立 · {wordStressItems.length} 个重音词 · {sentenceStressItems.length} 个句子 · {connectedSpeechItems.length} 条连读
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3" role="tablist" aria-label="音位训练类型">
        {DRILL_TABS.map((item) => (
          <Button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            size="sm"
            variant={tab === item.id ? 'primary' : 'outline'}
            onClick={() => setTab(item.id)}
            className="!rounded-full"
          >
            {item.label}
          </Button>
        ))}
      </div>

      {tab === 'pairs' && pair && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className={`text-xs ${muted}`}>
              对比音
              <select
                value={contrast}
                onChange={(event) => setContrast(event.target.value)}
                aria-label="选择最小对立音"
                className="ml-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 text-xs"
              >
                <option value="all">全部</option>
                {contrasts.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <span className={`text-xs ${muted}`}>
              得分 {pairScore.correct}/{pairScore.total}
            </span>
            <span className={`text-xs ${muted} ml-auto`}>
              {pairIndex + 1} / {pairs.length}
            </span>
          </div>

          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            点击播放，听一个单词，然后选出你听到的是哪一个。
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="soft" size="sm" onClick={() => speakText(target === 'A' ? pair.wordA : pair.wordB)} icon={<Volume2 className="w-4 h-4" />}>
              播放
            </Button>
            <Button
              variant={answer === 'A' ? (target === 'A' ? 'success' : 'danger') : 'outline'}
              size="sm"
              onClick={() => choosePair('A')}
              aria-pressed={answer === 'A'}
            >
              A. {pair.wordA}
            </Button>
            <Button
              variant={answer === 'B' ? (target === 'B' ? 'success' : 'danger') : 'outline'}
              size="sm"
              onClick={() => choosePair('B')}
              aria-pressed={answer === 'B'}
            >
              B. {pair.wordB}
            </Button>
          </div>

          {answer && (
            <div className={`rounded-control p-3 text-sm ${darkMode ? 'bg-gray-700/60' : 'bg-gray-50'}`} aria-live="polite">
              <p className="font-medium text-gray-800 dark:text-gray-100">
                {answer === target ? '正确！' : `再听一次：目标是 ${target === 'A' ? pair.wordA : pair.wordB}`}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                <div>
                  <span className="font-medium text-gray-800 dark:text-gray-100">{pair.wordA}</span>{' '}
                  <span className="text-xs text-text-muted">{pair.ipaA} · {pair.meaningZhA}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-800 dark:text-gray-100">{pair.wordB}</span>{' '}
                  <span className="text-xs text-text-muted">{pair.ipaB} · {pair.meaningZhB}</span>
                </div>
              </div>
              <Button
                size="sm"
                variant="primary"
                className="mt-3"
                onClick={() => setPairIndex((index) => (index + 1) % Math.max(pairs.length, 1))}
              >
                下一组
              </Button>
            </div>
          )}
        </div>
      )}

      {tab === 'wordStress' && wordItem && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{wordItem.word}</p>
            <span className={`text-xs ${muted}`}>
              {wordIndex + 1} / {wordStressItems.length}
            </span>
          </div>
          <p className={`text-sm ${muted}`}>{wordItem.ipa} · {wordItem.meaningZh} · {wordItem.syllables} 个音节</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="soft" size="sm" onClick={() => speakText(wordItem.word)} icon={<Volume2 className="w-4 h-4" />}>
              播放
            </Button>
            {Array.from({ length: wordItem.syllables }, (_, index) => index + 1).map((syllable) => (
              <Button
                key={syllable}
                size="sm"
                variant={
                  stressAnswer === syllable
                    ? syllable === wordItem.stressedSyllable
                      ? 'success'
                      : 'danger'
                    : stressAnswer !== null && syllable === wordItem.stressedSyllable
                      ? 'success'
                      : 'outline'
                }
                onClick={() => {
                  if (stressAnswer === null) setStressAnswer(syllable);
                }}
                aria-pressed={stressAnswer === syllable}
              >
                第 {syllable} 音节
              </Button>
            ))}
          </div>
          {stressAnswer !== null && (
            <p className={`text-sm ${stressAnswer === wordItem.stressedSyllable ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`} aria-live="polite">
              重音在第 {wordItem.stressedSyllable} 音节。{wordItem.tip}
            </p>
          )}
          <Button size="sm" variant="outline" onClick={() => setWordIndex((index) => index + 1)}>
            下一个单词
          </Button>
        </div>
      )}

      {tab === 'sentenceStress' && sentenceItem && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-800 dark:text-gray-100">{sentenceItem.sentence}</p>
            <span className={`text-xs ${muted} ml-2 flex-shrink-0`}>
              {sentenceIndex + 1} / {sentenceStressItems.length}
            </span>
          </div>
          <p className={`text-xs ${muted}`}>{sentenceItem.sentenceZh}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="soft" size="sm" onClick={() => speakText(sentenceItem.sentence)} icon={<Volume2 className="w-4 h-4" />}>
              播放
            </Button>
            <Button size="sm" variant="outline" onClick={() => setSentenceRevealed((value) => !value)}>
              {sentenceRevealed ? '隐藏提示' : '显示重音'}
            </Button>
          </div>
          {sentenceRevealed && (
            <div className={`rounded-control p-3 text-sm ${darkMode ? 'bg-gray-700/60' : 'bg-gray-50'}`}>
              <p className="text-gray-800 dark:text-gray-100">
                焦点词：<span className="font-semibold text-indigo-600 dark:text-indigo-300">{sentenceItem.focusWord}</span>
              </p>
              <p className="text-xs text-text-muted mt-1">{sentenceItem.stressPattern}</p>
              <p className="text-xs text-text-muted mt-1">{sentenceItem.tip}</p>
            </div>
          )}
          <Button size="sm" variant="outline" onClick={() => setSentenceIndex((index) => index + 1)}>
            下一句
          </Button>
        </div>
      )}

      {tab === 'connected' && connectedItem && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              {connectedItem.phrase} <span className="text-indigo-600 dark:text-indigo-300">→ {connectedItem.reduced}</span>
            </p>
            <span className={`text-xs ${muted}`}>
              {connectedIndex + 1} / {connectedSpeechItems.length}
            </span>
          </div>
          <p className={`text-xs ${muted}`}>{connectedItem.phraseZh} · 规则：{connectedItem.rule}</p>
          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{connectedItem.explanationZh}</p>
          <p className={`text-xs ${muted}`}>{connectedItem.explanation}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="soft" size="sm" onClick={() => speakText(connectedItem.phrase)} icon={<Volume2 className="w-4 h-4" />}>
              播放原句
            </Button>
            <Button variant="outline" size="sm" onClick={() => speakText(connectedItem.reduced, 0.75)}>
              播放弱读
            </Button>
            <Button size="sm" variant="outline" onClick={() => setConnectedIndex((index) => index + 1)}>
              下一条
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

const PronunciationLabPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [selectedSet, setSelectedSet] = useState(WORD_SETS[0].id);

  const currentWords = WORD_SETS.find(s => s.id === selectedSet)?.words || WORD_SETS[0].words;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack={true} title={t('pronunciation.headerTitle', 'Pronunciation Lab')} />
      <PageContainer width="default">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <PageHeader
            title={t('pronunciation.title', '发音实验室')}
            subtitle={t('pronunciation.subtitle', '借助音标与技巧练习地道发音')}
            icon={<Volume2 className="w-5 h-5" />}
          />

          <div className="space-y-3">
            <h3 className={`text-sm font-medium ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
              Word Sets 词汇组
            </h3>
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
              {WORD_SETS.map((wordSet) => (
                <Button variant="outline"
                  key={wordSet.id}
                  onClick={() => setSelectedSet(wordSet.id)}
                  className={`p-3 rounded-control text-left transition-all ${
                    selectedSet === wordSet.id
                      ? 'ring-2 ring-indigo-500 ' + (darkMode ? 'bg-gray-700' : 'bg-gray-50')
                      : darkMode
                        ? 'bg-gray-800 hover:bg-gray-700'
                        : 'bg-white hover:bg-gray-50'
                  } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
                >
                  <p className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    {wordSet.labelZh}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    {wordSet.words.length} words
                  </p>
                </Button>
              ))}
            </div>
          </div>

          <PronunciationLab words={currentWords} />

          <PhonemeDrill darkMode={darkMode} />

          <ShadowingScorePanel words={currentWords} darkMode={darkMode} />

          <div className={`rounded-card p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-sm font-medium mb-3 ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
              Pronunciation Tips 发音技巧            </h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              <li className="flex items-start gap-2">
                <Target className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                <span>{t('pronunciation.tipStress', 'Focus on stress patterns in multi-syllable words')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Volume2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{t('pronunciation.tipIpa', 'Listen to the IPA transcription and repeat slowly')}</span>
              </li>
              <li className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                <span>{t('pronunciation.tipProgress', 'Track your progress over time')}</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </PageContainer>
    </div>
  );
};

export default PronunciationLabPage;

