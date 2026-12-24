import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, CheckCircle2, MailCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { resendVerificationEmail } from '../services/authService';
import { validateEmail } from '../utils/validation';
import { AuthConfigBanner } from '../components/auth/AuthConfigBanner';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

/** Email verification status and resend screen following registration or callback links. */
export default function VerifyEmailPage() {
  const { isEmailVerified, user } = useAuth();
  const { t } = useI18n();
  const location = useLocation();
  const initialEmail =
    (location.state as { email?: string } | null)?.email ?? user?.email ?? '';

  const [email, setEmail] = useState(initialEmail);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleResend = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setResent(false);

    const check = validateEmail(email);
    if (!check.valid) {
      setEmailError(
        check.error === 'required'
          ? t.account.errors.required
          : t.account.errors.invalidEmail,
      );
      return;
    }

    setEmailError(undefined);
    setSubmitting(true);
    const result = await resendVerificationEmail(email);
    setSubmitting(false);

    if (!result.ok) {
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    setResent(true);
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-lg">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.verifyTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.verifyLead}
        </p>

        <div className="mt-8">
          <AuthConfigBanner />

          <Card padding="lg">
            {isEmailVerified ? (
              <div className="flex flex-col gap-5">
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-success-border bg-success-soft px-3.5 py-3 text-sm text-success"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-medium">{t.account.verifyConfirmedNote}</p>
                </div>
                <Link to="/dashboard" className={getButtonClasses('primary', 'md', true)}>
                  {t.account.returnDashboard}
                </Link>
              </div>
            ) : (
              <form onSubmit={handleResend} noValidate className="flex flex-col gap-5">
                <div className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-warning-border bg-warning-soft px-3.5 py-3 text-sm text-warning">
                  <MailCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{t.account.verifyPendingNote}</p>
                </div>

                {formError ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                ) : null}

                {resent ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-success-border bg-success-soft px-3.5 py-3 text-sm text-success"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">{t.account.verifyResentTitle}</p>
                      <p className="mt-1">{t.account.verifyResentBody}</p>
                    </div>
                  </div>
                ) : null}

                <Input
                  label={t.account.emailLabel}
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  placeholder={t.account.emailPlaceholder}
                  error={emailError}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailError(undefined);
                  }}
                />

                <Button type="submit" variant="secondary" fullWidth isLoading={submitting}>
                  {t.account.verifyResendButton}
                </Button>

                <Link
                  to="/login"
                  className="inline-flex min-h-[44px] items-center justify-center text-sm font-semibold text-civic-blue hover:text-crimson"
                >
                  {t.account.backToLogin}
                </Link>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
