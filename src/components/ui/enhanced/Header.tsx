import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface NavItem {
  label: string;
  href: string;
  subItems?: NavItem[];
}

interface HeaderProps {
  logo?: React.ReactNode;
  items?: NavItem[];
  actions?: React.ReactNode;
  sticky?: boolean;
  transparent?: boolean;
  className?: string;
}

export function Header({
  logo,
  items = [],
  actions,
  sticky = true,
  transparent = false,
  className = "",
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const headerClass = transparent && !scrolled
    ? "bg-transparent"
    : scrolled
    ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg shadow-sm"
    : "bg-white dark:bg-gray-900";

  return (
    <header
      className={`${sticky ? "sticky top-0 z-50" : ""} transition-all duration-300 ${headerClass} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {logo && <div className="flex-shrink-0">{logo}</div>}

        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {items.map((item, idx) => (
            <div key={idx} className="relative group">
              <a
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {item.label}
              </a>
              {item.subItems && item.subItems.length > 0 && (
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="min-w-[200px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 p-2">
                    {item.subItems.map((sub, i) => (
                      <a
                        key={i}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          {actions}
        </div>

        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
          >
            <nav className="px-6 py-4 space-y-1">
              {items.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              {actions && <div className="pt-3 border-t border-gray-200 dark:border-gray-800">{actions}</div>}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
