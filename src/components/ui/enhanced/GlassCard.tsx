import { motion } from "framer-motion";

interface GlassCardProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function GlassCard({
  title,
  subtitle,
  icon,
  onClick,
  className = "",
  children,
}: GlassCardProps) {
  return (
    <motion.div
      className={`relative backdrop-blur-xl bg-white/10 dark:bg-gray-900/30 border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-2xl p-6 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">
        {icon && <div className="mb-3 text-3xl">{icon}</div>}
        {title && (
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{title}</h3>
        )}
        {subtitle && (
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
        )}
        {children}
      </div>
    </motion.div>
  );
}
