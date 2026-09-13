import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface NumberFlipProps {
  value: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const NumberFlip: React.FC<NumberFlipProps> = ({
  value,
  duration = 1.5,
  className = '',
  prefix = '',
  suffix = '',
  decimals = 0,
}) => {
  const spring = useSpring(0, { duration: duration * 1000 });
  const display = useTransform(spring, v => `${prefix}${v.toFixed(decimals)}${suffix}`);
  const [displayValue, setDisplayValue] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    spring.set(value);
    const unsubscribe = display.on('change', v => setDisplayValue(v));
    return () => unsubscribe();
  }, [value, spring, display]);

  return (
    <motion.span className={`tabular-nums ${className}`}>
      {displayValue}
    </motion.span>
  );
};

export default NumberFlip;
