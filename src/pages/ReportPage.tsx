import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  FileUp,
  Lock,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  encodeFileToBase64,
  submitAnonymousReport,
} from '../services/reportingService';
import type {
  ReportAttachmentDraft,
  ReportCategorySlug,
} from '../types/community';
import {
  MAX_REPORT_ATTACHMENTS,
  REPORT_CATEGORY_SLUGS,
  validateReportAttachmentFile,
  validateReportFormInput,
} from '../utils/community';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';
import { useNotifications } from '../components/ui/Notification';

/** Publicly accessible anonymous reporting form requiring zero login or personal details. */
export default function ReportPage() {
  const { t } = useI18n();
  const { notify } = useNotifications();
  const navigate = useNavigate();

  const [category, setCategory] = useState<ReportCategorySlug>('civic_public_service');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [generalLocation, setGeneralLocation] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [optionalContact, setOptionalContact] = useState('');
  const [website, setWebsite] = useState('');
  const [attachments, setAttachments] = useState<ReportAttachmentDraft[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitErrorCode, setSubmitErrorCode] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function resolveFieldError(code: string | undefined): string | undefined {
    if (!code) return undefined;
    if (code === 'required') {
      return t.account.errors.required;
    }
    return (
      t.reporting.errors[code as keyof typeof t.reporting.errors] ??
      t.reporting.errors.unknownError
    );
  }

  async function handleFileSelect(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (files.length === 0) return;

    if (attachments.length + files.length > MAX_REPORT_ATTACHMENTS) {
      setErrors((prev) => ({
        ...prev,
        attachments: t.reporting.errors.tooManyAttachments,
      }));
      return;
    }

    const nextItems: ReportAttachmentDraft[] = [];
    for (const file of files) {
      const check = validateReportAttachmentFile(file);
      if (!check.valid) {
        setErrors((prev) => ({
          ...prev,
          attachments:
            t.reporting.errors[
              check.errorCode as keyof typeof t.reporting.errors
            ] ?? t.reporting.errors.invalidAttachment,
        }));
        return;
      }
      try {
        const contentBase64 = await encodeFileToBase64(file);
        nextItems.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          filename: file.name,
          mimeType: file.type as ReportAttachmentDraft['mimeType'],
          sizeBytes: file.size,
          contentBase64,
        });
      } catch {
        setErrors((prev) => ({
          ...prev,
          attachments: t.reporting.errors.invalidAttachment,
        }));
        return;
      }
    }

    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.attachments;
      return copy;
    });
    setAttachments((prev) => [...prev, ...nextItems]);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitErrorCode(null);

    const validation = validateReportFormInput({
      category,
      title,
      description,
      generalLocation,
      incidentDate,
      optionalContact,
    });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitting(true);
    const receipt = await submitAnonymousReport({
      category,
      title,
      description,
      generalLocation,
      incidentDate,
      optionalContact,
      website,
      attachments: attachments.map((item) => ({
        filename: item.filename,
        mimeType: item.mimeType,
        contentBase64: item.contentBase64,
      })),
    });
    setSubmitting(false);

    if (!receipt.ok || !receipt.referenceCode) {
      const code = receipt.errorCode ?? 'unknownError';
      setSubmitErrorCode(code);
      notify({
        variant: 'error',
        title:
          t.reporting.errors[code as keyof typeof t.reporting.errors] ??
          t.reporting.errors.unknownError,
      });
      return;
    }

    // Pass only non-sensitive receipt data to the confirmation screen via ephemeral router state.
    navigate('/report/confirmation', {
      replace: true,
      state: {
        referenceCode: receipt.referenceCode,
        category: receipt.category ?? category,
        submittedAt: receipt.submittedAt ?? new Date().toISOString(),
        persisted: Boolean(receipt.persisted),
      },
    });
  }

  return (
    <div>
      <header className="border-b border-border-default bg-surface">
        <div className="portal-container py-10 md:py-14">
          <Badge variant="info" showIcon={false}>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.reporting.anonymousBadge}
            </span>
          </Badge>
          <h1 className="mt-4 font-display text-display-lg font-bold text-ink-primary">
            {t.reporting.pageTitle}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.reporting.pageLead}
          </p>
        </div>
      </header>

      <div className="portal-container py-10 md:py-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <div
            role="note"
            className="rounded-[var(--radius-md)] border border-error-border bg-error-soft p-5"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-error">
                  {t.reporting.emergencyWarningTitle}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {t.reporting.emergencyWarningBody}
                </p>
              </div>
            </div>
          </div>

          <div
            role="note"
            className="rounded-[var(--radius-md)] border border-warning-border bg-warning-soft p-5"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-warning">
                  {t.reporting.privacyWarningTitle}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {t.reporting.privacyWarningBody}
                </p>
              </div>
            </div>
          </div>

          <Card>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Hidden honeypot input catching automated spam bots without disturbing screen readers */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="report-website-trap">
                  {t.reporting.honeypotLabel}
                </label>
                <input
                  id="report-website-trap"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-ink-primary">
                  {t.reporting.categoryLabel}{' '}
                  <span className="text-crimson" aria-hidden="true">
                    *
                  </span>
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {REPORT_CATEGORY_SLUGS.map((slug) => {
                    const selected = category === slug;
                    const meta = t.reporting.categories[slug];
                    return (
                      <label
                        key={slug}
                        className={[
                          'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border p-4 transition-colors duration-150',
                          selected
                            ? 'border-civic-blue bg-civic-blue-soft'
                            : 'border-border-default bg-surface hover:border-border-strong',
                        ].join(' ')}
                      >
                        <input
                          type="radio"
                          name="report-category"
                          value={slug}
                          checked={selected}
                          onChange={() => setCategory(slug)}
                          className="mt-1 h-4 w-4 accent-civic-blue"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-ink-primary">
                            {meta.label}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-ink-secondary">
                            {meta.description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.category ? (
                  <p role="alert" className="mt-2 text-xs font-medium text-error">
                    {resolveFieldError(errors.category)}
                  </p>
                ) : null}
              </fieldset>

              <Input
                label={t.reporting.titleLabel}
                placeholder={t.reporting.titlePlaceholder}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                error={resolveFieldError(errors.title)}
                required
              />

              <Textarea
                label={t.reporting.descriptionLabel}
                placeholder={t.reporting.descriptionPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                error={resolveFieldError(errors.description)}
                rows={6}
                required
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  label={t.reporting.locationLabel}
                  placeholder={t.reporting.locationPlaceholder}
                  helperText={t.reporting.locationHelper}
                  value={generalLocation}
                  onChange={(e) => setGeneralLocation(e.target.value)}
                  error={resolveFieldError(errors.generalLocation)}
                />
                <Input
                  type="date"
                  label={t.reporting.dateLabel}
                  helperText={t.reporting.dateHelper}
                  value={incidentDate}
                  max={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  error={resolveFieldError(errors.incidentDate)}
                />
              </div>

              <div>
                <label
                  htmlFor="report-attachments-input"
                  className="block text-sm font-semibold text-ink-primary"
                >
                  {t.reporting.attachmentsLabel}
                </label>
                <p className="mt-1 text-xs text-ink-muted">
                  {t.reporting.attachmentsHelper}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="report-attachments-input"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border border-border-default bg-surface px-4 py-2 text-sm font-semibold text-ink-primary hover:bg-surface-muted"
                  >
                    <FileUp className="h-4 w-4 text-civic-blue" aria-hidden="true" />
                    <span>{t.reporting.attachmentsLabel}</span>
                    <input
                      id="report-attachments-input"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      multiple
                      disabled={attachments.length >= MAX_REPORT_ATTACHMENTS}
                      onChange={handleFileSelect}
                      className="sr-only"
                    />
                  </label>
                </div>

                {errors.attachments ? (
                  <p role="alert" className="mt-2 text-xs font-medium text-error">
                    {errors.attachments}
                  </p>
                ) : null}

                {attachments.length > 0 ? (
                  <ul className="mt-3 space-y-2" aria-label={t.reporting.attachmentsSelected}>
                    {attachments.map((file) => (
                      <li
                        key={file.id}
                        className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-border-subtle bg-canvas px-3.5 py-2 text-sm"
                      >
                        <span className="truncate font-medium text-ink-primary">
                          {file.filename} ({Math.max(1, Math.round(file.sizeBytes / 1024))} KB)
                        </span>
                        <Button
                          variant="ghost"
                          onClick={() =>
                            setAttachments((prev) =>
                              prev.filter((item) => item.id !== file.id),
                            )
                          }
                        >
                          <span className="inline-flex items-center gap-1">
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.reporting.removeAttachment}
                          </span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <Input
                label={t.reporting.contactLabel}
                placeholder={t.reporting.contactPlaceholder}
                helperText={t.reporting.contactHelper}
                value={optionalContact}
                onChange={(e) => setOptionalContact(e.target.value)}
                error={resolveFieldError(errors.optionalContact)}
              />

              {submitErrorCode ? (
                <div
                  role="alert"
                  className="rounded-[var(--radius-sm)] border border-error-border bg-error-soft p-4 text-sm font-medium text-error"
                >
                  {t.reporting.errors[
                    submitErrorCode as keyof typeof t.reporting.errors
                  ] ?? t.reporting.errors.unknownError}
                </div>
              ) : null}

              <div className="border-t border-border-subtle pt-5">
                <Button type="submit" variant="primary" size="lg" isLoading={submitting}>
                  {submitting ? t.reporting.submittingButton : t.reporting.submitButton}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
