import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

/** Supported visual variants for the shared civic portal button. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** Supported height sizes preserving a minimum 44px accessible touch target. */
export type ButtonSize = 'md' | 'lg';

/** Props accepted by the reusable Button component. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-crimson text-ink-inverse border border-crimson hover:bg-crimson-hover hover:border-crimson-hover',
  secondary:
    'bg-surface text-civic-blue border border-civic-blue hover:bg-civic-blue-soft',
  ghost:
    'bg-transparent text-ink-secondary border border-border-default hover:bg-surface-muted hover:text-ink-primary',
  danger:
    'bg-error-soft text-error border border-error-border hover:bg-crimson hover:text-ink-inverse hover:border-crimson',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-base',
};

/** Computes shared flat civic button classes for both button and link elements. */
export function getButtonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className = '',
): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

/** Renders an accessible, flat-styled action button with keyboard focus and loading support. */
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={getButtonClasses(variant, size, fullWidth, className)}
      {...rest}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : null}
      <span>{children}</span>
    </button>
  );
}
