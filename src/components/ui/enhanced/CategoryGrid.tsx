import { useState } from "react";
import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count?: number;
  color?: string;
}

interface CategoryGridProps {
  categories: Category[];
  onSelect?: (category: Category) => void;
  columns?: 2 | 3 | 4;
  className?: string;
}

export function CategoryGrid({
  categories,
  onSelect,
  columns = 3,
  className = "",
}: CategoryGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4 ${className}`}>
      {categories.map((category, index) => (
        <motion.button
          key={category.id}
          className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-left cursor-pointer group"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={() => onSelect?.(category)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background: `linear-gradient(135deg, ${category.color || "#6366f1"}20 0%, transparent 100%)`,
            }}
          />
          <div className="relative z-10">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: `${category.color || "#6366f1"}20` }}
            >
              <span className="text-2xl" style={{ color: category.color || "#6366f1" }}>
                {category.icon}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{category.name}</h3>
            {category.count !== undefined && (
              <p className="mt-1 text-xs text-gray-500">{category.count} items</p>
            )}
          </div>
        </motion.button>
      ))}
    </div>
  );
}
