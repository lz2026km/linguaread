import { Modal } from "./Modal";
import { motion } from "framer-motion";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "info" | "warning" | "danger" | "success";
  loading?: boolean;
}

const variantConfig = {
  info: {
    icon: "ℹ",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/30",
    button: "bg-blue-600 hover:bg-blue-700",
  },
  warning: {
    icon: "⚠",
    color: "text-yellow-600 dark:text-yellow-400",
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
    button: "bg-yellow-600 hover:bg-yellow-700",
  },
  danger: {
    icon: "✕",
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
    button: "bg-red-600 hover:bg-red-700",
  },
  success: {
    icon: "✓",
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-100 dark:bg-green-900/30",
    button: "bg-green-600 hover:bg-green-700",
  },
};

export function Dialog({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "info",
  loading = false,
}: DialogProps) {
  const config = variantConfig[variant];

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      showClose={false}
      footer={
        <>
          <button
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg disabled:opacity-50 transition-colors"
          >
            {cancelText}
          </button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onConfirm}
            disabled={loading}
            className={`px-4 py-2 text-sm font-semibold text-white rounded-lg disabled:opacity-50 transition-colors ${config.button}`}
          >
            {loading ? "Loading..." : confirmText}
          </motion.button>
        </>
      }
    >
      <div className="flex items-start gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.1 }}
          className={`flex-shrink-0 w-12 h-12 rounded-full ${config.bg} ${config.color} flex items-center justify-center text-2xl font-bold`}
        >
          {config.icon}
        </motion.div>
        <div className="flex-1 min-w-0 pt-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default Dialog;
