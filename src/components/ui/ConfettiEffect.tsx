import React, { useEffect, useRef } from 'react';
import { colors } from '../../utils/tokens/colors';

interface ConfettiEffectProps {
  active: boolean;
  onComplete?: () => void;
}

const COLORS = [
  colors.danger[500],
  colors.accent[500],
  colors.secondary[600],
  colors.primary[600],
  colors.primary[400],
  colors.success[500],
  colors.warning[400],
  colors.warning[500],
];
const PIECE_COUNT = 40;

function createPieces() {
  return Array.from({ length: PIECE_COUNT }, () => ({
    x: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: Math.random() * 0.4,
    duration: 1.5 + Math.random() * 1,
    rotation: Math.random() * 360,
    size: 6 + Math.random() * 6,
  }));
}

const ConfettiEffect: React.FC<ConfettiEffectProps> = ({ active, onComplete }) => {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!active) return;
    timerRef.current = setTimeout(() => onComplete?.(), 2000);
    return () => clearTimeout(timerRef.current);
  }, [active, onComplete]);

  if (!active) return null;

  const pieces = createPieces();

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
      {pieces.map((p, i) => (
        <div
          key={i}
          className="absolute top-0"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.color,
            borderRadius: 2,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
      <style>{`
        @keyframes confetti-fall {
          0% { opacity: 1; transform: translateY(0) rotate(0deg); }
          100% { opacity: 0; transform: translateY(100vh) rotate(720deg); }
        }
      `}</style>
    </div>
  );
};

export default ConfettiEffect;
