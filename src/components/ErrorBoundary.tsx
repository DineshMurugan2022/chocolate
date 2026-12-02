import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Uncaught UI error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-parchment-base flex flex-col items-center justify-center p-6 text-center space-y-6 text-cocoa-deep">
          <h1 className="text-4xl font-display italic font-black">Something went wrong</h1>
          <p className="text-sm font-body text-cocoa-deep/60 max-w-md">
            An unexpected display error occurred. Please reload the page to continue.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-cocoa-deep text-white rounded-xl font-body text-xs font-black uppercase tracking-widest hover:bg-burnt-caramel transition-colors"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
