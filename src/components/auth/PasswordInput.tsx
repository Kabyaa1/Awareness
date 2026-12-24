import { useId, useState, type InputHTMLAttributes } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

/** Props accepted by the accessible password input with visibility toggle. */
export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  helperText?: string;
  error?: string;
}

/** Accessible labeled password field with a 44px keyboard-reachable visibility toggle. */
export function PasswordInput({
  label,
  helperText,
  error,
  id,
  required,
  className = '',
  ...rest
}: PasswordInputProps) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : helperText
      ? `${fieldId}-helper`
      : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="flex items-center gap-1 text-sm font-semibold text-ink-primary"
      >
        <span>{label}</span>
        {required ? (
          <span className="text-crimson" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <div className="relative flex items-center">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={[
            'w-full min-h-[44px] rounded-[var(--radius-sm)] border bg-surface py-2.5 pl-3.5 pr-12 text-sm text-ink-primary placeholder:text-ink-muted transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-surface-muted',
            error
              ? 'border-error focus-visible:outline-error'
              : 'border-border-default hover:border-border-strong',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-pressed={visible}
          aria-label={visible ? t.account.hidePassword : t.account.showPassword}
          className="absolute right-0 inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted hover:text-ink-primary transition-colors duration-150"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {helperText && !error ? (
        <p id={`${fieldId}-helper`} className="text-xs text-ink-muted">
          {helperText}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-error"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
