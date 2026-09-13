import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface AudioPlayerProps {
  src: string;
  title?: string;
  subtitle?: string;
  showWaveform?: boolean;
  className?: string;
}

export function AudioPlayer({
  src,
  title,
  subtitle,
  showWaveform = true,
  className = "",
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [waveformData] = useState(() => Array.from({ length: 50 }, () => Math.random() * 0.8 + 0.2));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 ${className}`}>
      <audio ref={audioRef} src={src} />

      {title && (
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h4>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
      )}

      {showWaveform && (
        <div className="h-16 flex items-center justify-center gap-[2px] mb-3">
          {waveformData.map((height, index) => {
            const isActive = (index / waveformData.length) * 100 <= progress;
            return (
              <motion.div
                key={index}
                className={`w-1 rounded-full ${isActive ? "bg-indigo-500" : "bg-gray-300 dark:bg-gray-600"}`}
                style={{ height: `${height * 100}%` }}
                animate={
                  isPlaying && isActive
                    ? { scaleY: [1, 1.2, 1] }
                    : { scaleY: 1 }
                }
                transition={{ duration: 0.3, delay: index * 0.01 }}
              />
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-3">
        <motion.button
          onClick={togglePlay}
          className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isPlaying ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </motion.button>

        <div className="flex-1">
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden cursor-pointer">
            <motion.div
              className="h-full bg-indigo-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <span className="text-xs text-gray-500 min-w-[80px] text-right">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
    </div>
  );
}
