import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { updateUserPassword } from '../services/authService';
import { validatePassword } from '../utils/rbac';
import { AuthConfigBanner } from '../components/auth/AuthConfigBanner';
import { PasswordInput } from '../components/auth/PasswordInput';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

/** Password update view reached from Supabase Auth recovery links. */
export default function ResetPasswordPage() {
  const { t } = useI18n();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors: { password?: string; confirmPassword?: string } = {};
    const check = validatePassword(password);
    if (!check.valid) {
      const key = (check.error ?? 'required') as keyof typeof t.account.errors;
      nextErrors.password = t.account.errors[key];
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = t.account.errors.passwordMismatch;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const result = await updateUserPassword(password);
    setSubmitting(false);

    if (!result.ok) {
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    setUpdated(true);
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-lg">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.resetTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.resetLead}
        </p>

        <div className="mt-8">
          <AuthConfigBanner />

          <Card padding="lg">
            {updated ? (
              <div className="flex flex-col gap-5">
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-success-border bg-success-soft px-3.5 py-3 text-sm text-success"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{t.account.resetSuccessTitle}</p>
                    <p className="mt-1">{t.account.resetSuccessBody}</p>
                  </div>
                </div>
                <Link to="/login" className={getButtonClasses('primary', 'md', true)}>
                  {t.account.backToLogin}
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {formError ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                ) : null}

                <PasswordInput
                  label={t.account.passwordLabel}
                  autoComplete="new-password"
                  required
                  value={password}
                  placeholder={t.account.passwordPlaceholder}
                  error={errors.password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                />

                <PasswordInput
                  label={t.account.confirmPasswordLabel}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  placeholder={t.account.passwordPlaceholder}
                  error={errors.confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                  }}
                />

                <Button type="submit" variant="primary" fullWidth isLoading={submitting}>
                  {t.account.resetSubmit}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
