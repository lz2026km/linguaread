import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Mic, Play, Square, Volume2 } from 'lucide-react';
import Button from '../ui/Button';
import AudioWaveform from '../speech/AudioWaveform';
import {
  AudioRecorder,
  formatDuration,
  isAudioRecordingSupported,
} from '../../services/speech/audioRecorder';
import type { TranscriptSegment } from '../../data/listening/listeningLessons';
import { loadLessonProgress, saveShadowingResult } from './practiceProgress';

interface ShadowingModeProps {
  lessonId: string;
  segments: TranscriptSegment[];
  darkMode: boolean;
}

function speak(text: string, rate = 0.9): void {
  if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Simple similarity score: how closely the recording's duration and speaking
 * rate match a natural rendition of the segment (~150 wpm).
 */
function scoreShadowing(expectedText: string, actualSeconds: number): number {
  const words = Math.max(1, wordCount(expectedText));
  if (!Number.isFinite(actualSeconds) || actualSeconds <= 0.4) return 0;
  const expectedSeconds = words / 2.5;
  const lengthScore = Math.max(0, 100 - (Math.abs(actualSeconds - expectedSeconds) / expectedSeconds) * 100);
  const wpm = (words / actualSeconds) * 60;
  const paceScore = Math.max(0, 100 - (Math.abs(wpm - 150) / 150) * 100);
  return Math.round(Math.max(0, Math.min(100, lengthScore * 0.4 + paceScore * 0.6)));
}

const ShadowingMode: React.FC<ShadowingModeProps> = ({ lessonId, segments, darkMode }) => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordedDuration, setRecordedDuration] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [isPlayingBack, setIsPlayingBack] = useState(false);
  const [progress, setProgress] = useState(() => loadLessonProgress(lessonId));

  const recorderRef = useRef<AudioRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const recordedUrlRef = useRef<string | null>(null);

  const segment = segments[index];
  const supported = useMemo(() => {
    try {
      return isAudioRecordingSupported();
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    setProgress(loadLessonProgress(lessonId));
  }, [lessonId]);

  useEffect(() => {
    setRecordedUrl(null);
    setRecordedDuration(0);
    setScore(null);
    setError('');
    setElapsed(0);
  }, [index]);

  useEffect(() => {
    return () => {
      recorderRef.current?.destroy();
      if (recordedUrlRef.current) URL.revokeObjectURL(recordedUrlRef.current);
    };
  }, []);

  const completed = Object.keys(progress.shadowing).length;
  const bestScore = useMemo(
    () => Math.max(0, ...Object.values(progress.shadowing).map((record) => record.score)),
    [progress.shadowing]
  );

  if (!segment) {
    return <p className="text-sm text-text-muted">{t('listening.noSegments', '本课暂无分段内容')}</p>;
  }

  const startRecording = async () => {
    setError('');
    setScore(null);
    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
      setRecordedUrl(null);
    }
    try {
      const words = wordCount(segment.text);
      const recorder = new AudioRecorder({
        format: 'webm',
        maxDuration: Math.min(90, Math.max(15, Math.ceil(words / 2) + 10)),
        onTimeUpdate: (seconds) => setElapsed(seconds),
      });
      recorderRef.current = recorder;
      await recorder.start();
      setIsRecording(true);
    } catch (startError) {
      console.error('Error starting shadowing recorder:', startError);
      setError(t('listening.micError', '无法启动录音，请检查麦克风权限。'));
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    const recorder = recorderRef.current;
    if (!recorder) return;
    try {
      const result = await recorder.stop();
      recordedUrlRef.current = result.url;
      setRecordedUrl(result.url);
      setRecordedDuration(result.duration);
      const nextScore = scoreShadowing(segment.text, result.duration);
      setScore(nextScore);
      saveShadowingResult(lessonId, segment.id, nextScore);
      setProgress(loadLessonProgress(lessonId));
    } catch (stopError) {
      console.error('Error stopping shadowing recorder:', stopError);
      setError(t('listening.recordError', '录音失败，请重试。'));
    } finally {
      setIsRecording(false);
      recorderRef.current = null;
    }
  };

  const playRecording = () => {
    if (!recordedUrl || !audioRef.current) return;
    audioRef.current.currentTime = 0;
    void audioRef.current.play().then(() => setIsPlayingBack(true)).catch(() => setIsPlayingBack(false));
  };

  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';

  return (
    <div className={`${cardBg} rounded-card border shadow-sm p-4 space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{t('listening.shadowing', '跟读练习')}</h3>
          <p className="text-xs text-text-muted">
            {t('listening.shadowingHint', '先听原句，再录音跟读，对比波形与语速相似度。')}
          </p>
        </div>
        <span className="text-xs text-text-muted">
          {t('listening.progressSummary', '已完成 {{done}} / {{total}} 段 · 最佳 {{best}}%', {
            done: completed,
            total: segments.length,
            best: bestScore,
          })}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
          disabled={index === 0 || isRecording}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          {t('common.prev', '上一段')}
        </Button>
        <span className="text-xs text-text-muted">
          {index + 1} / {segments.length}
        </span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIndex((value) => Math.min(segments.length - 1, value + 1))}
          disabled={index >= segments.length - 1 || isRecording}
        >
          {t('common.next', '下一段')}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="rounded-control bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700 p-3">
        <p className="text-sm text-gray-800 dark:text-gray-100">{segment.text}</p>
        <p className="text-xs text-text-muted mt-1">{segment.textZh}</p>
      </div>

      <AudioWaveform isActive={isRecording || isPlayingBack} height={56} />

      {!supported ? (
        <p className="text-xs text-amber-600 dark:text-amber-400">
          {t('listening.recordingUnsupported', '当前浏览器不支持录音（需要麦克风权限与 MediaRecorder）。')}
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="soft" size="sm" onClick={() => speak(segment.text)} icon={<Volume2 className="w-4 h-4" />}>
            {t('listening.listenOriginal', '听原句')}
          </Button>
          {isRecording ? (
            <Button variant="danger" size="sm" onClick={() => void stopRecording()} icon={<Square className="w-4 h-4" />}>
              {t('listening.stopRecording', '停止录音')} {formatDuration(elapsed)}
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={() => void startRecording()} icon={<Mic className="w-4 h-4" />}>
              {t('listening.startRecording', '开始跟读')}
            </Button>
          )}
          {recordedUrl && (
            <Button variant="outline" size="sm" onClick={playRecording} icon={<Play className="w-4 h-4" />}>
              {t('listening.playRecording', '回放录音')}
            </Button>
          )}
        </div>
      )}

      <audio
        ref={audioRef}
        src={recordedUrl ?? undefined}
        onEnded={() => setIsPlayingBack(false)}
        onPause={() => setIsPlayingBack(false)}
        className="hidden"
      />

      {error && <p className="text-xs text-red-500 dark:text-red-400">{error}</p>}

      {score !== null && (
        <div className="rounded-control bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-3 space-y-2" aria-live="polite">
          <div className="flex items-center justify-between text-sm">
            <span className="text-indigo-800 dark:text-indigo-200">{t('listening.similarity', '相似度评分')}</span>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">{score}</span>
          </div>
          <div className="h-2 rounded-full bg-indigo-100 dark:bg-indigo-900 overflow-hidden">
            <div className="h-full rounded-full bg-indigo-500" style={{ width: `${score}%` }} />
          </div>
          <p className="text-[11px] text-indigo-700/80 dark:text-indigo-300/80">
            {t('listening.similarityNote', '录音时长 {{duration}}s · 基于语速与时长的简单相似度（目标约 150 词/分钟）', {
              duration: recordedDuration.toFixed(1),
            })}
          </p>
        </div>
      )}
    </div>
  );
};

export default ShadowingMode;
