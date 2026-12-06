import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

interface CarouselProps {
  items: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  /** Accessible name for the carousel region. */
  label?: string;
  className?: string;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  autoPlay = false,
  interval = 5000,
  showDots = true,
  showArrows = true,
  label = '轮播图',
  className = '',
}) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const total = items.length;

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setCurrent(((index % total) + total) % total);
    },
    [total]
  );

  const next = useCallback(() => goTo(current + 1), [goTo, current]);
  const prev = useCallback(() => goTo(current - 1), [goTo, current]);

  useEffect(() => {
    if (!autoPlay || paused || prefersReducedMotion || total <= 1) return;
    const timer = setInterval(() => setCurrent((prevIndex) => (prevIndex + 1) % total), interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, paused, prefersReducedMotion, total]);

  // Keep the index valid if the item list shrinks.
  useEffect(() => {
    if (current >= total) setCurrent(0);
  }, [current, total]);

  if (total === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        if (Math.abs(delta) > 50) {
          if (delta < 0) next();
          else prev();
        }
        touchStartX.current = null;
      }}
      className={`relative w-full overflow-hidden rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${className}`}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${total}`}
              aria-hidden={i !== current}
              className="w-full flex-shrink-0"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {showArrows && total > 1 && (
        <>
          <Button
            variant="ghost"
            onClick={prev}
            aria-label="上一张"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 p-0 text-gray-800 shadow-lg hover:bg-white dark:bg-gray-800/80 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            onClick={next}
            aria-label="下一张"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 p-0 text-gray-800 shadow-lg hover:bg-white dark:bg-gray-800/80 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </>
      )}

      {showDots && total > 1 && (
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2">
          {items.map((_, i) => (
            <Button
              variant="ghost"
              key={i}
              onClick={() => goTo(i)}
              aria-label={`第 ${i + 1} 张`}
              aria-current={i === current ? 'true' : undefined}
              className="flex h-11 min-w-11 items-center justify-center p-0 hover:bg-transparent"
            >
              <span
                aria-hidden="true"
                className={`h-2 rounded-full transition-all ${
                  i === current ? 'w-6 bg-white' : 'w-2 bg-white/50'
                }`}
              />
            </Button>
          ))}
        </div>
      )}

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        第 {current + 1} 张，共 {total} 张
      </div>
    </div>
  );
};

export default Carousel;
