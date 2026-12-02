import React, { useRef, useEffect, useCallback } from 'react';

interface AudioWaveformProps {
  isActive: boolean;
  color?: string;
  height?: number;
  barWidth?: number;
  gap?: number;
}

/** Canvas cannot resolve CSS custom properties — resolve them to a literal color. */
function resolveColor(value: string): string {
  const match = value.match(/^var\((--[^)]+)\)$/);
  if (!match) return value;
  try {
    const resolved = getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim();
    return resolved || '#4f46e5';
  } catch {
    return '#4f46e5';
  }
}

const AudioWaveform: React.FC<AudioWaveformProps> = ({
  isActive,
  color = 'var(--chart-indigo)',
  height = 80,
  barWidth = 3,
  gap = 2,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const barsRef = useRef<number[]>([]);
  const targetBarsRef = useRef<number[]>([]);

  const barCount = 32;
  const width = (barWidth + gap) * barCount;

  const initBars = useCallback(() => {
    barsRef.current = new Array(barCount).fill(0);
    targetBarsRef.current = new Array(barCount).fill(0);
  }, [barCount]);

  const generateTargets = useCallback(() => {
    for (let i = 0; i < barCount; i++) {
      if (isActive) {
        const center = barCount / 2;
        const dist = Math.abs(i - center) / center;
        const base = 0.3 + Math.random() * 0.7;
        const falloff = 1 - dist * 0.5;
        targetBarsRef.current[i] = base * falloff;
      } else {
        targetBarsRef.current[i] = 0.05 + Math.random() * 0.05;
      }
    }
  }, [isActive, barCount]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < barCount; i++) {
      const target = targetBarsRef.current[i];
      const current = barsRef.current[i];
      barsRef.current[i] += (target - current) * 0.15;
      const barHeight = barsRef.current[i] * height;
      const x = i * (barWidth + gap);
      const y = (height - barHeight) / 2;

      const resolvedColor = resolveColor(color);
      const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
      gradient.addColorStop(0, resolvedColor);
      gradient.addColorStop(0.5, resolvedColor);
      gradient.addColorStop(1, /^#[0-9a-f]{6}$/i.test(resolvedColor) ? resolvedColor + '80' : resolvedColor);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      const radius = barWidth / 2;
      ctx.roundRect(x, y, barWidth, barHeight, radius);
      ctx.fill();
    }

    animFrameRef.current = requestAnimationFrame(draw);
  }, [height, barWidth, gap, color, barCount]);

  useEffect(() => {
    initBars();
  }, [initBars]);

  useEffect(() => {
    generateTargets();
    const interval = setInterval(generateTargets, isActive ? 100 : 200);
    return () => clearInterval(interval);
  }, [isActive, generateTargets]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = width;
      canvas.height = height;
    }
    animFrameRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [width, height, draw]);

  return (
    <div className="flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="rounded-lg"
        style={{ width, height }}
      />
    </div>
  );
};

export default AudioWaveform;
