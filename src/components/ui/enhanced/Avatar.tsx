import { motion } from "framer-motion";

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  shape?: "circle" | "square" | "rounded";
  status?: "online" | "offline" | "away" | "busy" | "none";
  badge?: string | number;
  className?: string;
  onClick?: () => void;
}

const sizeMap = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
  "2xl": "w-24 h-24 text-2xl",
};

const shapeMap = {
  circle: "rounded-full",
  square: "rounded-none",
  rounded: "rounded-xl",
};

const statusColor = {
  online: "bg-green-500",
  offline: "bg-gray-400",
  away: "bg-yellow-500",
  busy: "bg-red-500",
};

const statusSize = {
  xs: "w-1.5 h-1.5 border",
  sm: "w-2 h-2 border",
  md: "w-2.5 h-2.5 border-2",
  lg: "w-3 h-3 border-2",
  xl: "w-4 h-4 border-2",
  "2xl": "w-5 h-5 border-2",
};

const colors = [
  "from-indigo-400 to-purple-500",
  "from-pink-400 to-rose-500",
  "from-blue-400 to-cyan-500",
  "from-green-400 to-emerald-500",
  "from-orange-400 to-red-500",
  "from-purple-400 to-pink-500",
  "from-teal-400 to-blue-500",
  "from-yellow-400 to-orange-500",
];

function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function Avatar({
  src,
  alt,
  name = "",
  size = "md",
  shape = "circle",
  status = "none",
  badge,
  className = "",
  onClick,
}: AvatarProps) {
  const initials = name ? getInitials(name) : "?";
  const gradient = name ? getColorFromName(name) : colors[0];

  return (
    <motion.div
      whileHover={onClick ? { scale: 1.05 } : undefined}
      className={`relative inline-flex flex-shrink-0 ${className}`}
      onClick={onClick}
    >
      <div
        className={`${sizeMap[size]} ${shapeMap[shape]} overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center font-bold text-white ring-2 ring-white dark:ring-gray-900 ${
          onClick ? "cursor-pointer" : ""
        }`}
      >
        {src ? (
          <img
            src={src}
            alt={alt || name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      {status !== "none" && (
        <span
          className={`absolute bottom-0 right-0 ${statusSize[size]} ${
            statusColor[status]
          } rounded-full ring-2 ring-white dark:ring-gray-900`}
          aria-label={status}
        />
      )}

      {badge !== undefined && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-red-600 text-white flex items-center justify-center ring-2 ring-white dark:ring-gray-900">
          {typeof badge === "number" && badge > 99 ? "99+" : badge}
        </span>
      )}
    </motion.div>
  );
}

interface AvatarGroupProps {
  avatars: Array<{ name: string; src?: string }>;
  max?: number;
  size?: AvatarProps["size"];
  shape?: AvatarProps["shape"];
  className?: string;
}

export function AvatarGroup({
  avatars,
  max = 4,
  size = "md",
  shape = "circle",
  className = "",
}: AvatarGroupProps) {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className={`flex -space-x-2 ${className}`}>
      {visible.map((a, idx) => (
        <Avatar
          key={idx}
          name={a.name}
          src={a.src}
          size={size}
          shape={shape}
        />
      ))}
      {remaining > 0 && (
        <div
          className={`${sizeMap[size]} ${shapeMap[shape]} bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-bold text-gray-700 dark:text-gray-200 ring-2 ring-white dark:ring-gray-900`}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

export default Avatar;
