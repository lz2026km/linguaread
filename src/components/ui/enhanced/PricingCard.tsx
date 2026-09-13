import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PricingTier {
  name: string;
  price: number | string;
  period?: string;
  description?: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  cta?: string;
  onSelect?: () => void;
}

interface PricingCardProps {
  tier: PricingTier;
  className?: string;
}

export function PricingCard({ tier, className = "" }: PricingCardProps) {
  const {
    name,
    price,
    period = "/month",
    description,
    features,
    highlighted = false,
    badge,
    cta = "Get started",
    onSelect,
  } = tier;

  return (
    <motion.div
      whileHover={{ y: -8, scale: highlighted ? 1.02 : 1.01 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`relative rounded-3xl p-8 ${
        highlighted
          ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl ring-4 ring-indigo-300"
          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xl border border-gray-100 dark:border-gray-700"
      } ${className}`}
    >
      {badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
          {badge}
        </div>
      )}

      <div className="mb-6">
        <h3
          className={`text-2xl font-bold mb-2 ${
            highlighted ? "text-white" : "text-gray-900 dark:text-white"
          }`}
        >
          {name}
        </h3>
        {description && (
          <p
            className={`text-sm ${
              highlighted ? "text-white/80" : "text-gray-500 dark:text-gray-400"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          {typeof price === "number" ? (
            <>
              <span className="text-sm font-medium opacity-70">$</span>
              <span className="text-5xl font-extrabold">{price}</span>
            </>
          ) : (
            <span className="text-4xl font-extrabold">{price}</span>
          )}
          <span
            className={`text-sm ${
              highlighted ? "text-white/80" : "text-gray-500 dark:text-gray-400"
            }`}
          >
            {period}
          </span>
        </div>
      </div>

      <ul className="space-y-3 mb-8 min-h-[180px]">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span
              className={`flex-shrink-0 w-5 h-5 mt-0.5 rounded-full flex items-center justify-center text-xs ${
                highlighted
                  ? "bg-white/20 text-white"
                  : "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300"
              }`}
            >
              ✓
            </span>
            <span
              className={`text-sm ${
                highlighted ? "text-white" : "text-gray-700 dark:text-gray-200"
              }`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onSelect}
        className={`w-full py-3 px-6 rounded-xl font-semibold transition-colors ${
          highlighted
            ? "bg-white text-indigo-600 hover:bg-gray-100"
            : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg"
        }`}
      >
        {cta}
      </motion.button>
    </motion.div>
  );
}

interface PricingGridProps {
  tiers: PricingTier[];
  className?: string;
}

export function PricingGrid({ tiers, className = "" }: PricingGridProps) {
  return (
    <section className={`py-20 px-6 ${className}`}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tiers.map((tier, idx) => (
          <PricingCard key={idx} tier={tier} />
        ))}
      </div>
    </section>
  );
}

export default PricingCard;
