import React from 'react';
import { motion } from 'framer-motion';

interface MorphingIconProps {
  from: React.ReactNode;
  to: React.ReactNode;
  isMorphed: boolean;
  duration?: number;
  className?: string;
}

const MorphingIcon: React.FC<MorphingIconProps> = ({
  from,
  to,
  isMorphed,
  duration = 0.3,
  className = '',
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <motion.div
        initial={false}
        animate={{
          opacity: isMorphed ? 0 : 1,
          scale: isMorphed ? 0.5 : 1,
          rotate: isMorphed ? -90 : 0,
        }}
        transition={{ duration, ease: 'easeInOut' }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {from}
      </motion.div>
      <motion.div
        initial={false}
        animate={{
          opacity: isMorphed ? 1 : 0,
          scale: isMorphed ? 1 : 0.5,
          rotate: isMorphed ? 0 : 90,
        }}
        transition={{ duration, ease: 'easeInOut' }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {to}
      </motion.div>
    </div>
  );
};

export default MorphingIcon;
