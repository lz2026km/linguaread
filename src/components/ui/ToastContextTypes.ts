export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  id?: string;
  title?: string;
  description: string;
  variant?: 'default' | 'info' | 'success' | 'error' | 'warning';
  duration?: number;
  action?: ToastAction;
}

export interface Toast extends ToastOptions {
  id: string;
  paused: boolean;
  remaining: number;
  startTime: number;
}
