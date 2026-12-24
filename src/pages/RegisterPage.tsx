import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Info } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  DEFAULT_PUBLIC_PLATFORM_SETTINGS,
  fetchPublicPlatformSettings,
} from '../services/adminService';
import { signUpWithEmail } from '../services/authService';
import type { Locale } from '../types/env';
import { validatePassword } from '../utils/rbac';
import { validateEmail, validateRequired } from '../utils/validation';
import { AuthConfigBanner } from '../components/auth/AuthConfigBanner';
import { PasswordInput } from '../components/auth/PasswordInput';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Select } from '../components/ui/Input';

/** Registration page provisioning new citizen accounts strictly with server-assigned roles. */
export default function RegisterPage() {
  const { locale, t } = useI18n();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [preferredLocale, setPreferredLocale] = useState<Locale>(locale);
  const [requestOrg, setRequestOrg] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [allowRegistrations, setAllowRegistrations] = useState(
    DEFAULT_PUBLIC_PLATFORM_SETTINGS.allowRegistrations,
  );

  useEffect(() => {
    let active = true;
    void fetchPublicPlatformSettings().then((settings) => {
      if (active) {
        setAllowRegistrations(settings.allowRegistrations);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors: Record<string, string> = {};
    const nameCheck = validateRequired(fullName, 2);
    if (!nameCheck.valid) {
      nextErrors.fullName =
        nameCheck.error === 'required'
          ? t.account.errors.required
          : t.account.errors.tooShort;
    }

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      nextErrors.email =
        emailCheck.error === 'required'
          ? t.account.errors.required
          : t.account.errors.invalidEmail;
    }

    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
      const key = (passwordCheck.error ?? 'required') as keyof typeof t.account.errors;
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
    const result = await signUpWithEmail({
      email,
      password,
      fullName,
      preferredLocale,
      requestingOrganization: requestOrg,
    });
    setSubmitting(false);

    if (!result.ok) {
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    navigate('/verify-email', {
      replace: true,
      state: { email: email.trim(), requestingOrganization: requestOrg },
    });
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-lg">
        <p className="text-xs font-semibold tracking-wide text-crimson">
          {t.auth.kicker}
        </p>
        <h1 className="mt-2 font-display text-display-lg font-bold text-ink-primary">
          {t.account.registerTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.registerLead}
        </p>

        <div className="mt-8">
          <AuthConfigBanner />

          <Card padding="lg">
            {!allowRegistrations ? (
              <div className="space-y-4">
                <div
                  role="note"
                  className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-info-border bg-info-soft p-4 text-sm text-ink-secondary"
                >
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-civic-blue" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink-primary">
                      {t.account.registrationsClosedTitle}
                    </p>
                    <p className="mt-1 leading-relaxed">{t.account.registrationsClosedBody}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link to="/login" className={getButtonClasses('primary', 'md')}>
                    {t.account.signInButton}
                  </Link>
                  <Link to="/report" className={getButtonClasses('secondary', 'md')}>
                    {t.nav.reportIssue}
                  </Link>
                </div>
              </div>
            ) : (
              <>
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
                label={t.account.fullNameLabel}
                type="text"
                autoComplete="name"
                required
                value={fullName}
                placeholder={t.account.fullNamePlaceholder}
                error={errors.fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  setErrors((prev) => ({ ...prev, fullName: '' }));
                }}
              />

              <Input
                label={t.account.emailLabel}
                type="email"
                autoComplete="email"
                required
                value={email}
                placeholder={t.account.emailPlaceholder}
                error={errors.email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((prev) => ({ ...prev, email: '' }));
                }}
              />

              <Select
                label={t.account.preferredLanguageLabel}
                value={preferredLocale}
                onChange={(event) =>
                  setPreferredLocale(event.target.value === 'ne' ? 'ne' : 'en')
                }
              >
                <option value="en">English</option>
                <option value="ne">नेपाली (Nepali)</option>
              </Select>

              <PasswordInput
                label={t.account.passwordLabel}
                autoComplete="new-password"
                required
                value={password}
                placeholder={t.account.passwordPlaceholder}
                error={errors.password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((prev) => ({ ...prev, password: '' }));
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

              <label className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-border-subtle bg-surface-muted p-3.5 text-sm leading-relaxed text-ink-secondary">
                <input
                  type="checkbox"
                  checked={requestOrg}
                  onChange={(event) => setRequestOrg(event.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-crimson"
                />
                <span>
                  <span className="block font-semibold text-ink-primary">
                    {t.account.requestOrgLabel}
                  </span>
                  <span className="mt-1 block text-xs text-ink-muted">
                    {t.account.requestOrgHint}
                  </span>
                </span>
              </label>

              <Button type="submit" variant="primary" fullWidth isLoading={submitting}>
                {t.account.registerButton}
              </Button>
            </form>

            <div className="mt-6 border-t border-border-subtle pt-5 text-center text-sm text-ink-secondary">
              {t.account.haveAccount}{' '}
              <Link
                to="/login"
                className="font-semibold text-civic-blue hover:text-crimson transition-colors duration-150"
              >
                {t.account.signInButton}
              </Link>
            </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
