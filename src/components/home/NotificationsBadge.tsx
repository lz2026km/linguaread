import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';


interface NotificationsBadgeProps {
  count: number;
}

const NotificationsBadge: React.FC<NotificationsBadgeProps> = ({ count }) => {
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const { t } = useTranslation();

  return (
    <Button variant="ghost"
      onClick={() => navigate('/settings/notifications')}
      className={`relative p-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-90 ${
        darkMode
          ? 'text-text-muted hover:text-indigo-400 hover:bg-gray-700'
          : 'text-text-muted hover:text-indigo-600 hover:bg-gray-100'
      }`}
      aria-label={t('notificationsBadge.label', { count, defaultValue: 'Notifications: {{count}}' })}
    >
      <Bell className="w-5 h-5" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-red-500 text-white text-2xs font-bold px-1"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="block"
            >
              {count > 99 ? '99+' : count}
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
};

export default NotificationsBadge;

