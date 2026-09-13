import { useState, useCallback } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";

interface Card {
  id: string | number;
  title: string;
  subtitle?: string;
  color?: string;
  icon?: React.ReactNode;
}

interface CardStackProps {
  cards: Card[];
  onDismiss?: (card: Card, direction: "left" | "right") => void;
  onCardClick?: (card: Card) => void;
  maxVisible?: number;
  className?: string;
}

export function CardStack({
  cards,
  onDismiss,
  onCardClick,
  maxVisible = 3,
  className = "",
}: CardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-200, 0, 200], [0.5, 1, 0.5]);
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);
  const acceptOpacity = useTransform(x, [0, 100], [0, 1]);
  const rejectOpacity = useTransform(x, [-100, 0], [1, 0]);

  const visibleCards = cards.slice(currentIndex, currentIndex + maxVisible);

  const handleDragEnd = useCallback(
    (_: never, info: PanInfo) => {
      const threshold = 100;
      if (Math.abs(info.offset.x) > threshold) {
        const direction = info.offset.x > 0 ? "right" : "left";
        onDismiss?.(cards[currentIndex], direction);
        setCurrentIndex((prev) => prev + 1);
      }
      x.set(0);
    },
    [cards, currentIndex, onDismiss, x]
  );

  if (visibleCards.length === 0) {
    return (
      <div className={`flex items-center justify-center h-64 ${className}`}>
        <p className="text-gray-500 dark:text-gray-400">No more cards</p>
      </div>
    );
  }

  return (
    <div className={`relative h-64 w-full max-w-sm mx-auto ${className}`}>
      {visibleCards.map((card, index) => {
        const isTop = index === 0;
        const scale = 1 - index * 0.05;
        const yOffset = index * 8;

        return (
          <motion.div
            key={card.id}
            className="absolute inset-0 rounded-2xl shadow-xl cursor-grab active:cursor-grabbing"
            style={{
              backgroundColor: card.color || "rgb(255 255 255)",
              x: isTop ? x : 0,
              opacity: isTop ? opacity : 1,
              rotate: isTop ? rotate : 0,
              scale,
              y: yOffset,
              zIndex: visibleCards.length - index,
            }}
            drag={isTop ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={isTop ? handleDragEnd : undefined}
            onClick={() => isTop && onCardClick?.(card)}
            whileTap={isTop ? { scale: 0.98 } : undefined}
            initial={false}
            animate={{
              scale,
              y: yOffset,
            }}
          >
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
              {card.icon && (
                <div className="mb-4 text-4xl">{card.icon}</div>
              )}
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                {card.title}
              </h3>
              {card.subtitle && (
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  {card.subtitle}
                </p>
              )}
            </div>

            {isTop && (
              <>
                <motion.div
                  className="absolute top-4 right-4 px-3 py-1 text-sm font-bold text-green-500 border-2 border-green-500 rounded-lg"
                  style={{ opacity: acceptOpacity }}
                >
                  ACCEPT
                </motion.div>
                <motion.div
                  className="absolute top-4 left-4 px-3 py-1 text-sm font-bold text-red-500 border-2 border-red-500 rounded-lg"
                  style={{ opacity: rejectOpacity }}
                >
                  REJECT
                </motion.div>
              </>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
