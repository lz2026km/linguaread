import { motion } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface NavigationProps {
  items: NavItem[];
  variant?: "tabs" | "pills" | "underline" | "segmented";
  size?: "sm" | "md" | "lg";
  orientation?: "horizontal" | "vertical";
  onChange?: (href: string) => void;
  className?: string;
}

export function Navigation({
  items,
  variant = "underline",
  size = "md",
  orientation = "horizontal",
  onChange,
  className = "",
}: NavigationProps) {
  const sizeClass = {
    sm: "text-xs px-3 py-1.5",
    md: "text-sm px-4 py-2",
    lg: "text-base px-5 py-3",
  }[size];

  if (variant === "tabs") {
    return (
      <div className={`inline-flex ${className}`}>
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onChange?.(item.href)}
            className={`${sizeClass} font-medium border-b-2 transition-colors ${
              item.active
                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    );
  }

  if (variant === "pills") {
    return (
      <div className={`inline-flex ${orientation === "vertical" ? "flex-col" : "flex-row"} gap-2 ${className}`}>
        {items.map((item, idx) => (
          <motion.button
            key={idx}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange?.(item.href)}
            className={`${sizeClass} font-medium rounded-full transition-all ${
              item.active
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {item.label}
          </motion.button>
        ))}
      </div>
    );
  }

  if (variant === "segmented") {
    return (
      <div className={`inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-xl ${className}`}>
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onChange?.(item.href)}
            className={`relative ${sizeClass} font-medium rounded-lg transition-colors ${
              item.active
                ? "text-gray-900 dark:text-white"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {item.active && (
              <motion.div
                layoutId="nav-segment"
                className="absolute inset-0 bg-white dark:bg-gray-700 rounded-lg shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <nav
      className={`flex ${
        orientation === "vertical" ? "flex-col" : "flex-row"
      } gap-1 ${className}`}
    >
      {items.map((item, idx) => (
        <a
          key={idx}
          href={item.href}
          onClick={(e) => {
            if (onChange) {
              e.preventDefault();
              onChange(item.href);
            }
          }}
          className={`relative ${sizeClass} font-medium transition-colors ${
            item.active
              ? "text-indigo-600 dark:text-indigo-400"
              : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          {item.label}
          {item.active && (
            <motion.div
              layoutId={`nav-underline-${orientation}`}
              className={`absolute ${
                orientation === "vertical"
                  ? "left-0 top-0 bottom-0 w-1 bg-indigo-600"
                  : "left-0 right-0 bottom-0 h-0.5 bg-indigo-600"
              }`}
            />
          )}
        </a>
      ))}
    </nav>
  );
}

export default Navigation;
