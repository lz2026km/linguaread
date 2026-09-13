import { motion } from "framer-motion";

interface TutorCardProps {
  name: string;
  avatar?: string;
  specialization?: string;
  rating?: number;
  reviews?: number;
  hourlyRate?: number;
  languages?: string[];
  available?: boolean;
  onClick?: () => void;
  className?: string;
}

export function TutorCard({
  name,
  avatar,
  specialization,
  rating,
  reviews,
  hourlyRate,
  languages,
  available = true,
  onClick,
  className = "",
}: TutorCardProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-4">
        <div className="relative">
          {avatar ? (
            <img src={avatar} alt={name} className="w-16 h-16 rounded-full object-cover" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
              {name.charAt(0)}
            </div>
          )}
          {available && (
            <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-gray-800" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{name}</h3>
          {specialization && (
            <p className="text-xs text-gray-500">{specialization}</p>
          )}

          {rating !== undefined && (
            <div className="flex items-center gap-1 mt-1">
              <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-xs font-semibold text-gray-800 dark:text-gray-100">{rating}</span>
              {reviews && (
                <span className="text-xs text-gray-400">({reviews})</span>
              )}
            </div>
          )}

          {languages && languages.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {languages.slice(0, 3).map((lang) => (
                <span key={lang} className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                  {lang}
                </span>
              ))}
            </div>
          )}
        </div>

        {hourlyRate !== undefined && (
          <div className="text-right">
            <p className="text-lg font-bold text-gray-800 dark:text-gray-100">${hourlyRate}</p>
            <p className="text-xs text-gray-400">/hour</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
