import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Button from './Button';


interface RouteErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, info: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

export class RouteErrorBoundary extends React.Component<RouteErrorBoundaryProps, State> {
  constructor(props: RouteErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({ errorInfo });
    this.props.onError?.(error, errorInfo);

    if (import.meta.env.DEV) {
      console.error('[RouteErrorBoundary]', error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const isDev = import.meta.env.DEV;
      const { error, errorInfo } = this.state;

      return (
        <div className="min-h-[50vh] flex items-center justify-center p-6">
          <div className="w-full max-w-lg rounded-card border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-control bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-red-800 dark:text-red-200">
                  Something went wrong
                </h2>
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {isDev && error
                    ? error.message
                    : 'An unexpected error occurred. Please try again.'}
                </p>

                {isDev && errorInfo?.componentStack && (
                  <details className="mt-3">
                    <summary className="text-xs font-medium text-red-500 dark:text-red-400 cursor-pointer hover:underline">
                      Stack trace
                    </summary>
                    <pre className="mt-2 p-3 rounded-lg bg-red-100/50 dark:bg-red-900/30 text-xs text-red-700 dark:text-red-300 overflow-x-auto whitespace-pre-wrap break-all max-h-48 overflow-y-auto">
                      {error?.stack}
                      {'\n\nComponent Stack:'}
                      {errorInfo.componentStack}
                    </pre>
                  </details>
                )}

                <div className="mt-4 flex gap-2">
                  <Button variant="danger"
                    onClick={this.handleRetry}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Retry
                  </Button>
                  <Button variant="outline"
                    onClick={this.handleGoHome}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <Home className="w-3.5 h-3.5" />
                    Go Home
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
