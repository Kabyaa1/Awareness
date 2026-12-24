import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

/** Props for the accessible error state alert container. */
export interface ErrorStateProps {
  title: string;
  description: string;
  retryLabel?: string;
  onRetry?: () => void;
}

/** Displays a clear flat alert surface with an optional recovery action. */
export function ErrorState({
  title,
  description,
  retryLabel,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-error-border bg-error-soft p-6"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-semibold text-ink-primary">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
            {description}
          </p>
        </div>
      </div>
      {retryLabel && onRetry ? (
        <div>
          <Button variant="secondary" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
