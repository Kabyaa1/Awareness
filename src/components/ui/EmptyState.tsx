import type { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';

/** Props accepted by the editorial empty state component. */
export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  kicker?: string;
}

/** Renders a calm, informative empty-state block for unpopulated or future-phase routes. */
export function EmptyState({
  title,
  description,
  icon,
  action,
  kicker,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-[var(--radius-md)] border border-border-default bg-surface p-8">
      <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-border-subtle bg-surface-muted text-civic-blue">
        {icon ?? <FolderOpen className="h-5 w-5" aria-hidden="true" />}
      </div>
      <div className="max-w-[var(--layout-prose-width)]">
        {kicker ? (
          <p className="text-xs font-semibold tracking-wide text-crimson">
            {kicker}
          </p>
        ) : null}
        <h3 className="mt-1 font-display text-2xl font-semibold text-ink-primary">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {description}
        </p>
      </div>
      {action ? <div className="mt-1 flex flex-wrap gap-3">{action}</div> : null}
    </div>
  );
}
