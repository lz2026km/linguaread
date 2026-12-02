import React, { useRef, useCallback, useState, useEffect } from 'react';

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
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<number | null>(null);

  const getPositionFromValue = (val: number): number => {
    return ((val - min) / (max - min)) * 100;
  };

  const getValueFromPosition = (position: number): number => {
    const rawValue = min + (position / 100) * (max - min);
    const stepped = Math.round(rawValue / step) * step;
    return Math.min(max, Math.max(min, parseFloat(stepped.toFixed(10))));
  };

  const getValueFromEvent = (e: MouseEvent | TouchEvent | React.MouseEvent): number => {
    if (!trackRef.current) return min;

    const rect = trackRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));

    return getValueFromPosition(position);
  };

  const handleTrackClick = useCallback(
    (e: React.MouseEvent) => {
      if (disabled) return;

      const newValue = getValueFromEvent(e);
      const distances = value.map((v) => Math.abs(v - newValue));
      const closestIndex = distances.indexOf(Math.min(...distances));

      const newValueArray = [...value];
      newValueArray[closestIndex] = newValue;

      if (value.length === 2 && minStepsBetweenThumbs > 0) {
        const minDistance = step * minStepsBetweenThumbs;
        if (Math.abs(newValueArray[0] - newValueArray[1]) < minDistance) {
          return;
        }
      }

      onValueChange(newValueArray);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [value, onValueChange, disabled, min, max, step, minStepsBetweenThumbs]
  );

  const handleThumbMouseDown = useCallback(
    (e: React.MouseEvent, index: number) => {
      if (disabled) return;
      e.preventDefault();
      setActiveThumb(index);

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const newValue = getValueFromEvent(moveEvent);

        const newValueArray = [...value];
        newValueArray[index] = newValue;

        if (value.length === 2 && minStepsBetweenThumbs > 0) {
          const minDistance = step * minStepsBetweenThumbs;
          if (index === 0 && newValueArray[0] > newValueArray[1] - minDistance) {
            newValueArray[0] = newValueArray[1] - minDistance;
          }
          if (index === 1 && newValueArray[1] < newValueArray[0] + minDistance) {
            newValueArray[1] = newValueArray[0] + minDistance;
          }
        }

        onValueChange(newValueArray);
      };

      const handleMouseUp = () => {
        setActiveThumb(null);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [value, onValueChange, disabled, min, max, step, minStepsBetweenThumbs]
  );

  const getThumbStyle = (index: number): React.CSSProperties => {
    const position = getPositionFromValue(value[index]);
    return {
      left: `${position}%`,
      transform: 'translateX(-50%)',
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
        <div className="flex justify-between text-xs text-text-muted mb-2">
          <span>{formatValue ? formatValue(min) : min}</span>
          <span>{formatValue ? formatValue(max) : max}</span>
        </div>
      )}

      <div
        ref={trackRef}
        className={`relative h-2 rounded-full bg-gray-200 dark:bg-gray-700 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={handleTrackClick}
      >
        <div
          className="absolute h-full bg-primary rounded-full"
          style={getTrackFillStyle()}
        />

        {value.map((val, index) => (
          <div
            key={index}
            className="absolute top-1/2 -translate-y-1/2"
            style={getThumbStyle(index)}
          >
            <div
              onMouseDown={(e) => handleThumbMouseDown(e, index)}
              className={`w-5 h-5 rounded-full bg-white border-2 border-primary shadow-md cursor-grab active:cursor-grabbing transition-transform
                ${activeThumb === index ? 'scale-110 ring-2 ring-primary/30' : 'hover:scale-110'}
                ${disabled ? 'cursor-not-allowed' : ''}`}
            />
          </div>
        ))}
      </div>

      {value.length > 0 && (
        <div className="flex justify-between mt-2">
          {value.map((val, index) => (
            <span key={index} className="text-xs font-medium text-gray-600 dark:text-text-muted">
              {formatValue ? formatValue(val) : val}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Slider;
