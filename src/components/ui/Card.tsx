import type { HTMLAttributes, ReactNode } from 'react';

/** Props accepted by the flat hairline-bordered Card container. */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'surface' | 'muted';
  padding?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const PADDING_CLASSES = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/** Provides a single-elevation editorial container separated cleanly with hairline borders. */
export function Card({
  tone = 'surface',
  padding = 'md',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        'rounded-[var(--radius-md)] border border-border-subtle',
        tone === 'muted' ? 'bg-surface-muted' : 'bg-surface',
        PADDING_CLASSES[padding],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
