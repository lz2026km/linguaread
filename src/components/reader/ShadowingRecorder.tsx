import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Play, Download, Gauge } from 'lucide-react';
import { getTTSKaraokeService } from '../../services/ttsKaraoke';
import Button from '../ui/Button';


interface ShadowingRecorderProps {
  referenceText: string;
  darkMode?: boolean;
}

const WAVE_BARS = 24;

/** Shadowing tool: record a sentence, compare with the reference and save it. */
const ShadowingRecorder: React.FC<ShadowingRecorderProps> = ({ referenceText, darkMode = false }) => {
  const [status, setStatus] = useState<'idle' | 'recording' | 'recorded' | 'error'>('idle');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [levels, setLevels] = useState<number[]>(() => new Array(WAVE_BARS).fill(0.05));
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const startedAtRef = useRef(0);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      void audioContextRef.current?.close().catch(() => undefined);
    };
  }, [audioUrl]);

  useEffect(() => {
    // A new reference sentence invalidates the previous score.
    setScore(null);
    setMessage('');
  }, [referenceText]);

  const stopMeter = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    void audioContextRef.current?.close().catch(() => undefined);
    audioContextRef.current = null;
  };

  const startMeter = (stream: MediaStream) => {
    try {
      const AudioContextClass =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const context = new AudioContextClass();
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      context.createMediaStreamSource(stream).connect(analyser);
      audioContextRef.current = context;
      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const bucket = Math.max(1, Math.floor(data.length / WAVE_BARS));
        const next = Array.from({ length: WAVE_BARS }, (_, index) => {
          let sum = 0;
          for (let i = 0; i < bucket; i += 1) sum += data[index * bucket + i] ?? 0;
          return Math.max(0.05, Math.min(1, sum / bucket / 180));
        });
        setLevels(next);
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      // waveform is best-effort
    }
  };

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setStatus('error');
        setMessage('当前浏览器不支持录音');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      streamRef.current = stream;
      chunksRef.current = [];
      startedAtRef.current = Date.now();
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const duration = (Date.now() - startedAtRef.current) / 1000;
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setStatus('recorded');
        stopMeter();
        // Rough fluency score: compare speaking duration with the expected
        // duration at a comfortable 150 wpm, then reward closeness.
        const words = referenceText.trim().split(/\s+/).filter(Boolean).length;
        const expected = words > 0 ? (words / 150) * 60 : duration;
        const ratio = expected > 0 ? duration / expected : 1;
        const nextScore = Math.round(Math.max(0, Math.min(100, 100 - Math.abs(ratio - 1) * 60)));
        setScore(nextScore);
        setMessage(`录音完成 · 参考 ${words} 词，用时 ${duration.toFixed(1)} 秒`);
      };
      recorder.start();
      recorderRef.current = recorder;
      startMeter(stream);
      setStatus('recording');
      setScore(null);
      setMessage('正在录音，读完当前句子后点击停止');
    } catch {
      setStatus('error');
      setMessage('无法访问麦克风，请检查权限');
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    recorderRef.current = null;
  };

  const playReference = () => {
    const ok = getTTSKaraokeService().speakOnce(referenceText, { lang: 'en-US' });
    if (!ok) setMessage('参考朗读失败');
  };

  const playRecording = () => {
    if (!audioUrl) return;
    if (!audioRef.current || audioRef.current.src !== audioUrl) audioRef.current = new Audio(audioUrl);
    audioRef.current.play().catch(() => setMessage('播放录音失败'));
  };

  const saveRecording = () => {
    if (!audioUrl) return;
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = 'linguaread-shadowing.webm';
    link.click();
  };

  return (
    <div className={`rounded-lg border p-2 text-xs ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-medium">跟读录音对比</span>
        <span className="truncate text-2xs text-text-muted" title={referenceText}>
          参考：{referenceText.slice(0, 60)}{referenceText.length > 60 ? '…' : ''}
        </span>
      </div>

      <div className="mb-2 flex h-8 items-end gap-0.5" aria-hidden="true">
        {levels.map((level, index) => (
          <span
            key={index}
            className={`w-1 rounded-sm transition-all ${status === 'recording' ? 'bg-indigo-500' : 'bg-gray-300 dark:bg-gray-600'}`}
            style={{ height: `${Math.max(2, level * 100)}%` }}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {status === 'recording' ? (
          <Button variant="danger" onClick={stopRecording} className="flex items-center gap-1 rounded bg-red-500 px-2 py-1 text-white" aria-label="停止录音">
            <Square className="h-3 w-3" /> 停止
          </Button>
        ) : (
          <Button variant="ghost"
            onClick={() => void startRecording()}
            className={`flex items-center gap-1 rounded px-2 py-1 ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}
            aria-label="开始录音"
          >
            <Mic className="h-3 w-3" /> 录音
          </Button>
        )}
        <Button variant="primary" onClick={playReference} className="flex items-center gap-1 rounded bg-indigo-500 px-2 py-1 text-white" aria-label="播放原句">
          <Play className="h-3 w-3" /> 原句
        </Button>
        <Button variant="success"
          onClick={playRecording}
          disabled={!audioUrl}
          className="flex items-center gap-1 rounded bg-emerald-500 px-2 py-1 text-white disabled:opacity-40"
          aria-label="播放我的录音"
        >
          <Play className="h-3 w-3" /> 我的录音
        </Button>
        <Button variant="ghost"
          onClick={saveRecording}
          disabled={!audioUrl}
          className="flex items-center gap-1 rounded px-2 py-1 text-text-muted hover:text-indigo-500 disabled:opacity-40"
          aria-label="保存录音"
        >
          <Download className="h-3 w-3" /> 保存
        </Button>
        {score !== null && (
          <span className="flex items-center gap-1 rounded bg-indigo-50 px-2 py-1 font-medium text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300" role="status">
            <Gauge className="h-3 w-3" /> 流利度 {score}
          </span>
        )}
      </div>
      {message && <p className="mt-1 text-2xs text-text-muted">{message}</p>}
    </div>
  );
};

export default ShadowingRecorder;
