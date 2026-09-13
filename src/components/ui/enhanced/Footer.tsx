import { motion } from "framer-motion";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

interface FooterProps {
  logo?: React.ReactNode;
  description?: string;
  columns?: FooterColumn[];
  socials?: SocialLink[];
  copyright?: string;
  legal?: FooterLink[];
  className?: string;
  variant?: "default" | "minimal" | "detailed";
}

export function Footer({
  logo,
  description,
  columns = [],
  socials = [],
  copyright,
  legal = [],
  className = "",
  variant = "default",
}: FooterProps) {
  if (variant === "minimal") {
    return (
      <footer className={`py-6 px-6 border-t border-gray-200 dark:border-gray-800 ${className}`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {copyright || `© ${new Date().getFullYear()} All rights reserved.`}
          </p>
          <div className="flex gap-4">
            {legal.map((l, i) => (
              <a key={i} href={l.href} className="text-sm text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={`bg-gray-900 text-gray-300 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        {variant === "detailed" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12 pb-12 border-b border-gray-800">
            <div className="lg:col-span-2">
              {logo && <div className="mb-4">{logo}</div>}
              {description && (
                <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                  {description}
                </p>
              )}
              {socials.length > 0 && (
                <div className="flex gap-3">
                  {socials.map((s, i) => (
                    <motion.a
                      key={i}
                      href={s.href}
                      aria-label={s.label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 rounded-full bg-gray-800 hover:bg-indigo-600 flex items-center justify-center text-lg transition-colors"
                    >
                      {s.icon}
                    </motion.a>
                  ))}
                </div>
              )}
            </div>

            {columns.map((col, i) => (
              <div key={i}>
                <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {variant === "default" && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              {logo && <div className="mb-4">{logo}</div>}
              {description && (
                <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                  {description}
                </p>
              )}
              {socials.length > 0 && (
                <div className="flex gap-3">
                  {socials.map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      aria-label={s.label}
                      className="w-9 h-9 rounded-full bg-gray-800 hover:bg-indigo-600 flex items-center justify-center text-base transition-colors"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {columns.map((col, i) => (
              <div key={i}>
                <h3 className="text-white font-semibold mb-3 text-sm">{col.title}</h3>
                <ul className="space-y-2">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-gray-800">
          <p className="text-sm text-gray-500">
            {copyright || `© ${new Date().getFullYear()} LinguaRead. All rights reserved.`}
          </p>
          <div className="flex gap-4">
            {legal.map((l, i) => (
              <a
                key={i}
                href={l.href}
                className="text-sm text-gray-500 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
