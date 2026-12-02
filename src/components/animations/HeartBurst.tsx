import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeartBurstProps {
  trigger: boolean;
  count?: number;
  color?: string;
}

const HeartBurst: React.FC<HeartBurstProps> = ({
  trigger,
  count = 8,
  color = 'var(--color-danger)',
}) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; scale: number; rotation: number }>>([]);

  useEffect(() => {
    if (!trigger) return;

    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 120,
      y: (Math.random() - 0.5) * 120,
      scale: 0.5 + Math.random() * 1,
      rotation: Math.random() * 360,
    }));

    setParticles(newParticles);
    const timer = setTimeout(() => setParticles([]), 800);
    return () => clearTimeout(timer);
  }, [trigger, count]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <AnimatePresence>
        {particles.map(particle => (
          <motion.span
            key={particle.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: 0,
              x: particle.x,
              y: particle.y,
              scale: particle.scale,
              rotate: particle.rotation,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute text-lg pointer-events-none"
            style={{ color }}
          >
            ♥
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default HeartBurst;
