import React, { useRef, useState, useCallback, useEffect, ReactNode } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useApp } from '../../context/useApp';
import Button from '../ui/Button';


interface MagneticHoverProps {
  children: ReactNode;
  strength?: number;
  range?: number;
  className?: string;
  disabled?: boolean;
}

const MagneticHover: React.FC<MagneticHoverProps> = ({
  children,
  strength = 0.3,
  range = 30,
  className = '',
  disabled = false,
}) => {
  const { darkMode } = useApp();
  const elementRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(springY, [-range, range], [5, -5]);
  const rotateY = useTransform(springX, [-range, range], [-5, 5]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    if (distance > range * 2) return;

    x.set(deltaX * strength);
    y.set(deltaY * strength);
  }, [disabled, strength, range, x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={elementRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

export interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  disabled = false,
}) => {
  const { darkMode } = useApp();

  const variantClasses = {
    primary: 'bg-indigo-500 text-white hover:bg-indigo-600',
    secondary: darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200',
    ghost: darkMode ? 'text-text-muted hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3 text-base',
  };

  return (
    <MagneticHover strength={0.2} disabled={disabled}>
      <Button variant="ghost"
        onClick={onClick}
        disabled={disabled}
        className={`rounded-control font-medium transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      >
        {children}
      </Button>
    </MagneticHover>
  );
};

export default MagneticHover;

