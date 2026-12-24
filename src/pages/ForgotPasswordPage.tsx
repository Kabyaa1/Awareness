import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { requestPasswordReset } from '../services/authService';
import { validateEmail } from '../utils/validation';
import { AuthConfigBanner } from '../components/auth/AuthConfigBanner';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

/** Non-enumerating password reset request page backed by Supabase Auth recovery emails. */
export default function ForgotPasswordPage() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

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
    const result = await requestPasswordReset(email);
    setSubmitting(false);

    if (!result.ok) {
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-lg">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.forgotTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.forgotLead}
        </p>

        <div className="mt-8">
          <AuthConfigBanner />

          <Card padding="lg">
            {submitted ? (
              <div className="flex flex-col gap-4">
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-success-border bg-success-soft px-3.5 py-3 text-sm text-success"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{t.account.forgotSentTitle}</p>
                    <p className="mt-1">{t.account.forgotSentBody}</p>
                  </div>
                </div>
                <Link
                  to="/login"
                  className="inline-flex min-h-[44px] items-center justify-center text-sm font-semibold text-civic-blue hover:text-crimson"
                >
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

                <Button type="submit" variant="primary" fullWidth isLoading={submitting}>
                  {t.account.forgotSubmit}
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
