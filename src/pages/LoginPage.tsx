import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { signInWithPassword } from '../services/authService';
import { validateEmail } from '../utils/validation';
import { getPostLoginRedirect, sanitizeRedirectPath } from '../utils/rbac';
import { AuthConfigBanner } from '../components/auth/AuthConfigBanner';
import { PasswordInput } from '../components/auth/PasswordInput';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

/** Accessible bilingual sign-in page using Supabase Authentication with safe post-login redirects. */
export default function LoginPage() {
  const { isAuthenticated, isLoading, role, refreshProfile } = useAuth();
  const { t } = useI18n();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const stateFrom = (location.state as { from?: string } | null)?.from;
  const queryRedirect = new URLSearchParams(location.search).get('redirect');
  const requestedFrom = stateFrom ?? queryRedirect;

  if (!isLoading && isAuthenticated) {
    const safeTarget = requestedFrom
      ? sanitizeRedirectPath(requestedFrom, getPostLoginRedirect(role))
      : getPostLoginRedirect(role);
    return <Navigate to={safeTarget} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors: { email?: string; password?: string } = {};
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      nextErrors.email =
        emailCheck.error === 'required'
          ? t.account.errors.required
          : t.account.errors.invalidEmail;
    }
    if (!password) {
      nextErrors.password = t.account.errors.required;
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const result = await signInWithPassword(email, password);
    if (!result.ok) {
      setSubmitting(false);
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    await refreshProfile();
    setSubmitting(false);
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-lg">
        <p className="text-xs font-semibold tracking-wide text-crimson">
          {t.auth.kicker}
        </p>
        <h1 className="mt-2 font-display text-display-lg font-bold text-ink-primary">
          {t.account.signInTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.signInLead}
        </p>

        <div className="mt-8">
          <AuthConfigBanner />

          <Card padding="lg">
            {formError ? (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <Input
                label={t.account.emailLabel}
                type="email"
                autoComplete="email"
                required
                value={email}
                placeholder={t.account.emailPlaceholder}
                error={fieldErrors.email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />

              <PasswordInput
                label={t.account.passwordLabel}
                autoComplete="current-password"
                required
                value={password}
                placeholder={t.account.passwordPlaceholder}
                error={fieldErrors.password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }}
              />

              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="inline-flex min-h-[36px] items-center text-sm font-medium text-civic-blue hover:text-crimson transition-colors duration-150"
                >
                  {t.account.forgotLink}
                </Link>
              </div>

              <Button type="submit" variant="primary" fullWidth isLoading={submitting}>
                {t.account.signInButton}
              </Button>
            </form>

            <div className="mt-6 border-t border-border-subtle pt-5 text-center text-sm text-ink-secondary">
              {t.account.needAccount}{' '}
              <Link
                to="/register"
                className="font-semibold text-civic-blue hover:text-crimson transition-colors duration-150"
              >
                {t.account.registerButton}
              </Link>
            </div>
          </Card>
        </div>

        <p className="mt-5 text-xs text-ink-muted">{t.auth.privacyNote}</p>
      </div>
    </div>
  );
}
