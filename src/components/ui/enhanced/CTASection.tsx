import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CTASectionProps {
  title: string;
  description?: string;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
  badge?: string;
  illustration?: ReactNode;
  className?: string;
  variant?: "gradient" | "solid" | "outline";
}

export function CTASection({
  title,
  description,
  primaryAction,
  secondaryAction,
  badge,
  illustration,
  className = "",
  variant = "gradient",
}: CTASectionProps) {
  const bgClass =
    variant === "gradient"
      ? "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"
      : variant === "solid"
      ? "bg-indigo-600"
      : "bg-white dark:bg-gray-900 border-2 border-indigo-200 dark:border-indigo-800";

  const textClass =
    variant === "outline" ? "text-gray-900 dark:text-white" : "text-white";

  return (
    <section className={`py-20 px-6 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`relative overflow-hidden ${bgClass} rounded-3xl max-w-5xl mx-auto px-8 py-16 md:py-20 ${textClass} text-center`}
      >
        {variant === "gradient" && (
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-yellow-300 rounded-full filter blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-300 rounded-full filter blur-3xl" />
          </div>
        )}

        <div className="relative z-10">
          {badge && (
            <motion.span
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              className={`inline-block px-4 py-1 mb-6 text-xs font-bold uppercase tracking-wider rounded-full ${
                variant === "outline"
                  ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300"
                  : "bg-white/20 backdrop-blur-sm"
              }`}
            >
              {badge}
            </motion.span>
          )}

          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 max-w-2xl mx-auto leading-tight">
            {title}
          </h2>

          {description && (
            <p
              className={`text-lg md:text-xl mb-10 max-w-2xl mx-auto ${
                variant === "outline" ? "text-gray-600 dark:text-gray-300" : "text-white/90"
              }`}
            >
              {description}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {primaryAction && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={primaryAction.onClick}
                  className={`px-8 py-4 font-semibold rounded-xl shadow-2xl transition-shadow ${
                    variant === "outline"
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-white text-indigo-600 hover:shadow-3xl"
                  }`}
                >
                  {primaryAction.label}
                </motion.button>
              )}
              {secondaryAction && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={secondaryAction.onClick}
                  className={`px-8 py-4 font-semibold rounded-xl transition-colors ${
                    variant === "outline"
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                      : "bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20"
                  }`}
                >
                  {secondaryAction.label}
                </motion.button>
              )}
            </div>
          )}

          {illustration && <div className="mt-12">{illustration}</div>}
        </div>
      </motion.div>
    </section>
  );
}

export default CTASection;
