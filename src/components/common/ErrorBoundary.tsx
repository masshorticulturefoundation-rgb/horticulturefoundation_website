import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('Application rendering error:', error, info.componentStack);
    }
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-warm-ivory px-4 py-16 text-charcoal">
          <div className="max-w-md rounded-2xl border border-natural-beige bg-white p-8 text-center shadow-sm">
            <h1 className="font-serif text-2xl font-semibold text-forest-green">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              We encountered an unexpected issue while displaying this page.
              Please return to the home page or try refreshing.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-forest-green px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-dark-green"
            >
              Return Home
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
