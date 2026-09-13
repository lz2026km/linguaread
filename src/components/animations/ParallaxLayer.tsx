import React, { useRef, useEffect, useState, useCallback, ReactNode } from 'react';
import { useApp } from '../../context/useApp';

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  offset?: number;
}

const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  speed = 0.5,
  direction = 'up',
  className = '',
  offset = 0,
}) => {
  const { darkMode } = useApp();
  const elementRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('translate3d(0, 0, 0)');

  const handleScroll = useCallback(() => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const elementTop = rect.top + scrollY;
    const relativeScroll = scrollY - elementTop + window.innerHeight;
    const progress = relativeScroll / (window.innerHeight + rect.height);

    const clampedProgress = Math.max(0, Math.min(1, progress));
    const offsetValue = (clampedProgress - 0.5) * speed * 100 + offset;

    let newTransform = '';
    switch (direction) {
      case 'up':
        newTransform = `translate3d(0, ${-offsetValue}px, 0)`;
        break;
      case 'down':
        newTransform = `translate3d(0, ${offsetValue}px, 0)`;
        break;
      case 'left':
        newTransform = `translate3d(${-offsetValue}px, 0, 0)`;
        break;
      case 'right':
        newTransform = `translate3d(${offsetValue}px, 0, 0)`;
        break;
    }

    setTransform(newTransform);
  }, [speed, direction, offset]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [handleScroll]);

  return (
    <div
      ref={elementRef}
      className={`will-change-transform ${className}`}
      style={{ transform }}
    >
      {children}
    </div>
  );
};

export interface ParallaxSectionProps {
  children: ReactNode;
  bgSpeed?: number;
  contentSpeed?: number;
  className?: string;
  overlay?: boolean;
}

export const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  children,
  bgSpeed = 0.3,
  contentSpeed = 0.1,
  className = '',
  overlay = false,
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <ParallaxLayer speed={bgSpeed} className="absolute inset-0">
        <div className="w-full h-[120%] -top-[10%]" />
      </ParallaxLayer>

      {overlay && (
        <div className="absolute inset-0 bg-black/30" />
      )}

      <ParallaxLayer speed={contentSpeed} className="relative z-10">
        {children}
      </ParallaxLayer>
    </div>
  );
};

export default ParallaxLayer;

