import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/useApp';

interface TextScrambleProps {
  text: string;
  className?: string;
  speed?: number;
  chars?: string;
  onComplete?: () => void;
  autoStart?: boolean;
}

const defaultChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

const TextScramble: React.FC<TextScrambleProps> = ({
  text,
  className = '',
  speed = 30,
  chars = defaultChars,
  onComplete,
  autoStart = true,
}) => {
  const { darkMode } = useApp();
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const frameRef = useRef<number>();
  const queueRef = useRef<Array<{ from: string; to: string; start: number; end: number }>>([]);
  const frameCountRef = useRef(0);

  const scrambleRef = useRef<() => void>(() => {});

  const scramble = useCallback(() => {
    const queue: typeof queueRef.current = [];
    const oldText = displayText || '';
    const maxLength = Math.max(oldText.length, text.length);

    for (let i = 0; i < maxLength; i++) {
      const from = oldText[i] || '';
      const to = text[i] || '';
      const start = Math.floor(Math.random() * 20);
      const end = start + Math.floor(Math.random() * 20);
      queue.push({ from, to, start, end });
    }

    queueRef.current = queue;
    frameCountRef.current = 0;
    setIsAnimating(true);

    const update = () => {
      let output = '';
      let complete = 0;

      for (let i = 0; i < queueRef.current.length; i++) {
        const { from, to, start, end } = queueRef.current[i];
        if (frameCountRef.current >= end) {
          complete++;
          output += to;
        } else if (frameCountRef.current >= start) {
          if (!output || output[output.length - 1] !== to) {
            output += chars[Math.floor(Math.random() * chars.length)];
          } else {
            output += to;
          }
        } else {
          output += from || '';
        }
      }

      setDisplayText(output);
      frameCountRef.current++;

      if (complete < queueRef.current.length) {
        frameRef.current = requestAnimationFrame(update);
      } else {
        setIsAnimating(false);
        onComplete?.();
      }
    };

    frameRef.current = requestAnimationFrame(update);
  }, [text, chars, onComplete, displayText]);

  scrambleRef.current = scramble;

  useEffect(() => {
    if (autoStart) {
      scrambleRef.current();
    }
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [text, autoStart]);

  return (
    <span
      className={className}
      onClick={!isAnimating ? scramble : undefined}
      style={{ cursor: isAnimating ? 'default' : 'pointer' }}
    >
      {displayText || text}
    </span>
  );
};

export interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnView?: boolean;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  triggerOnView = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!triggerOnView) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [triggerOnView]);

  return (
    <span ref={ref} className={className}>
      {isVisible ? <TextScramble text={text} /> : ''}
    </span>
  );
};

export default TextScramble;

