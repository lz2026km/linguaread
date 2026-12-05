import React from 'react';
import { AlertTriangle, RefreshCw, Home, Copy, Check, Database } from 'lucide-react';
import Button from './Button';
import { clearCorruptStorageKeys } from '../../utils/storageGuard';


interface ErrorBoundaryProps {
  children: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
  copied: boolean;
  copyError: boolean;
  /** Bumped on retry so children are fully re-mounted instead of re-rendering stale state. */
  resetKey: number;
}

function serializeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return JSON.stringify(error, null, 2);
}

function serializeStack(errorInfo: React.ErrorInfo | null): string {
  if (!errorInfo?.componentStack) return '';
  return errorInfo.componentStack;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      copied: false,
      copyError: false,
      resetKey: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({ errorInfo });
    this.props.onError?.(error, errorInfo);
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, errorInfo);
    }
  }

  handleReset = () => {
    // Bumping resetKey forces a fresh mount, so a child that threw during its
    // first render gets a clean state tree instead of re-rendering the same
    // throwing props/state.
    this.setState((prev) => ({
      hasError: false,
      error: null,
      errorInfo: null,
      copied: false,
      copyError: false,
      resetKey: prev.resetKey + 1,
    }));
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  /** Clear only corrupt `linguaread_*` keys, then reload a clean app shell. */
  handleResetAppData = () => {
    try {
      clearCorruptStorageKeys();
    } catch {
      // best-effort: still reload so the user is not stuck on the fallback
    }
    window.location.reload();
  };

  handleCopy = async () => {
    const { error, errorInfo } = this.state;
    const text = `Error: ${serializeError(error)}\n\nStack:\n${serializeStack(errorInfo)}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      this.setState({ copied: true, copyError: false });
      setTimeout(() => this.setState({ copied: false }), 2000);
    } catch {
      this.setState({ copyError: true });
      setTimeout(() => this.setState({ copyError: false }), 3000);
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      const isDev = import.meta.env.DEV;
      const errorMsg = serializeError(this.state.error);
      const stackTrace = serializeStack(this.state.errorInfo);

      return (
        <div className="min-h-[60vh] flex items-center justify-center p-4">
          <div className="w-full max-w-lg">
            <div className="bg-white dark:bg-gray-800 rounded-card shadow-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                页面出错了
              </h2>
              <p className="text-gray-600 dark:text-text-muted text-sm mb-6">
                {isDev ? errorMsg : '发生了意外错误，请尝试刷新页面。'}
              </p>

              {isDev && stackTrace && (
                <details className="mb-6 text-left">
                  <summary className="text-xs text-text-muted cursor-pointer hover:text-gray-700 dark:hover:text-text-muted select-none">
                    查看错误详情
                  </summary>
                  <pre className="mt-2 p-3 bg-gray-100 dark:bg-gray-900 rounded-lg text-xs text-red-600 dark:text-red-400 overflow-auto max-h-48 whitespace-pre-wrap">
                    {stackTrace}
                  </pre>
                </details>
              )}

              <div className="flex gap-3 justify-center flex-wrap">
                <Button variant="primary"
                  onClick={this.handleReset}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                >
                  <RefreshCw className="w-4 h-4" />
                  重试
                </Button>
                <Button variant="ghost"
                  onClick={this.handleGoHome}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
                >
                  <Home className="w-4 h-4" />
                  返回首页
                </Button>
                <Button variant="ghost"
                  onClick={this.handleResetAppData}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors text-sm font-medium"
                >
                  <Database className="w-4 h-4" />
                  重置应用数据
                </Button>
                {isDev && stackTrace && (
                  <Button variant="ghost"
                    onClick={this.handleCopy}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-text-muted rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    {this.state.copied ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {this.state.copied ? '已复制' : '复制错误'}
                  </Button>
                )}
              </div>
              {this.state.copyError && (
                <p className="mt-3 text-xs text-red-500" role="alert">复制失败，请手动选择错误信息</p>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <React.Fragment key={this.state.resetKey}>
        {this.props.children}
      </React.Fragment>
    );
  }
}

export default ErrorBoundary;
