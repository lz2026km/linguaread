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
        <div className="flex min-h-[60vh] items-center justify-center p-4">
          <div className="w-full max-w-lg">
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-card border border-subtle bg-surface p-8 text-center shadow-e3"
            >
              <div aria-hidden="true" className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-text-primary">
                页面出错了
              </h2>
              <p className="mb-6 text-sm text-text-muted">
                {isDev ? errorMsg : '发生了意外错误，请尝试刷新页面。'}
              </p>

              {isDev && stackTrace && (
                <details className="mb-6 text-left">
                  <summary className="cursor-pointer select-none rounded text-xs text-text-muted hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                    查看错误详情
                  </summary>
                  <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg bg-surface-raised p-3 text-xs text-red-600 dark:text-red-400">
                    {stackTrace}
                  </pre>
                </details>
              )}

              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="primary" onClick={this.handleReset} icon={<RefreshCw className="h-4 w-4" />}>
                  重试
                </Button>
                <Button variant="outline" onClick={this.handleGoHome} icon={<Home className="h-4 w-4" />}>
                  返回首页
                </Button>
                <Button
                  variant="outline"
                  onClick={this.handleResetAppData}
                  icon={<Database className="h-4 w-4" />}
                  className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/60 dark:text-red-300 dark:hover:bg-red-900/30"
                >
                  重置应用数据
                </Button>
                {isDev && stackTrace && (
                  <Button variant="outline" onClick={this.handleCopy}>
                    {this.state.copied ? (
                      <Check className="h-4 w-4 text-green-500" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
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
