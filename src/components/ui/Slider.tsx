import React, { useRef, useCallback, useState } from 'react';

interface SliderProps {
  value: number[];
  onValueChange: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  minStepsBetweenThumbs?: number;
  showLabels?: boolean;
  formatValue?: (value: number) => string;
  /** Accessible name for the slider(s), e.g. "音量". */
  label?: string;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export const Slider: React.FC<SliderProps> = ({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  className = '',
  minStepsBetweenThumbs = 0,
  showLabels = false,
  formatValue,
  label,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<number | null>(null);

  const getPositionFromValue = (val: number): number => {
    return ((val - min) / (max - min)) * 100;
  };

  const getValueFromPosition = (position: number): number => {
    const rawValue = min + (position / 100) * (max - min);
    const stepped = Math.round(rawValue / step) * step;
    return clamp(parseFloat(stepped.toFixed(10)), min, max);
  };

  const getValueFromEvent = (e: MouseEvent | TouchEvent | React.MouseEvent): number => {
    if (!trackRef.current) return min;

    const rect = trackRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? (e.touches[0]?.clientX ?? 0) : e.clientX;
    const position = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);

    return getValueFromPosition(position);
  };

  const applyThumbValue = useCallback(
    (index: number, newValue: number) => {
      const next = [...value];
      next[index] = newValue;
      if (next.length === 2 && minStepsBetweenThumbs > 0) {
        const minDistance = step * minStepsBetweenThumbs;
        if (index === 0) next[0] = Math.min(next[0], next[1] - minDistance);
        if (index === 1) next[1] = Math.max(next[1], next[0] + minDistance);
      }
      next[0] = clamp(next[0], min, max);
      if (next.length > 1) next[1] = clamp(next[1], next[0], max);
      onValueChange(next);
    },
    [value, minStepsBetweenThumbs, step, min, max, onValueChange]
  );

  const handleTrackClick = useCallback(
    (e: React.MouseEvent) => {
      if (disabled) return;

      const newValue = getValueFromEvent(e);
      const distances = value.map((v) => Math.abs(v - newValue));
      const closestIndex = distances.indexOf(Math.min(...distances));
      applyThumbValue(closestIndex, newValue);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [value, applyThumbValue, disabled, min, max, step]
  );

  const handleThumbPointerDown = useCallback(
    (e: React.PointerEvent, index: number) => {
      if (disabled) return;
      e.preventDefault();
      e.stopPropagation();
      setActiveThumb(index);

      const handlePointerMove = (moveEvent: PointerEvent) => {
        applyThumbValue(index, getValueFromEvent(moveEvent));
      };

      const handlePointerUp = () => {
        setActiveThumb(null);
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [applyThumbValue, disabled, min, max, step]
  );

  const handleThumbKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (disabled) return;
    const current = value[index];
    let nextValue: number | null = null;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        nextValue = current + step;
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        nextValue = current - step;
        break;
      case 'PageUp':
        nextValue = current + step * 10;
        break;
      case 'PageDown':
        nextValue = current - step * 10;
        break;
      case 'Home':
        nextValue = min;
        break;
      case 'End':
        nextValue = max;
        break;
      default:
        return;
    }
    e.preventDefault();
    applyThumbValue(index, clamp(nextValue, min, max));
  };

  const getThumbStyle = (index: number): React.CSSProperties => {
    const position = getPositionFromValue(value[index]);
    return {
      left: `${position}%`,
    };
  };

  const getTrackFillStyle = (): React.CSSProperties => {
    if (value.length === 1) {
      return {
        left: 0,
        width: `${getPositionFromValue(value[0])}%`,
      };
    }
    return {
      left: `${getPositionFromValue(value[0])}%`,
      width: `${getPositionFromValue(value[1]) - getPositionFromValue(value[0])}%`,
    };
  };

  return (
    <div className={`relative ${className}`}>
      {showLabels && (
        <div className="mb-2 flex justify-between text-xs text-text-muted">
          <span>{formatValue ? formatValue(min) : min}</span>
          <span>{formatValue ? formatValue(max) : max}</span>
        </div>
      )}

      <div
        ref={trackRef}
        onClick={handleTrackClick}
        className={`relative h-2 rounded-full bg-gray-200 dark:bg-gray-700 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
      >
        <div
          className="absolute h-full rounded-full bg-indigo-600"
          style={getTrackFillStyle()}
        />

        {value.map((val, index) => (
          <div
            key={index}
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={label ? `${label} ${value.length > 1 ? index + 1 : ''}`.trim() : `滑块 ${index + 1}`}
            aria-valuemin={min}
            aria-valuemax={index === 0 && value.length > 1 ? value[1] - step * minStepsBetweenThumbs : max}
            aria-valuenow={val}
            aria-valuetext={formatValue ? formatValue(val) : undefined}
            aria-disabled={disabled || undefined}
            aria-orientation="horizontal"
            onPointerDown={(e) => handleThumbPointerDown(e, index)}
            onKeyDown={(e) => handleThumbKeyDown(e, index)}
            onClick={(e) => e.stopPropagation()}
            style={getThumbStyle(index)}
            className={`absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 ${
              disabled ? 'cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-5 w-5 rounded-full border-2 border-indigo-600 bg-white shadow-md transition-transform ${
                activeThumb === index ? 'scale-110 ring-2 ring-indigo-500/30' : 'hover:scale-110'
              }`}
            />
          </div>
        ))}
      </div>

      {value.length > 0 && (
        <div className="mt-2 flex justify-between">
          {value.map((val, index) => (
            <span key={index} className="text-xs font-medium text-gray-600 dark:text-gray-300">
              {formatValue ? formatValue(val) : val}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Slider;
