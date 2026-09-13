import { createContext } from 'react';
import type { Toast, ToastOptions } from './ToastContextTypes';

export interface ToastContextType {
  toast: (options: ToastOptions) => void;
  dismiss: (id: string) => void;
  toasts: Toast[];
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);
