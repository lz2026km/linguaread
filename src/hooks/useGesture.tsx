import { useState, useEffect, useCallback, useRef } from 'react';

interface GestureState {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  deltaX: number;
  deltaY: number;
  distance: number;
  direction: 'left' | 'right' | 'up' | 'down' | null;
  velocity: number;
  isDragging: boolean;
}

interface UseGestureOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onPinch?: (scale: number) => void;
  onLongPress?: () => void;
  onTap?: () => void;
  onDoubleTap?: () => void;
  swipeThreshold?: number;
  longPressDelay?: number;
}

interface UseGestureReturn {
  gestureState: GestureState;
  bind: {
    onTouchStart: (e: React.TouchEvent) => void;
    onTouchMove: (e: React.TouchEvent) => void;
    onTouchEnd: (e: React.TouchEvent) => void;
    onMouseDown: (e: React.MouseEvent) => void;
    onMouseMove: (e: React.MouseEvent) => void;
    onMouseUp: (e: React.MouseEvent) => void;
  };
  isGesturing: boolean;
}

const initialState: GestureState = {
  startX: 0,
  startY: 0,
  currentX: 0,
  currentY: 0,
  deltaX: 0,
  deltaY: 0,
  distance: 0,
  direction: null,
  velocity: 0,
  isDragging: false,
};

const useGesture = (options: UseGestureOptions = {}): UseGestureReturn => {
  const {
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    onPinch,
    onLongPress,
    onTap,
    onDoubleTap,
    swipeThreshold = 50,
    longPressDelay = 500,
  } = options;

  const [gestureState, setGestureState] = useState<GestureState>(initialState);
  const [isGesturing, setIsGesturing] = useState(false);
  const startTimeRef = useRef(0);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const initialDistanceRef = useRef(0);
  const lastTapRef = useRef(0);
  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const handleStart = useCallback((x: number, y: number) => {
    startTimeRef.current = Date.now();
    setIsGesturing(true);

    setGestureState({
      startX: x,
      startY: y,
      currentX: x,
      currentY: y,
      deltaX: 0,
      deltaY: 0,
      distance: 0,
      direction: null,
      velocity: 0,
      isDragging: false,
    });

    longPressTimerRef.current = setTimeout(() => {
      onLongPress?.();
    }, longPressDelay);
  }, [onLongPress, longPressDelay]);

  const handleMove = useCallback((x: number, y: number) => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }

    setGestureState(prev => {
      const deltaX = x - prev.startX;
      const deltaY = y - prev.startY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const elapsed = Date.now() - startTimeRef.current;
      const velocity = elapsed > 0 ? distance / elapsed : 0;

      let direction: GestureState['direction'] = null;
      if (distance > 10) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          direction = deltaX > 0 ? 'right' : 'left';
        } else {
          direction = deltaY > 0 ? 'down' : 'up';
        }
      }

      return {
        ...prev,
        currentX: x,
        currentY: y,
        deltaX,
        deltaY,
        distance,
        direction,
        velocity,
        isDragging: distance > 10,
      };
    });
  }, []);

  const handleEnd = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }

    const now = Date.now();
    const elapsed = now - startTimeRef.current;

    setGestureState(prev => {
      if (prev.distance < 10 && elapsed < 300) {
        const timeSinceLastTap = now - lastTapRef.current;
        if (timeSinceLastTap < 300) {
          onDoubleTap?.();
          lastTapRef.current = 0;
          if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
        } else {
          lastTapRef.current = now;
          tapTimeoutRef.current = setTimeout(() => {
            onTap?.();
          }, 300);
        }
      } else if (prev.distance > swipeThreshold) {
        switch (prev.direction) {
          case 'left': onSwipeLeft?.(); break;
          case 'right': onSwipeRight?.(); break;
          case 'up': onSwipeUp?.(); break;
          case 'down': onSwipeDown?.(); break;
        }
      }

      return { ...prev, isDragging: false };
    });

    setIsGesturing(false);
  }, [swipeThreshold, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown, onTap, onDoubleTap]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleStart(touch.clientX, touch.clientY);

    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      initialDistanceRef.current = Math.sqrt(dx * dx + dy * dy);
    }
  }, [handleStart]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      handleMove(touch.clientX, touch.clientY);
    } else if (e.touches.length === 2 && initialDistanceRef.current > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const currentDistance = Math.sqrt(dx * dx + dy * dy);
      const scale = currentDistance / initialDistanceRef.current;
      onPinch?.(scale);
    }
  }, [handleMove, onPinch]);

  const handleTouchEnd = useCallback(() => {
    handleEnd();
    initialDistanceRef.current = 0;
  }, [handleEnd]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    handleStart(e.clientX, e.clientY);
  }, [handleStart]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    handleMove(e.clientX, e.clientY);
  }, [handleMove]);

  const handleMouseUp = useCallback(() => {
    handleEnd();
  }, [handleEnd]);

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
    };
  }, []);

  return {
    gestureState,
    bind: {
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd,
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: handleMouseUp,
    },
    isGesturing,
  };
};

export default useGesture;
