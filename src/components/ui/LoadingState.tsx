import { Loader2 } from 'lucide-react';

/** Props for the accessible inline or centered loading indicator. */
export interface LoadingStateProps {
  label: string;
  compact?: boolean;
}

/** Renders a clear status indicator with optional skeleton placeholders to prevent layout shift. */
export function LoadingState({ label, compact = false }: LoadingStateProps) {
  if (compact) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-2.5 text-sm font-medium text-ink-secondary"
      >
        <Loader2 className="h-4 w-4 animate-spin text-civic-blue shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-6"
    >
      <div className="flex items-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-civic-blue shrink-0" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink-primary">{label}</p>
      </div>
      <div className="flex flex-col gap-2.5" aria-hidden="true">
        <div className="h-3.5 w-3/4 rounded-[var(--radius-sm)] bg-surface-muted" />
        <div className="h-3.5 w-full rounded-[var(--radius-sm)] bg-surface-muted" />
        <div className="h-3.5 w-2/3 rounded-[var(--radius-sm)] bg-surface-muted" />
      </div>
    </div>
  );
}
