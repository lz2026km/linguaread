/** Motion duration/elevation tokens mirrored in index.css and tailwind.config.js. */
export const motion = {
  duration: {
    fast: 150,
    base: 300,
    slow: 500,
  },
  ease: {
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    enter: 'cubic-bezier(0, 0, 0.2, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
    spring: 'spring',
  },
} as const;

export type MotionToken = typeof motion;
