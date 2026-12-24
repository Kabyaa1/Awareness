import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  fetchOwnOrganization,
  submitOrganizationVerification,
} from '../services/authService';
import type {
  OrganizationProfileRecord,
  OrganizationSubmissionInput,
  OrganizationVerificationRequestRecord,
} from '../types/auth';
import { validateOrganizationInput } from '../utils/rbac';
import { VerificationBadge } from '../components/auth/RoleBadge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';

const EMPTY_FORM: OrganizationSubmissionInput = {
  name: '',
  registrationNumber: '',
  province: '',
  district: '',
  contactEmail: '',
  websiteUrl: '',
  missionSummary: '',
  submittedNotes: '',
};

/** Organization verification submission and status view; never auto-grants verified status. */
export default function OrganizationPage() {
  const { user, refreshProfile } = useAuth();
  const { t } = useI18n();
  const { notify } = useNotifications();

  const [organization, setOrganization] = useState<OrganizationProfileRecord | null>(null);
  const [latestRequest, setLatestRequest] =
    useState<OrganizationVerificationRequestRecord | null>(null);
  const [form, setForm] = useState<OrganizationSubmissionInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const data = await fetchOwnOrganization(user.id);
    setOrganization(data.organization);
    setLatestRequest(data.latestRequest);
    if (data.organization) {
      setForm({
        name: data.organization.name,
        registrationNumber: data.organization.registrationNumber,
        province: data.organization.province,
        district: data.organization.district,
        contactEmail: data.organization.contactEmail,
        websiteUrl: data.organization.websiteUrl ?? '',
        missionSummary: data.organization.missionSummary,
        submittedNotes: '',
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadData();
  }, [user?.id]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const rawErrors = validateOrganizationInput(form);
    const localizedErrors: Record<string, string> = {};
    for (const [field, code] of Object.entries(rawErrors)) {
      const errorKey = code as keyof typeof t.account.errors;
      localizedErrors[field] = t.account.errors[errorKey];
    }
    setErrors(localizedErrors);
    if (Object.keys(localizedErrors).length > 0 || !user) {
      return;
    }

    setSubmitting(true);
    const result = await submitOrganizationVerification(user.id, form);
    setSubmitting(false);

    if (!result.ok) {
      const code = result.errorCode ?? 'unknownError';
      setFormError(t.account.errors[code]);
      return;
    }

    notify({
      variant: 'success',
      title: t.account.orgSubmittedTitle,
      description: t.account.orgSubmittedBody,
    });
    await Promise.all([loadData(), refreshProfile()]);
  };

  const updateField = (key: keyof OrganizationSubmissionInput, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  return (
    <div className="portal-container py-10 md:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.orgTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.orgLead}
        </p>

        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.account.orgPolicyNote}</p>
        </div>

        {loading ? (
          <div className="mt-8">
            <LoadingState label={t.common.loading} />
          </div>
        ) : (
          <Card padding="lg" className="mt-8">
            {organization ? (
              <div className="mb-6 flex flex-col gap-3 border-b border-border-subtle pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink-primary">
                    {t.account.orgStatusLabel}
                  </span>
                  <VerificationBadge status={organization.verificationStatus} />
                </div>
                {latestRequest?.reviewNotes ? (
                  <p className="text-sm text-ink-secondary">
                    <span className="font-semibold text-ink-primary">
                      {t.account.orgReviewNoteLabel}:
                    </span>{' '}
                    {latestRequest.reviewNotes}
                  </p>
                ) : null}
              </div>
            ) : null}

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
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  label={t.account.orgNameLabel}
                  required
                  value={form.name}
                  error={errors.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
                <Input
                  label={t.account.orgRegLabel}
                  required
                  value={form.registrationNumber}
                  error={errors.registrationNumber}
                  onChange={(e) => updateField('registrationNumber', e.target.value)}
                />
                <Input
                  label={t.account.orgProvinceLabel}
                  required
                  value={form.province}
                  error={errors.province}
                  onChange={(e) => updateField('province', e.target.value)}
                />
                <Input
                  label={t.account.orgDistrictLabel}
                  required
                  value={form.district}
                  error={errors.district}
                  onChange={(e) => updateField('district', e.target.value)}
                />
                <Input
                  label={t.account.orgEmailLabel}
                  type="email"
                  required
                  value={form.contactEmail}
                  error={errors.contactEmail}
                  onChange={(e) => updateField('contactEmail', e.target.value)}
                />
                <Input
                  label={t.account.orgWebsiteLabel}
                  type="url"
                  placeholder="https://..."
                  value={form.websiteUrl}
                  error={errors.websiteUrl}
                  onChange={(e) => updateField('websiteUrl', e.target.value)}
                />
              </div>

              <Textarea
                label={t.account.orgMissionLabel}
                required
                rows={4}
                value={form.missionSummary}
                error={errors.missionSummary}
                onChange={(e) => updateField('missionSummary', e.target.value)}
              />

              <Textarea
                label={t.account.orgNotesLabel}
                rows={3}
                value={form.submittedNotes}
                onChange={(e) => updateField('submittedNotes', e.target.value)}
              />

              <div className="pt-2">
                <Button type="submit" variant="primary" isLoading={submitting}>
                  {t.account.orgSubmitButton}
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
