import { motion } from "framer-motion";
import { ReactNode } from "react";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
  badge?: string;
  illustration?: ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

export function HeroSection({
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  badge,
  illustration,
  className = "",
  align = "center",
}: HeroSectionProps) {
  const alignment =
    align === "left"
      ? "text-left items-start"
      : align === "right"
      ? "text-right items-end"
      : "text-center items-center";

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white ${className}`}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className={`relative max-w-6xl mx-auto px-6 py-20 md:py-32 flex flex-col ${alignment}`}
      >
        {badge && (
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            {badge}
          </motion.div>
        )}

        {subtitle && (
          <motion.p
            variants={fadeInUp}
            className="text-sm md:text-base uppercase tracking-widest text-white/80 mb-3"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.h1
          variants={fadeInUp}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 max-w-4xl"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl"
          >
            {description}
          </motion.p>
        )}

        {(primaryAction || secondaryAction) && (
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            {primaryAction && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={primaryAction.onClick}
                className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-shadow"
              >
                {primaryAction.label}
              </motion.button>
            )}
            {secondaryAction && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={secondaryAction.onClick}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
              >
                {secondaryAction.label}
              </motion.button>
            )}
          </motion.div>
        )}

        {illustration && (
          <motion.div
            variants={fadeInUp}
            className="mt-16 w-full max-w-3xl"
          >
            {illustration}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

export default HeroSection;
