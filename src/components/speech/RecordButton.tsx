import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Loader2 } from 'lucide-react';

interface RecordButtonProps {
  isRecording: boolean;
  isProcessing: boolean;
  onClick: () => void;
  size?: number;
}

const RecordButton: React.FC<RecordButtonProps> = ({
  isRecording,
  isProcessing,
  onClick,
  size = 64,
}) => {
  return (
    <div className="relative">
      {isRecording && (
        <motion.div
          className="absolute inset-0 rounded-full bg-red-400"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      {isRecording && (
        <motion.div
          className="absolute inset-0 rounded-full bg-red-400"
          initial={{ scale: 1, opacity: 0.4 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
        />
      )}
      <motion.button
        onClick={onClick}
        disabled={isProcessing}
        className={`relative z-10 rounded-full flex items-center justify-center transition-colors ${
          isRecording
            ? 'bg-red-500 hover:bg-red-600'
            : isProcessing
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700'
        } text-white shadow-lg`}
        style={{ width: size, height: size }}
        whileTap={!isProcessing ? { scale: 0.92 } : undefined}
        whileHover={!isProcessing ? { scale: 1.05 } : undefined}
        animate={
          isRecording
            ? { scale: [1, 1.05, 1] }
            : undefined
        }
        transition={
          isRecording
            ? { duration: 0.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.15 }
        }
      >
        {isProcessing ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Loader2 size={size * 0.4} />
          </motion.div>
        ) : (
          <Mic size={size * 0.4} />
        )}
      </motion.button>
    </div>
  );
};

export default RecordButton;
