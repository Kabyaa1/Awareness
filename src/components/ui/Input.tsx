import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { AlertCircle } from 'lucide-react';

/** Shared label, helper, and error metadata props for form fields. */
interface FieldShellProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  htmlFor: string;
  children: ReactNode;
}

/** Wraps form controls with a semantic label, helper text, and inline error feedback. */
function FieldShell({
  label,
  helperText,
  error,
  required,
  htmlFor,
  children,
}: FieldShellProps) {
  const helperId = `${htmlFor}-helper`;
  const errorId = `${htmlFor}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-ink-primary flex items-center gap-1"
      >
        <span>{label}</span>
        {required ? (
          <span className="text-crimson" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {helperText && !error ? (
        <p id={helperId} className="text-xs text-ink-muted">
          {helperText}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-error flex items-center gap-1.5"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

const CONTROL_BASE =
  'w-full min-h-[44px] rounded-[var(--radius-sm)] bg-surface px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted border transition-colors duration-150 disabled:bg-surface-muted disabled:cursor-not-allowed';

function controlBorder(hasError: boolean): string {
  return hasError
    ? 'border-error focus-visible:outline-error'
    : 'border-border-default hover:border-border-strong';
}

/** Props for the accessible single-line text input field. */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string;
}

/** Renders a labeled text input with WCAG-compliant validation states. */
export function Input({
  label,
  helperText,
  error,
  id,
  required,
  className = '',
  ...rest
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : helperText
      ? `${fieldId}-helper`
      : undefined;

  return (
    <FieldShell
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      htmlFor={fieldId}
    >
      <input
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={[CONTROL_BASE, controlBorder(Boolean(error)), className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
    </FieldShell>
  );
}

/** Props for the accessible multi-line textarea field. */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helperText?: string;
  error?: string;
}

/** Renders a labeled textarea with accessible error and helper linkage. */
export function Textarea({
  label,
  helperText,
  error,
  id,
  required,
  rows = 4,
  className = '',
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : helperText
      ? `${fieldId}-helper`
      : undefined;

  return (
    <FieldShell
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      htmlFor={fieldId}
    >
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={[CONTROL_BASE, 'resize-y leading-relaxed', controlBorder(Boolean(error)), className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
    </FieldShell>
  );
}

/** Props for the accessible select dropdown field. */
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  helperText?: string;
  error?: string;
  children: ReactNode;
}

/** Renders a native labeled select control for reliable mobile and keyboard usability. */
export function Select({
  label,
  helperText,
  error,
  id,
  required,
  className = '',
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : helperText
      ? `${fieldId}-helper`
      : undefined;

  return (
    <FieldShell
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      htmlFor={fieldId}
    >
      <select
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={[CONTROL_BASE, 'cursor-pointer', controlBorder(Boolean(error)), className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}
