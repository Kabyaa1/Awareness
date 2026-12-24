import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { NoticeVariant } from '../../types/domain';

/** Props accepted by the semantic status badge component. */
export interface BadgeProps {
  variant?: NoticeVariant | 'neutral';
  showIcon?: boolean;
  children: ReactNode;
  className?: string;
}

const BADGE_CLASSES: Record<NoticeVariant | 'neutral', string> = {
  neutral: 'bg-surface-muted text-ink-secondary border-border-default',
  info: 'bg-info-soft text-info border-info-border',
  success: 'bg-success-soft text-success border-success-border',
  warning: 'bg-warning-soft text-warning border-warning-border',
  error: 'bg-error-soft text-error border-error-border',
};

/** Selects a matching icon so status meaning never relies on color alone. */
function StatusIcon({ variant }: { variant: NoticeVariant | 'neutral' }) {
  const iconClass = 'h-3.5 w-3.5 shrink-0';
  if (variant === 'success') {
    return <CheckCircle2 className={iconClass} aria-hidden="true" />;
  }
  if (variant === 'warning') {
    return <AlertTriangle className={iconClass} aria-hidden="true" />;
  }
  if (variant === 'error') {
    return <AlertCircle className={iconClass} aria-hidden="true" />;
  }
  if (variant === 'info') {
    return <Info className={iconClass} aria-hidden="true" />;
  }
  return null;
}

/** Renders a restrained flat rectangular status label with explicit text and optional icon. */
export function Badge({
  variant = 'neutral',
  showIcon = true,
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap',
        BADGE_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showIcon ? <StatusIcon variant={variant} /> : null}
      <span>{children}</span>
    </span>
  );
}
