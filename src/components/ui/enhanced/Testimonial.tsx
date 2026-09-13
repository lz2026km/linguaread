import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
  rating?: number;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export function TestimonialSlider({
  testimonials,
  autoPlay = true,
  interval = 5000,
  className = "",
}: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, testimonials.length]);

  if (!testimonials.length) return null;
  const current = testimonials[index];

  return (
    <section className={`py-20 px-6 ${className}`}>
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="relative p-10 md:p-16 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl"
          >
            <div className="absolute top-6 left-8 text-7xl text-indigo-200 dark:text-indigo-900 font-serif leading-none">
              &ldquo;
            </div>

            <div className="relative z-10 text-center">
              <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-100 leading-relaxed italic mb-8">
                {current.quote}
              </p>

              {current.rating && (
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${
                        i < current.rating! ? "text-yellow-400" : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-center gap-4">
                {current.avatar ? (
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-200"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                    {current.author.charAt(0)}
                  </div>
                )}
                <div className="text-left">
                  <p className="font-bold text-gray-900 dark:text-white">
                    {current.author}
                  </p>
                  {current.role && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {current.role}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "bg-indigo-600 w-8"
                    : "bg-gray-300 dark:bg-gray-600 w-2"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({
  testimonial,
  className = "",
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 ${className}`}
    >
      <div className="text-4xl text-indigo-200 mb-3 leading-none">&ldquo;</div>
      <p className="text-gray-700 dark:text-gray-300 italic mb-4">
        {testimonial.quote}
      </p>
      {testimonial.rating && (
        <div className="flex gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={i < testimonial.rating! ? "text-yellow-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>
      )}
      <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-700">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">
            {testimonial.author}
          </p>
          {testimonial.role && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {testimonial.role}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default TestimonialSlider;
