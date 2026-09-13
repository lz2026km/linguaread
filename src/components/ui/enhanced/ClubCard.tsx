import { motion } from "framer-motion";

interface ClubCardProps {
  name: string;
  description?: string;
  members: number;
  avatar?: string;
  joined?: boolean;
  onJoin?: () => void;
  onClick?: () => void;
  className?: string;
}

export function ClubCard({
  name,
  description,
  members,
  avatar,
  joined = false,
  onJoin,
  onClick,
  className = "",
}: ClubCardProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-4">
        {avatar ? (
          <img src={avatar} alt={name} className="w-12 h-12 rounded-xl object-cover" />
        ) : (
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold">
            {name.charAt(0)}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{name}</h3>
          {description && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-2">{description}</p>
          )}
          <p className="mt-2 text-xs text-gray-400">{members.toLocaleString()} members</p>
        </div>
      </div>

      <div className="mt-4">
        {joined ? (
          <span className="w-full block text-center py-2 text-sm font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 rounded-xl">
            Joined
          </span>
        ) : (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onJoin?.();
            }}
            className="w-full py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Join Club
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
