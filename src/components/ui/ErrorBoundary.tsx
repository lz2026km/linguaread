import React from 'react';
import { AlertTriangle, RefreshCw, Home, Copy, Check } from 'lucide-react';
import Button from './Button';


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
    this.state = { hasError: false, error: null, errorInfo: null, copied: false };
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
    this.setState({ hasError: false, error: null, errorInfo: null, copied: false });
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleCopy = async () => {
    const { error, errorInfo } = this.state;
    const text = `Error: ${serializeError(error)}\n\nStack:\n${serializeStack(errorInfo)}`;
    await navigator.clipboard.writeText(text);
    this.setState({ copied: true });
    setTimeout(() => this.setState({ copied: false }), 2000);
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
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
