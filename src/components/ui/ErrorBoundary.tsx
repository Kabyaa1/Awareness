import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from './ErrorState';

/** Internal state tracked by the root React error boundary. */
interface ErrorBoundaryState {
  hasError: boolean;
}

/** Catches unexpected render-time failures and presents a calm recovery view. */
export class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error details remain suppressed from the public UI to avoid leaking internals.
  }

  private handleReload = (): void => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="portal-container py-16">
          <div className="mx-auto max-w-xl">
            <ErrorState
              title="Something went wrong"
              description="An unexpected interface error occurred. Return to the overview page to continue."
              retryLabel="Return to overview"
              onRetry={this.handleReload}
            />
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
