import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Gift, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';


interface SeasonalEvent {
  name: string;
  endDate: string;
  description: string;
  reward: string;
}

interface SeasonalEventBannerProps {
  event: SeasonalEvent;
  onJoin?: () => void;
}

const SeasonalEventBanner: React.FC<SeasonalEventBannerProps> = ({ event, onJoin }) => {
  const { t } = useTranslation();

  const getTimeRemaining = (): string => {
    const now = new Date();
    const end = new Date(event.endDate);
    const diffMs = end.getTime() - now.getTime();
    if (diffMs <= 0) return 'Ended';

    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${mins}m left`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-card mb-6"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400" />
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-yellow-200" />
              <h3 className="text-lg font-bold text-white">{event.name}</h3>
            </div>
            <p className="text-sm text-white mb-2">{event.description}</p>
            <div className="flex items-center gap-4 text-xs text-white">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {getTimeRemaining()}
              </span>
              <span className="flex items-center gap-1">
                <Gift className="w-3.5 h-3.5" />
                {event.reward}
              </span>
            </div>
          </div>

          <Button variant="outline"
            onClick={onJoin}
            className="flex-shrink-0 px-5 py-2.5 bg-white text-violet-600 font-semibold rounded-control hover:bg-white/90 transition-colors shadow-lg"
          >
            Join Event
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default SeasonalEventBanner;
