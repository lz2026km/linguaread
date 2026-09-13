import { motion } from "framer-motion";

interface SettingsCardProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  value?: string | boolean;
  type?: "toggle" | "select" | "info";
  onChange?: (value: boolean) => void;
  onClick?: () => void;
  className?: string;
}

export function SettingsCard({
  icon,
  title,
  description,
  value,
  type = "info",
  onChange,
  onClick,
  className = "",
}: SettingsCardProps) {
  const isToggle = type === "toggle";
  const isBoolean = typeof value === "boolean";

  return (
    <motion.div
      className={`flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl cursor-pointer ${className}`}
      onClick={isToggle ? () => onChange?.(!isBoolean ? false : !value) : onClick}
      whileHover={{ x: 4 }}
    >
      <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 shrink-0">
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h4>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        )}
      </div>

      {isToggle && (
        <motion.div
          className={`w-12 h-6 rounded-full p-0.5 transition-colors ${
            value ? "bg-indigo-600" : "bg-gray-300 dark:bg-gray-600"
          }`}
          animate={{ backgroundColor: value ? "#4f46e5" : undefined }}
        >
          <motion.div
            className="w-5 h-5 rounded-full bg-white shadow-md"
            animate={{ x: value ? 24 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </motion.div>
      )}

      {type === "select" && (
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span>{typeof value === "string" ? value : ""}</span>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}

      {type === "info" && value && (
        <span className="text-sm text-gray-500">{String(value)}</span>
      )}
    </motion.div>
  );
}
