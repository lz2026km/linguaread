import { motion } from "framer-motion";

interface Feature {
  name: string;
  free: boolean;
  pro: boolean;
  enterprise: boolean;
}

interface FeatureGridProps {
  features: Feature[];
  className?: string;
}

export function FeatureGrid({ features, className = "" }: FeatureGridProps) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="py-4 px-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200">
              Features
            </th>
            {["Free", "Pro", "Enterprise"].map((plan) => (
              <th key={plan} className="py-4 px-4 text-center text-sm font-semibold text-gray-800 dark:text-gray-200">
                {plan}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature, index) => (
            <motion.tr
              key={feature.name}
              className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">{feature.name}</td>
              {[feature.free, feature.pro, feature.enterprise].map((available, i) => (
                <td key={i} className="py-3 px-4 text-center">
                  {available ? (
                    <svg className="w-5 h-5 mx-auto text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 mx-auto text-gray-300 dark:text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  )}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
