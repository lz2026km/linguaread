import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Volume2, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import AudioWaveform from '../components/speech/AudioWaveform';
import RecordButton from '../components/speech/RecordButton';
import ScoreDisplay from '../components/speech/ScoreDisplay';
import {
  SpeechRecognitionService,
  isSpeechRecognitionSupported,
} from '../services/speech/speechRecognition';
import {
  scorePronunciation,
  PronunciationScore,

} from '../services/speech/pronunciationScorer';
import { AudioRecorder } from '../services/speech/audioRecorder';
import { speakTextDirect } from '../services/ttsKaraoke';
import { getPronunciationStats, trackPronunciation } from '../services/audio/audioAnalytics';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/useToast';

interface SentenceItem {
  id: string;
  text: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface AttemptRecord {
  id: string;
  sentenceId: string;
  spoken: string;
  score: PronunciationScore;
  audioUrl?: string;
  timestamp: string;
}

const SENTENCES: SentenceItem[] = [
  { id: '1', text: 'The quick brown fox jumps over the lazy dog.', category: 'Pangram', difficulty: 'easy' },
  { id: '2', text: 'How are you doing today?', category: 'Greeting', difficulty: 'easy' },
  { id: '3', text: 'Can I have a glass of water, please?', category: 'Request', difficulty: 'easy' },
  { id: '4', text: 'The weather is beautiful this morning.', category: 'Weather', difficulty: 'easy' },
  { id: '5', text: 'I would like to book a table for two.', category: 'Restaurant', difficulty: 'medium' },
  { id: '6', text: 'Could you please repeat that one more time?', category: 'Clarification', difficulty: 'medium' },
  { id: '7', text: 'The conference will be held next Wednesday.', category: 'Business', difficulty: 'medium' },
  { id: '8', text: 'She has been working on this project for three months.', category: 'Time', difficulty: 'medium' },
  { id: '9', text: 'Despite the heavy rainfall, we decided to continue our hike.', category: 'Narrative', difficulty: 'hard' },
  { id: '10', text: 'The remarkable achievement demonstrates extraordinary perseverance.', category: 'Academic', difficulty: 'hard' },
];

const SpeakingPracticePage: React.FC = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [micError, setMicError] = useState('');
  const [ttsError, setTtsError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [score, setScore] = useState<PronunciationScore | null>(null);
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [inputLevel, setInputLevel] = useState(0);
  const [speechSupported] = useState<boolean>(() => {
    try {
      return 'webkitSpeechRecognition' in window || isSpeechRecognitionSupported();
    } catch (error) {
      console.error('[SpeakingPractice] Speech support detection failed:', error);
      return false;
    }
  });
  const [analytics, setAnalytics] = useState<{
    totalAttempts: number;
    averageScore: number;
    uniqueWords: number;
  }>(() => {
    try {
      return getPronunciationStats();
    } catch (error) {
      console.error('Error loading pronunciation stats:', error);
      return { totalAttempts: 0, averageScore: 0, uniqueWords: 0 };
    }
  });

  const recognitionRef = useRef<SpeechRecognitionService | null>(null);
  const audioRecorderRef = useRef<AudioRecorder | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number>(0);

  const currentSentence = SENTENCES[currentIndex];
  const categories = ['All', ...new Set(SENTENCES.map((s) => s.category))];
  const filteredSentences =
    selectedCategory === 'All'
      ? SENTENCES
      : SENTENCES.filter((s) => s.category === selectedCategory);

  useEffect(() => {
    audioRecorderRef.current = new AudioRecorder({ format: 'webm', maxDuration: 30 });
    return () => {
      audioRecorderRef.current?.destroy();
      recognitionRef.current?.destroy();
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const startLevelMeter = useCallback((stream: MediaStream) => {
    const ctx = new AudioContext();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyserRef.current = analyser;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const updateLevel = () => {
      analyser.getByteFrequencyData(dataArray);
      const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
      setInputLevel(avg / 255);
      animFrameRef.current = requestAnimationFrame(updateLevel);
    };
    updateLevel();
  }, []);

  const stopLevelMeter = useCallback(() => {
    cancelAnimationFrame(animFrameRef.current);
    setInputLevel(0);
    if (analyserRef.current) {
      analyserRef.current.disconnect();
      analyserRef.current = null;
    }
  }, []);

  const handleRecord = useCallback(async () => {
    if (!speechSupported) return;
    if (isRecording) {
      setIsRecording(false);
      recognitionRef.current?.stop();
      try {
        const result = await audioRecorderRef.current?.stop();
        if (result?.url) setAudioUrl(result.url);
      } catch (error) {
        console.error('[SpeakingPractice] Could not stop recording:', error);
        toast({ description: '录音保存失败，本次练习仍可继续', variant: 'warning' });
      }
      stopLevelMeter();
      setIsProcessing(true);
    } else {
      setRecognizedText('');
      setScore(null);
      setAudioUrl(null);
      setMicError('');
      setIsRecording(true);

      try {
        await audioRecorderRef.current?.start();
        const recorder = audioRecorderRef.current as AudioRecorder;
        const state = recorder.getState();
        if (state.isRecording) {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            startLevelMeter(stream);
          } catch (error) {
            console.error('[SpeakingPractice] Microphone access failed:', error);
            const message = '无法访问麦克风，请检查浏览器权限；语音识别不可用，但录音仍可进行';
            setMicError(message);
            toast({ description: message, variant: 'warning' });
          }
        }
      } catch (error) {
        console.error('[SpeakingPractice] Recorder start failed:', error);
        const message = '录音启动失败，请检查麦克风权限';
        setMicError(message);
        toast({ description: message, variant: 'error' });
        setIsRecording(false);
        return;
      }

      try {
        recognitionRef.current = new SpeechRecognitionService({
          language: 'en-US',
          continuous: false,
          interimResults: true,
          onResult: (result) => {
            if (result.isFinal) {
              setRecognizedText(result.transcript);
            }
          },
          onError: () => {
            setIsRecording(false);
            setIsProcessing(false);
            stopLevelMeter();
          },
          onEnd: () => {
            if (isRecording) {
              setIsRecording(false);
              stopLevelMeter();
            }
          },
        });
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
        setIsRecording(false);
        setIsProcessing(false);
        stopLevelMeter();
      }
    }
  }, [isRecording, speechSupported, stopLevelMeter, startLevelMeter, toast]);

  useEffect(() => {
    if (recognizedText && isProcessing) {
      let result: PronunciationScore | null = null;
      try {
        result = scorePronunciation(currentSentence.text, recognizedText);
      } catch (error) {
        console.error('Error scoring pronunciation:', error);
      }
      setIsProcessing(false);
      if (!result) return;

      setScore(result);
      const newAttempt: AttemptRecord = {
        id: `${Date.now()}`,
        sentenceId: currentSentence.id,
        spoken: recognizedText,
        score: result,
        audioUrl: audioUrl || undefined,
        timestamp: new Date().toISOString(),
      };
      setAttempts((prev) => [newAttempt, ...prev]);

      try {
        trackPronunciation(currentSentence.text, result.overall);
        setAnalytics(getPronunciationStats());
      } catch (error) {
        console.error('Error tracking pronunciation:', error);
      }
    }
  }, [recognizedText, isProcessing, currentSentence, audioUrl]);

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % filteredSentences.length;
    setCurrentIndex(nextIdx);
    setRecognizedText('');
    setScore(null);
    setAudioUrl(null);
    setIsProcessing(false);
  };

  const handlePrevious = () => {
    const prevIdx = currentIndex === 0 ? filteredSentences.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIdx);
    setRecognizedText('');
    setScore(null);
    setAudioUrl(null);
    setIsProcessing(false);
  };

  const handleRetry = () => {
    setRecognizedText('');
    setScore(null);
    setAudioUrl(null);
    setIsProcessing(false);
  };

  const handlePlayAudio = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch((error) => {
        console.error('[SpeakingPractice] Audio playback failed:', error);
        toast({ description: '音频播放失败，请重试', variant: 'error' });
      });
    }
  };

  const difficultyColor = (d: string) => {
    if (d === 'easy') return 'bg-green-100 text-green-700';
    if (d === 'medium') return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  const sentenceAttempts = attempts.filter((a) => a.sentenceId === currentSentence.id);
  const _lastAttempt = sentenceAttempts[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Header title={t('speakingPractice.title', 'Speaking Practice')} showBack />
      <PageContainer width="wide">
        <PageHeader title={t('speakingPractice.title', 'Speaking Practice')} subtitle={t('speakingPractice.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          估算评分：由语音识别转写文本与本地文本比对得出，非声学发音评测；无逐词时间信息时流利度按默认值计
        </p>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          {categories.map((cat) => (
            <Button variant="soft"
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentIndex(0);
                setScore(null);
                setRecognizedText('');
              }}
              className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-text-muted'
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* 浏览器兼容提示 */}
        {!speechSupported && (
          <div className="mb-4 rounded-control border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/30 p-3 text-sm text-amber-700 dark:text-amber-300">
            当前浏览器不支持语音识别（webkitSpeechRecognition），跟读评分功能暂不可用。建议使用 Chrome / Edge 最新版。
          </div>
        )}

        {micError && (
          <div role="alert" className="mb-4 rounded-control border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/30 p-3 text-sm text-red-700 dark:text-red-300">
            {micError}
          </div>
        )}

        {/* 录音统计 */}
        <div className="bg-white dark:bg-gray-800 rounded-control p-4 mb-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-text-muted mb-3">录音统计</h3>
          <div className="grid grid-cols-3 xl:grid-cols-4 gap-2 text-center">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {analytics.totalAttempts}
              </div>
              <div className="text-xs text-text-muted">录音次数</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {analytics.averageScore}
                <span className="text-xs font-normal ml-0.5">分</span>
              </div>
              <div className="text-xs text-text-muted">平均分</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {analytics.uniqueWords}
              </div>
              <div className="text-xs text-text-muted">练习内容</div>
            </div>
          </div>
        </div>

        {/* Sentence Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSentence.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-gray-800 rounded-card shadow-lg p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor(currentSentence.difficulty)}`}>
                {currentSentence.difficulty}
              </span>
              <span className="text-xs text-text-muted">
                {currentIndex + 1} / {filteredSentences.length}
              </span>
            </div>
            <p className="text-lg font-medium text-gray-800 dark:text-white mb-1">
              {currentSentence.text}
            </p>
            <p className="text-sm text-text-muted">
              Category: {currentSentence.category}
            </p>
            <Button variant="soft"
              onClick={() => {
                const ok = speakTextDirect(currentSentence.text, { lang: 'en-US', rate: 0.9 });
                setTtsError(ok ? '' : '当前浏览器不支持语音合成');
              }}
              className="mt-3 flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800"
            >
              <Volume2 size={16} /> Listen
            </Button>
            {ttsError && (
              <p role="status" className="mt-2 text-xs text-amber-600">{ttsError}</p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* 跟读录音面板 */}
        <div className="bg-white dark:bg-gray-800 rounded-card p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-text-muted">跟读录音</h3>
            <span className="text-xs text-text-muted">
              点击麦克风开始，再次点击结束并评分
            </span>
          </div>
          <div className="flex flex-col items-center">
            <AudioWaveform isActive={isRecording} color="var(--chart-indigo)" />
            {isRecording && (
              <div className="mt-2 h-1.5 w-32 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden" aria-hidden="true">
                <div className="h-full rounded-full bg-indigo-500 transition-[width] duration-100" style={{ width: `${Math.min(100, inputLevel * 100)}%` }} />
              </div>
            )}
            <div className="mt-4 flex items-center gap-4">
              <Button aria-label="上一题" variant="ghost" onClick={handlePrevious} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
                <ArrowLeft size={20} />
              </Button>
              <RecordButton
                isRecording={isRecording}
                isProcessing={isProcessing || !speechSupported}
                onClick={handleRecord}
              />
              <Button aria-label="下一题" variant="ghost" onClick={handleNext} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
                <ArrowRight size={20} />
              </Button>
            </div>
            {isRecording && (
              <p className="mt-2 text-sm text-text-muted">
                Listening... Speak now
              </p>
            )}
            {!speechSupported && (
              <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
                当前环境无法使用语音识别
              </p>
            )}
          </div>
        </div>

        {/* Recognized Text */}
        <AnimatePresence>
          {recognizedText && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-indigo-50 dark:bg-indigo-900/30 rounded-control p-4 mb-4"
            >
              <p className="text-xs text-indigo-600 dark:text-indigo-400 mb-1">{t('speakingPractice.youSaid', 'You said:')}</p>
              <p className="text-gray-800 dark:text-white">{recognizedText}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Score Display */}
        <AnimatePresence>
          {score && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-6"
            >
              <ScoreDisplay score={score.overall} />
              <p className="text-center text-sm text-gray-600 dark:text-text-muted mt-2">
                {score.feedback}
              </p>
              <p className="text-center text-xs text-text-muted mt-1">
                本地估算：基于转写文本匹配，不是真实发音或 AI 评分
              </p>
              <div className="flex justify-center gap-3 mt-4">
                {audioUrl && (
                  <Button variant="soft"
                    onClick={handlePlayAudio}
                    className="flex items-center gap-1 px-4 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-control text-sm"
                  >
                    <Volume2 size={16} /> Play
                  </Button>
                )}
                <Button variant="ghost"
                  onClick={handleRetry}
                  className="flex items-center gap-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted rounded-control text-sm"
                >
                  <RotateCcw size={16} /> Retry
                </Button>
              </div>
              <div className="mt-3 grid grid-cols-3 xl:grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-2">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{score.characterAccuracy}%</div>
                  <div className="text-text-muted">准确度</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-2">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{score.wordAccuracy}%</div>
                  <div className="text-text-muted">单词准确</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-2">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{score.fluencyScore}%</div>
                  <div className="text-text-muted">流利度</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Attempt History */}
        {sentenceAttempts.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-control p-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-text-muted mb-3">
              Attempt History
            </h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {sentenceAttempts.map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between text-sm p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <span className="truncate text-gray-600 dark:text-text-muted max-w-[60%]">
                    {attempt.spoken}
                  </span>
                  <span
                    className={`font-bold ${
                      attempt.score.overall >= 80
                        ? 'text-green-600'
                        : attempt.score.overall >= 50
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }`}
                  >
                    {attempt.score.overall}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </PageContainer>
    </div>
  );
};

export default SpeakingPracticePage;
