import { motion, AnimatePresence } from "framer-motion";

interface SidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  badge?: string | number;
  active?: boolean;
  onClick?: () => void;
}

interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

interface SidebarProps {
  sections: SidebarSection[];
  open?: boolean;
  onClose?: () => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  variant?: "default" | "compact" | "floating";
  width?: string;
}

export function Sidebar({
  sections,
  open = true,
  onClose,
  header,
  footer,
  className = "",
  variant = "default",
  width = "w-64",
}: SidebarProps) {
  const sidebarClass =
    variant === "compact"
      ? "w-16"
      : variant === "floating"
      ? `${width} rounded-2xl shadow-2xl`
      : `${width}`;

  return (
    <>
      <AnimatePresence>
        {open && onClose && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="md:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: open ? 0 : -300 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed md:sticky md:translate-x-0 top-0 left-0 h-screen md:h-auto z-50 ${
          variant === "floating" ? "m-4" : ""
        } bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col ${
          open ? "" : "pointer-events-none md:pointer-events-auto"
        } ${sidebarClass} ${className}`}
      >
        {header && (
          <div className="flex-shrink-0 p-4 border-b border-gray-200 dark:border-gray-800">
            {header}
          </div>
        )}

        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {sections.map((section, sIdx) => (
            <div key={sIdx}>
              {section.title && variant !== "compact" && (
                <h3 className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {section.title}
                </h3>
              )}
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.onClick) {
                          e.preventDefault();
                          item.onClick();
                        }
                      }}
                      className={`group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        item.active
                          ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300"
                          : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      {item.icon && (
                        <span className="flex-shrink-0 text-lg">{item.icon}</span>
                      )}
                      {variant !== "compact" && (
                        <>
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {footer && (
          <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-800">
            {footer}
          </div>
        )}
      </motion.aside>
    </>
  );
}

export default Sidebar;
