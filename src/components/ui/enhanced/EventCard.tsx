import { motion } from "framer-motion";

interface EventCardProps {
  title: string;
  description?: string;
  date: string;
  time?: string;
  type?: "tournament" | "workshop" | "meetup" | "challenge";
  participants?: number;
  maxParticipants?: number;
  joined?: boolean;
  onJoin?: () => void;
  onClick?: () => void;
  className?: string;
}

const typeStyles = {
  tournament: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-600 dark:text-red-400", icon: "🏆" },
  workshop: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400", icon: "📚" },
  meetup: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-600 dark:text-green-400", icon: "👥" },
  challenge: { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-600 dark:text-purple-400", icon: "⚡" },
};

export function EventCard({
  title,
  description,
  date,
  time,
  type = "meetup",
  participants,
  maxParticipants,
  joined = false,
  onJoin,
  onClick,
  className = "",
}: EventCardProps) {
  const styles = typeStyles[type];

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl ${styles.bg} flex items-center justify-center text-lg`}>
          {styles.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{title}</h3>
          <p className="text-xs text-gray-500">{date}{time ? ` • ${time}` : ""}</p>
        </div>
        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${styles.bg} ${styles.text}`}>
          {type}
        </span>
      </div>

      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">{description}</p>
      )}

      <div className="flex items-center justify-between">
        {participants !== undefined && maxParticipants !== undefined && (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {Array.from({ length: Math.min(participants, 3) }).map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 border-2 border-white dark:border-gray-800" />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              {participants}/{maxParticipants}
            </span>
          </div>
        )}

        {joined ? (
          <span className="text-sm font-semibold text-green-600 dark:text-green-400">Joined</span>
        ) : (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onJoin?.();
            }}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Join
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
