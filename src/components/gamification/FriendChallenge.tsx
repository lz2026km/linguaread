import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Swords, Clock, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Avatar from '../ui/Avatar';
import ProgressBar from '../ui/ProgressBar';
import Button from '../ui/Button';


interface FriendChallenge {
  id: string;
  type: 'reading-race' | 'quiz-battle' | 'streak-competition';
  challengerName: string;
  challengerAvatar?: string;
  challengerProgress: number;
  opponentName: string;
  opponentAvatar?: string;
  opponentProgress: number;
  status: 'pending' | 'active' | 'completed';
  winner?: 'challenger' | 'opponent' | 'draw';
  target: number;
  startDate: string;
  endDate: string;
}

interface FriendChallengeProps {
  challenge: FriendChallenge;
  onAccept?: (id: string) => void;
  onDecline?: (id: string) => void;
}

const challengeIcons = {
  'reading-race': '📖',
  'quiz-battle': '🧠',
  'streak-competition': '🔥',
};

const FriendChallengeCard: React.FC<FriendChallengeProps> = ({
  challenge,
  onAccept,
  onDecline,
}) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const getChallengeTypeLabel = useCallback(() => {
    switch (challenge.type) {
      case 'reading-race':
        return 'Reading Race';
      case 'quiz-battle':
        return 'Quiz Battle';
      case 'streak-competition':
        return 'Streak Competition';
    }
  }, [challenge.type]);

  const getTimeRemaining = (): string => {
    const now = new Date();
    const end = new Date(challenge.endDate);
    const diffMs = end.getTime() - now.getTime();
    if (diffMs <= 0) return 'Ended';
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return `${days}d left`;
  };

  const getProgressPercentage = (progress: number): number => {
    return Math.min(100, Math.round((progress / challenge.target) * 100));
  };

  const renderWinner = () => {
    if (challenge.status !== 'completed' || !challenge.winner) return null;

    if (challenge.winner === 'draw') {
      return (
        <div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-control">
          <span className="text-lg">🤝</span>
          <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">It's a Draw!</span>
        </div>
      );
    }

    const winnerName =
      challenge.winner === 'challenger' ? challenge.challengerName : challenge.opponentName;

    return (
      <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-control">
        <Trophy className="w-5 h-5 text-yellow-500" />
        <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">
          {winnerName} wins!
        </span>
      </div>
    );
  };

  return (
    <motion.div
      layout
      className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{challengeIcons[challenge.type]}</span>
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {getChallengeTypeLabel()}
              </h3>
              <span className="text-2xs text-text-muted flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {getTimeRemaining()}
              </span>
            </div>
          </div>
          {challenge.status === 'pending' && (
            <span className="px-2 py-0.5 text-2xs font-medium bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 rounded-full">
              Pending
            </span>
          )}
          {challenge.status === 'active' && (
            <span className="px-2 py-0.5 text-2xs font-medium bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 rounded-full">
              Active
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 text-center">
            <Avatar name={challenge.challengerName} src={challenge.challengerAvatar} size="md" />
            <p className="text-xs font-medium text-gray-700 dark:text-text-muted mt-1 truncate">
              {challenge.challengerName}
            </p>
            <p className="text-lg font-bold text-indigo-500">{challenge.challengerProgress}</p>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Swords className="w-6 h-6 text-text-muted dark:text-gray-600" />
            <span className="text-2xs text-text-muted">VS</span>
          </div>

          <div className="flex-1 text-center">
            <Avatar name={challenge.opponentName} src={challenge.opponentAvatar} size="md" />
            <p className="text-xs font-medium text-gray-700 dark:text-text-muted mt-1 truncate">
              {challenge.opponentName}
            </p>
            <p className="text-lg font-bold text-pink-500">{challenge.opponentProgress}</p>
          </div>
        </div>

        <div className="space-y-2 mb-3">
          <ProgressBar
            value={challenge.challengerProgress}
            max={challenge.target}
            color="indigo"
            showPercentage={false}
          />
          <ProgressBar
            value={challenge.opponentProgress}
            max={challenge.target}
            color="pink"
            showPercentage={false}
          />
        </div>

        {renderWinner()}

        {challenge.status === 'pending' && (
          <div className="flex gap-2 mt-3">
            <Button variant="success"
              onClick={() => onAccept?.(challenge.id)}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-green-500 text-white text-xs font-medium rounded-control hover:bg-green-600 transition-colors"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Accept
            </Button>
            <Button variant="ghost"
              onClick={() => onDecline?.(challenge.id)}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-text-muted text-xs font-medium rounded-control hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" />
              Decline
            </Button>
          </div>
        )}

        {challenge.status === 'completed' && (
          <Button variant="ghost"
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-center gap-1 text-xs text-indigo-500 hover:text-indigo-600 mt-2"
          >
            Details
            <ArrowRight className={`w-3 h-3 transition-transform ${expanded ? 'rotate-90' : ''}`} />
          </Button>
        )}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-gray-100 dark:border-gray-700"
          >
            <div className="p-4 space-y-2 text-xs text-text-muted">
              <p>
                Started: {new Date(challenge.startDate).toLocaleDateString()}
              </p>
              <p>
                Ended: {new Date(challenge.endDate).toLocaleDateString()}
              </p>
              <p>Target: {challenge.target}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FriendChallengeCard;
