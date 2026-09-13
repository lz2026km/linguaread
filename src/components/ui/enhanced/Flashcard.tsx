import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FlashcardProps {
  front: string;
  back: string;
  frontLabel?: string;
  backLabel?: string;
  onFlip?: (isFlipped: boolean) => void;
  className?: string;
}

export function Flashcard({
  front,
  back,
  frontLabel = "Question",
  backLabel = "Answer",
  onFlip,
  className = "",
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    onFlip?.(!isFlipped);
  };

  return (
    <div className={`perspective-1000 ${className}`} style={{ perspective: "1000px" }}>
      <motion.div
        className="relative w-full h-64 cursor-pointer"
        onClick={handleFlip}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 rounded-2xl bg-white dark:bg-gray-800 shadow-xl p-6 flex flex-col"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-xs font-semibold text-indigo-500 uppercase mb-4">{frontLabel}</span>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-lg font-medium text-gray-800 dark:text-gray-100 text-center">{front}</p>
          </div>
          <div className="flex items-center justify-center gap-1 text-gray-400">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-xs">Tap to flip</span>
          </div>
        </div>

        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl p-6 flex flex-col"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-xs font-semibold text-white/70 uppercase mb-4">{backLabel}</span>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-lg font-medium text-white text-center">{back}</p>
          </div>
          <div className="flex items-center justify-center gap-1 text-white/50">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-xs">Tap to flip back</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
