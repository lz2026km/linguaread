import React from 'react';
import { motion } from 'framer-motion';

interface FadeStaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

const FadeStagger: React.FC<FadeStaggerProps> = ({
  children,
  staggerDelay = 0.1,
  className = '',
}) => {
  const items = React.Children.toArray(children);

  return (
    <div className={className}>
      {items.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * staggerDelay,
            duration: 0.4,
            ease: 'easeOut',
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
};

export default FadeStagger;
