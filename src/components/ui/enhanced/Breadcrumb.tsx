import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
  current?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  className?: string;
  variant?: "default" | "pill" | "minimal";
}

export function Breadcrumb({
  items,
  separator = (
    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  className = "",
  variant = "default",
}: BreadcrumbProps) {
  if (variant === "pill") {
    return (
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-center">
              {idx > 0 && <span className="mx-1 text-gray-400 text-xs">/</span>}
              {item.href && !item.current ? (
                <a
                  href={item.href}
                  className="px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-colors"
                >
                  {item.icon && <span className="mr-1">{item.icon}</span>}
                  {item.label}
                </a>
              ) : (
                <span className="px-2 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {item.icon && <span className="mr-1">{item.icon}</span>}
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  }

  if (variant === "minimal") {
    return (
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex items-center gap-2 flex-wrap">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2">
              {idx > 0 && <span className="text-gray-300 dark:text-gray-600">·</span>}
              {item.href && !item.current ? (
                <a
                  href={item.href}
                  className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span className="text-gray-900 dark:text-white font-medium">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  }

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-2 flex-wrap">
        {items.map((item, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center gap-2"
          >
            {idx > 0 && <span className="text-gray-400">{separator}</span>}
            {item.href && !item.current ? (
              <a
                href={item.href}
                className="text-sm text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"
              >
                {item.icon && <span>{item.icon}</span>}
                {item.label}
              </a>
            ) : (
              <span
                aria-current="page"
                className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1"
              >
                {item.icon && <span>{item.icon}</span>}
                {item.label}
              </span>
            )}
          </motion.li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
