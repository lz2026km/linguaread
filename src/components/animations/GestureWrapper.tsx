import React, { useRef, useEffect, useState, useCallback, ReactNode } from 'react';
import { motion, PanInfo } from 'framer-motion';

interface GestureWrapperProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onPinch?: (scale: number) => void;
  onLongPress?: () => void;
  onTap?: () => void;
  swipeThreshold?: number;
  longPressDelay?: number;
  className?: string;
  disabled?: boolean;
}

const GestureWrapper: React.FC<GestureWrapperProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  onPinch,
  onLongPress,
  onTap,
  swipeThreshold = 50,
  longPressDelay = 500,
  className = '',
  disabled = false,
}) => {
  const longPressTimer = useRef<ReturnType<typeof setTimeout>>();
  const [isLongPressing, setIsLongPressing] = useState(false);
  const startPos = useRef({ x: 0, y: 0 });
  const initialDistance = useRef(0);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (disabled) return;
    startPos.current = { x: e.clientX, y: e.clientY };

    longPressTimer.current = setTimeout(() => {
      setIsLongPressing(true);
      onLongPress?.();
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, longPressDelay);
  }, [disabled, longPressDelay, onLongPress]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (disabled) return;

    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }

    if (!isLongPressing) {
      const dx = e.clientX - startPos.current.x;
      const dy = e.clientY - startPos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 10) {
        onTap?.();
      }
    }

    setIsLongPressing(false);
  }, [disabled, isLongPressing, onTap]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (disabled || isLongPressing) return;

    const dx = e.clientX - startPos.current.x;
    const dy = e.clientY - startPos.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 10 && longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  }, [disabled, isLongPressing]);

  const handleDragEnd = useCallback((_: any, info: PanInfo) => {
    if (disabled) return;

    const { offset, velocity } = info;
    const swipe = Math.abs(offset.x) * velocity.x;
    const swipeY = Math.abs(offset.y) * velocity.y;

    if (Math.abs(offset.x) > swipeThreshold) {
      if (offset.x > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    } else if (Math.abs(offset.y) > swipeThreshold) {
      if (offset.y > 0) {
        onSwipeDown?.();
      } else {
        onSwipeUp?.();
      }
    }
  }, [disabled, swipeThreshold, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown]);

  useEffect(() => {
    return () => {
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      initialDistance.current = Math.sqrt(dx * dx + dy * dy);
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2 && initialDistance.current > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const currentDistance = Math.sqrt(dx * dx + dy * dy);
      const scale = currentDistance / initialDistance.current;
      onPinch?.(scale);
    }
  }, [onPinch]);

  return (
    <motion.div
      drag={!disabled}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.5}
      onDragEnd={handleDragEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      className={`touch-manipulation select-none ${className} ${
        isLongPressing ? 'opacity-80' : ''
      }`}
    >
      {children}
    </motion.div>
  );
};

export interface SwipeableProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  className?: string;
}

export const Swipeable: React.FC<SwipeableProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  className = '',
}) => {
  return (
    <GestureWrapper
      onSwipeLeft={onSwipeLeft}
      onSwipeRight={onSwipeRight}
      className={className}
    >
      {children}
    </GestureWrapper>
  );
};

export default GestureWrapper;
