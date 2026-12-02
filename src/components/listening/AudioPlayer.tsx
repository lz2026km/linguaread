import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {

  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  Repeat, RotateCcw, ChevronDown,
} from 'lucide-react';
import Button from '../ui/Button';

interface AudioPlayerProps {
  src?: string;
  duration: number;
  onTimeUpdate?: (time: number) => void;
  onEnded?: () => void;
  speed?: number;
  onSpeedChange?: (speed: number) => void;
  abLoop?: { start: number | null; end: number | null };
  onAbLoopChange?: (loop: { start: number | null; end: number | null }) => void;
  darkMode?: boolean;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  duration,
  onTimeUpdate,
  onEnded,
  speed = 1,
  onSpeedChange,
  abLoop,
  onAbLoopChange,
  darkMode = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + speed * 0.1;
          if (abLoop?.end !== null && abLoop?.end !== undefined && next >= abLoop.end) {
            if (abLoop.start !== null && abLoop.start !== undefined) {
              return abLoop.start;
            }
          }
          if (next >= duration) {
            setIsPlaying(false);
            onEnded?.();
            return duration;
          }
          onTimeUpdate?.(next);
          return next;
        });
      }, 100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, speed, duration, abLoop, onTimeUpdate, onEnded]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const seek = (time: number) => {
    const clamped = Math.max(0, Math.min(duration, time));
    setCurrentTime(clamped);
    onTimeUpdate?.(clamped);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    seek(ratio * duration);
  };

  const handleAbLoop = () => {
    if (!onAbLoopChange) return;
    if (!abLoop || (abLoop.start === null && abLoop.end === null)) {
      onAbLoopChange({ start: currentTime, end: null });
    } else if (abLoop.start !== null && abLoop.end === null) {
      onAbLoopChange({ start: abLoop.start, end: currentTime });
    } else {
      onAbLoopChange({ start: null, end: null });
    }
  };

  const toggleMute = () => setIsMuted(!isMuted);

  const formatTime = (t: number): string => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const abProgress = abLoop && abLoop.start !== null && abLoop.end !== null
    ? { start: (abLoop.start / duration) * 100, width: ((abLoop.end - abLoop.start) / duration) * 100 }
    : null;

  return (
    <div className={`rounded-card p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-e1 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      {/* Progress bar */}
      <div
        ref={progressRef}
        className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full cursor-pointer mb-3 group"
        onClick={handleProgressClick}
      >
        {abProgress && (
          <div
            className="absolute top-0 h-full bg-green-400/30 rounded-full"
            style={{ left: `${abProgress.start}%`, width: `${abProgress.width}%` }}
          />
        )}
        <motion.div
          className="absolute top-0 h-full bg-indigo-500 rounded-full"
          style={{ width: `${progress}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-500 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ left: `calc(${progress}% - 8px)` }}
        />
      </div>

      {/* Time display */}
      <div className="flex items-center justify-between text-xs text-text-muted mb-3">
        <span>{formatTime(currentTime)}</span>
        <div className="flex items-center gap-2">
          {abLoop?.start !== null && abLoop?.start !== undefined && (
            <span className="text-green-600 font-medium">
              A: {formatTime(abLoop.start)}
              {abLoop.end !== null && abLoop.end !== undefined && ` → B: ${formatTime(abLoop.end)}`}
            </span>
          )}
        </div>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost"
            onClick={() => seek(Math.max(0, currentTime - 5))}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Rewind 5 seconds"
          >
            <SkipBack className="w-4 h-4" />
          </Button>

          <Button variant="ghost"
            onClick={togglePlay}
            className="p-3 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-colors shadow-md"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </Button>

          <Button variant="ghost"
            onClick={() => seek(Math.min(duration, currentTime + 5))}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Forward 5 seconds"
          >
            <SkipForward className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          {/* A-B Loop */}
          <Button variant="ghost"
            onClick={handleAbLoop}
            className={`p-2 rounded-full transition-colors ${
              abLoop?.start !== null
                ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            aria-label="A-B Loop"
          >
            <Repeat className="w-4 h-4" />
          </Button>

          {/* Speed */}
          <div className="relative">
            <Button variant="ghost"
              onClick={() => setShowSpeedMenu(!showSpeedMenu)}
              className="px-2 py-1 text-xs font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {speed}x
            </Button>
            {showSpeedMenu && (
              <div className="absolute bottom-full mb-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-10">
                {SPEEDS.map(s => (
                  <Button variant="ghost"
                    key={s}
                    onClick={() => {
                      onSpeedChange?.(s);
                      setShowSpeedMenu(false);
                    }}
                    className={`block w-full px-4 py-1.5 text-sm text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${
                      speed === s ? 'text-indigo-500 font-medium' : ''
                    }`}
                  >
                    {s}x
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Volume */}
          <Button variant="ghost"
            onClick={toggleMute}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
