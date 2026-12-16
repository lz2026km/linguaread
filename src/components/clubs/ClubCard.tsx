import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface ClubCardProps {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  memberCount: number;
  postCount: number;
  category: string;
  isJoined: boolean;
  onClick: () => void;
}

const ClubCard: React.FC<ClubCardProps> = ({
  name,
  description,
  coverImage,
  memberCount,
  postCount,
  category,
  isJoined,
  onClick,
}) => {
  const { darkMode } = useApp();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={name}
      aria-haspopup="dialog"
      className={`rounded-card overflow-hidden border cursor-pointer transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      }`}
    >
      <div className="relative h-28 overflow-hidden">
        <img
          src={coverImage}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="112"><rect width="400" height="112" fill="%236366f1"/><text x="200" y="60" text-anchor="middle" fill="white" font-size="20">${name}</text></svg>`
            )}`;
          }}
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-indigo-500 text-white">
            {category}
          </span>
        </div>
        {isJoined && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500 text-white">
              已加入            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className={`font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {name}
        </h3>
        <p className={`text-sm line-clamp-2 mb-3 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500'}`}>
          {description}
        </p>

        <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-300">
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" aria-hidden="true" />
            {memberCount} 成员
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" aria-hidden="true" />
            {postCount} 帖子
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ClubCard;

