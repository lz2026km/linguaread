import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  icon?: React.ReactNode;
  color?: string;
}

interface StatsBarProps {
  stats: Stat[];
  title?: string;
  subtitle?: string;
  className?: string;
  variant?: "default" | "card" | "minimal";
}

function AnimatedNumber({
  value,
  decimals = 0,
  duration = 2,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = value / (duration * 60);
    const id = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(id);
      } else {
        setDisplay(start);
      }
    }, 16);
    return () => clearInterval(id);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function StatsBar({
  stats,
  title,
  subtitle,
  className = "",
  variant = "default",
}: StatsBarProps) {
  const bgClass =
    variant === "card"
      ? "bg-gradient-to-br from-indigo-600 to-purple-700 text-white"
      : variant === "minimal"
      ? "bg-transparent"
      : "bg-white dark:bg-gray-900";

  const textClass =
    variant === "card"
      ? "text-white"
      : "text-gray-900 dark:text-white";

  return (
    <section className={`py-16 px-6 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            {subtitle && (
              <p
                className={`text-sm uppercase tracking-widest mb-2 font-semibold ${
                  variant === "card"
                    ? "text-white/80"
                    : "text-indigo-600 dark:text-indigo-400"
                }`}
              >
                {subtitle}
              </p>
            )}
            {title && (
              <h2
                className={`text-3xl md:text-4xl font-extrabold ${textClass}`}
              >
                {title}
              </h2>
            )}
          </motion.div>
        )}

        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${
            variant === "card" ? "" : "bg-transparent"
          }`}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-6 rounded-2xl text-center ${
                variant === "default"
                  ? "bg-gray-50 dark:bg-gray-800 shadow-lg"
                  : variant === "card"
                  ? "bg-white/10 backdrop-blur-sm border border-white/20"
                  : ""
              }`}
            >
              {stat.icon && (
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 mb-3 rounded-xl bg-gradient-to-br ${
                    stat.color || "from-indigo-500 to-purple-500"
                  } text-white text-xl`}
                >
                  {stat.icon}
                </div>
              )}
              <div
                className={`text-3xl md:text-4xl font-extrabold mb-1 ${
                  variant === "card" ? "text-white" : "text-gray-900 dark:text-white"
                }`}
              >
                <AnimatedNumber
                  value={stat.value}
                  decimals={stat.decimals || 0}
                  duration={stat.duration || 2}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p
                className={`text-sm font-medium ${
                  variant === "card" ? "text-white/80" : "text-gray-600 dark:text-gray-400"
                }`}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsBar;
