import { motion } from "framer-motion";
import { useState } from "react";

interface NewsletterProps {
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  onSubmit?: (email: string) => Promise<void> | void;
  className?: string;
  variant?: "card" | "inline" | "banner";
  benefits?: string[];
}

export function Newsletter({
  title = "Stay updated",
  description = "Get the latest news and updates delivered to your inbox.",
  placeholder = "Enter your email",
  buttonText = "Subscribe",
  onSubmit,
  className = "",
  variant = "card",
  benefits,
}: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      await onSubmit?.(email);
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  if (variant === "banner") {
    return (
      <section className={`py-8 px-6 ${className}`}>
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-1">{title}</h3>
              <p className="text-white/90 text-sm">{description}</p>
            </div>
            <form onSubmit={handleSubmit} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                className="px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50 min-w-[240px]"
                required
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-100 disabled:opacity-50"
              >
                {status === "loading" ? "..." : buttonText}
              </button>
            </form>
          </div>
          {status === "success" && (
            <p className="mt-3 text-sm text-green-200">✓ Subscribed successfully!</p>
          )}
        </div>
      </section>
    );
  }

  if (variant === "inline") {
    return (
      <section className={`py-12 px-6 ${className}`}>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl disabled:opacity-50"
          >
            {status === "loading" ? "..." : buttonText}
          </button>
        </form>
        {status === "success" && (
          <p className="mt-3 text-center text-sm text-green-600">
            ✓ Subscribed!
          </p>
        )}
      </section>
    );
  }

  return (
    <section className={`py-20 px-6 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center bg-white dark:bg-gray-800 rounded-3xl p-10 md:p-16 shadow-2xl border border-gray-100 dark:border-gray-700"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl text-3xl text-white">
          ✉
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">
          {title}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          {description}
        </p>

        {benefits && benefits.length > 0 && (
          <ul className="text-left max-w-md mx-auto mb-8 space-y-2">
            {benefits.map((b, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="text-green-500">✓</span> {b}
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-5 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-500"
            required
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={status === "loading"}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg text-white font-semibold rounded-xl disabled:opacity-50"
          >
            {status === "loading" ? "..." : buttonText}
          </motion.button>
        </form>

        {status === "success" && (
          <p className="mt-4 text-sm text-green-600 dark:text-green-400">
            ✓ Welcome! Check your inbox.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400">
            Something went wrong. Try again.
          </p>
        )}
      </motion.div>
    </section>
  );
}

export default Newsletter;
