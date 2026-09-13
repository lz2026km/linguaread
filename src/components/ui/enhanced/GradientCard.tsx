import { useState } from "react";
import { motion } from "framer-motion";

interface GradientCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  gradient?: string;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function GradientCard({
  title,
  subtitle,
  icon,
  gradient = "from-violet-500 via-purple-500 to-indigo-500",
  onClick,
  className = "",
  children,
}: GradientCardProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl p-6 cursor-pointer ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-opacity duration-300`}
      />
      {isHovered && (
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      <div className="relative z-10">
        {icon && <div className="mb-3 text-3xl text-white">{icon}</div>}
        <h3 className="text-xl font-bold text-white">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-sm text-white/80">{subtitle}</p>
        )}
        {children}
      </div>
    </motion.div>
  );
}
