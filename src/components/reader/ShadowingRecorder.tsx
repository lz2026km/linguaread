import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Play } from 'lucide-react';
import Button from '../ui/Button';


interface ShadowingRecorderProps {
  referenceText: string;
  darkMode?: boolean;
}

/** Minimal shadowing tool: record your voice for the current sentence and A/B compare. */
const ShadowingRecorder: React.FC<ShadowingRecorderProps> = ({ referenceText, darkMode = false }) => {
  const [status, setStatus] = useState<'idle' | 'recording' | 'recorded' | 'error'>('idle');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setStatus('error');
        setMessage('当前浏览器不支持录音');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setStatus('recorded');
        stream.getTracks().forEach((track) => track.stop());
      };
      recorder.start();
      recorderRef.current = recorder;
      setStatus('recording');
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
    try {
      if (!window.speechSynthesis || !referenceText) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(referenceText);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    } catch {
      setMessage('参考朗读失败');
    }
  };

  const playRecording = () => {
    if (!audioUrl) return;
    if (!audioRef.current) audioRef.current = new Audio(audioUrl);
    audioRef.current.play().catch(() => setMessage('播放录音失败'));
  };

  return (
    <div className={`rounded-lg border p-2 text-xs ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium">跟读录音对比</span>
        <span className="text-2xs text-text-muted">A/B 对比原句与自己的发音</span>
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
      </div>
      {message && <p className="mt-1 text-2xs text-text-muted">{message}</p>}
    </div>
  );
};

export default ShadowingRecorder;
