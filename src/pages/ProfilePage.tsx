import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { updateOwnProfile } from '../services/authService';
import type { Locale } from '../types/env';
import { formatPublishedDate } from '../utils/content';
import { getUserInitials, validateAvatarUrl } from '../utils/rbac';
import { validateRequired } from '../utils/validation';
import { RoleBadge } from '../components/auth/RoleBadge';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Select } from '../components/ui/Input';
import { useNotifications } from '../components/ui/Notification';

/** Profile ownership editor restricting updates strictly to non-privileged personal fields. */
export default function ProfilePage() {
  const { profile, role, user, refreshProfile } = useAuth();
  const { locale, setLocale, t } = useI18n();
  const { notify } = useNotifications();

  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [preferredLocale, setPreferredLocale] = useState<Locale>(
    profile?.preferredLocale ?? locale,
  );
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarPath ?? '');
  const [imageFailed, setImageFailed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!profile) {
      return;
    }
    setDisplayName(profile.displayName);
    setPreferredLocale(profile.preferredLocale);
    setAvatarUrl(profile.avatarPath ?? '');
    setImageFailed(false);
  }, [profile]);

  const activeRole = role ?? 'registered_citizen';
  const email = user?.email ?? profile?.email ?? '';
  const accountStatus = profile?.accountStatus ?? 'active';
  const memberSince = formatPublishedDate(
    profile?.createdAt ?? user?.created_at ?? null,
    locale,
  );

  const showAvatar =
    Boolean(avatarUrl.trim()) &&
    validateAvatarUrl(avatarUrl).valid &&
    !imageFailed;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors: Record<string, string> = {};
    const nameCheck = validateRequired(displayName, 2);
    if (!nameCheck.valid) {
      nextErrors.displayName =
        nameCheck.error === 'required'
          ? t.account.errors.required
          : t.account.errors.tooShort;
    }
    const avatarCheck = validateAvatarUrl(avatarUrl);
    if (!avatarCheck.valid) {
      nextErrors.avatarUrl = t.account.errors.invalidHttpsUrl;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !user) {
      return;
    }

    setSaving(true);
    const result = await updateOwnProfile({
      userId: user.id,
      displayName,
      preferredLocale,
      avatarPath: avatarUrl.trim() || null,
    });
    setSaving(false);

    if (!result.ok) {
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    setLocale(preferredLocale);
    await refreshProfile();
    notify({
      variant: 'success',
      title: t.account.profileSavedTitle,
      description: t.account.profileSavedBody,
    });
  };

  return (
    <div className="portal-container py-10 md:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.profileTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.profileLead}
        </p>

        <Card padding="lg" className="mt-8">
          <div className="flex flex-wrap items-center gap-5 border-b border-border-subtle pb-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border border-border-default bg-surface-muted font-display text-lg font-bold text-civic-blue">
              {showAvatar ? (
                <img
                  src={avatarUrl.trim()}
                  alt={displayName || email}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{getUserInitials(displayName || email)}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl font-semibold text-ink-primary">
                {displayName || email}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <RoleBadge role={activeRole} />
                <Badge
                  variant={accountStatus === 'active' ? 'success' : 'warning'}
                  showIcon={false}
                >
                  {t.account.accountStatuses[accountStatus]}
                </Badge>
              </div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-border-subtle pb-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink-primary">
                {t.account.roleLabel}
              </dt>
              <dd className="mt-1 text-ink-secondary">
                {t.account.roles[activeRole]}
              </dd>
              <p className="mt-1 text-xs text-ink-muted">
                {t.account.roleReadOnlyHelper}
              </p>
            </div>
            <div>
              <dt className="font-semibold text-ink-primary">
                {t.account.memberSinceLabel}
              </dt>
              <dd className="mt-1 text-ink-secondary">{memberSince || '—'}</dd>
            </div>
          </dl>

          {formError ? (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
            <Input
              label={t.account.fullNameLabel}
              required
              value={displayName}
              error={errors.displayName}
              onChange={(event) => {
                setDisplayName(event.target.value);
                setErrors((prev) => ({ ...prev, displayName: '' }));
              }}
            />

            <Input
              label={t.account.emailLabel}
              value={email}
              disabled
              helperText={t.account.emailReadOnlyHelper}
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

            <Input
              label={t.account.avatarUrlLabel}
              type="url"
              value={avatarUrl}
              placeholder={t.account.avatarUrlPlaceholder}
              helperText={t.account.avatarUrlHelper}
              error={errors.avatarUrl}
              onChange={(event) => {
                setAvatarUrl(event.target.value);
                setImageFailed(false);
                setErrors((prev) => ({ ...prev, avatarUrl: '' }));
              }}
            />

            <div className="pt-2">
              <Button type="submit" variant="primary" isLoading={saving}>
                {t.account.saveProfile}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
