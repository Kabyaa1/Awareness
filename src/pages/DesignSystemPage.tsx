import { useState, type FormEvent } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { validateEmail, validateRequired } from '../utils/validation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { Input, Select, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { Modal } from '../components/ui/Modal';
import { useNotifications } from '../components/ui/Notification';

/** Color swatch metadata linked directly to centralized CSS variables. */
const COLOR_SWATCHES = [
  { name: 'Nepal Crimson', token: '--color-crimson', bgClass: 'bg-crimson' },
  { name: 'Civic Blue', token: '--color-civic-blue', bgClass: 'bg-civic-blue' },
  { name: 'Archival Canvas', token: '--color-canvas', bgClass: 'bg-canvas' },
  { name: 'Surface White', token: '--color-surface', bgClass: 'bg-surface' },
  { name: 'Surface Muted', token: '--color-surface-muted', bgClass: 'bg-surface-muted' },
  { name: 'Primary Ink', token: '--color-ink-primary', bgClass: 'bg-ink-primary' },
  { name: 'Success Green', token: '--color-success', bgClass: 'bg-success' },
  { name: 'Warning Amber', token: '--color-warning', bgClass: 'bg-warning' },
];

/** Interactive showcase documenting all shared Phase 1 design tokens and UI primitives. */
export default function DesignSystemPage() {
  const { t } = useI18n();
  const { notify } = useNotifications();
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('health');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    notes?: string;
  }>({});

  const resolveErrorText = (code?: string): string | undefined => {
    if (!code) {
      return undefined;
    }
    if (code === 'tooShort') {
      return t.designSystem.validationErrors.tooShort;
    }
    if (code === 'invalidEmail') {
      return t.designSystem.validationErrors.invalidEmail;
    }
    return t.designSystem.validationErrors.required;
  };

  const handleValidate = (event: FormEvent) => {
    event.preventDefault();
    const nameCheck = validateRequired(name, 2);
    const emailCheck = validateEmail(email);
    const notesCheck = validateRequired(notes, 10);

    const nextErrors = {
      name: nameCheck.valid ? undefined : resolveErrorText(nameCheck.error),
      email: emailCheck.valid ? undefined : resolveErrorText(emailCheck.error),
      notes: notesCheck.valid ? undefined : resolveErrorText(notesCheck.error),
    };
    setErrors(nextErrors);

    if (!nextErrors.name && !nextErrors.email && !nextErrors.notes) {
      notify({
        variant: 'success',
        title: t.designSystem.validationSuccessTitle,
        description: t.designSystem.validationSuccessBody,
      });
    } else {
      notify({
        variant: 'error',
        title: t.designSystem.noticeMessages.errorTitle,
        description: t.designSystem.noticeMessages.errorBody,
      });
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('health');
    setNotes('');
    setErrors({});
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <header className="border-b border-border-default pb-8">
        <div className="max-w-[var(--layout-prose-width)]">
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.designSystem.title}
          </h1>
          <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.designSystem.lead}
          </p>
        </div>
      </header>

      <div className="mt-12 flex flex-col gap-14">
        {/* Centralized color tokens section. */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-primary">
            {t.designSystem.tokensTitle}
          </h2>
          <p className="mt-2 max-w-[var(--layout-prose-width)] text-sm text-ink-secondary">
            {t.designSystem.tokensLead}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface"
              >
                <div className={`h-16 w-full border-b border-border-subtle ${swatch.bgClass}`} />
                <div className="p-3">
                  <p className="text-sm font-semibold text-ink-primary">{swatch.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-ink-muted">{swatch.token}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bilingual typography hierarchy sample. */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-primary">
            {t.designSystem.typographyTitle}
          </h2>
          <p className="mt-2 max-w-[var(--layout-prose-width)] text-sm text-ink-secondary">
            {t.designSystem.typographyLead}
          </p>
          <Card className="mt-6">
            <p className="font-display text-2xl font-semibold leading-snug text-ink-primary md:text-3xl">
              {t.designSystem.displaySample}
            </p>
            <p className="mt-4 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.designSystem.bodySample}
            </p>
          </Card>
        </section>

        {/* Button variants and semantic badges. */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-ink-primary">
              {t.designSystem.buttonsTitle}
            </h2>
            <Card className="mt-4 flex flex-wrap items-center gap-3">
              <Button variant="primary">{t.designSystem.btnPrimary}</Button>
              <Button variant="secondary">{t.designSystem.btnSecondary}</Button>
              <Button variant="ghost">{t.designSystem.btnGhost}</Button>
              <Button variant="danger">{t.designSystem.btnDanger}</Button>
              <Button variant="primary" isLoading>
                {t.designSystem.btnLoading}
              </Button>
              <Button variant="secondary" disabled>
                {t.designSystem.btnDisabled}
              </Button>
            </Card>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-ink-primary">
              {t.designSystem.badgesTitle}
            </h2>
            <Card className="mt-4 flex flex-wrap items-center gap-3">
              <Badge variant="info">{t.designSystem.badgeInfo}</Badge>
              <Badge variant="success">{t.designSystem.badgeSuccess}</Badge>
              <Badge variant="warning">{t.designSystem.badgeWarning}</Badge>
              <Badge variant="error">{t.designSystem.badgeError}</Badge>
            </Card>
          </div>
        </section>

        {/* Interactive accessible form validation demo. */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-primary">
            {t.designSystem.formsTitle}
          </h2>
          <p className="mt-2 max-w-[var(--layout-prose-width)] text-sm text-ink-secondary">
            {t.designSystem.formsLead}
          </p>
          <Card className="mt-6 max-w-2xl">
            <form onSubmit={handleValidate} noValidate className="flex flex-col gap-5">
              <Input
                label={t.designSystem.fieldNameLabel}
                placeholder={t.designSystem.fieldNamePlaceholder}
                value={name}
                onChange={(event) => setName(event.target.value)}
                error={errors.name}
                required
              />
              <Input
                type="email"
                label={t.designSystem.fieldEmailLabel}
                placeholder={t.designSystem.fieldEmailPlaceholder}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={errors.email}
                required
              />
              <Select
                label={t.designSystem.fieldTopicLabel}
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
              >
                <option value="health">{t.designSystem.fieldTopicOptions.health}</option>
                <option value="rights">{t.designSystem.fieldTopicOptions.rights}</option>
                <option value="environment">{t.designSystem.fieldTopicOptions.environment}</option>
                <option value="education">{t.designSystem.fieldTopicOptions.education}</option>
              </Select>
              <Textarea
                label={t.designSystem.fieldNotesLabel}
                placeholder={t.designSystem.fieldNotesPlaceholder}
                helperText={t.designSystem.fieldNotesHelper}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                error={errors.notes}
                required
              />
              <div className="flex flex-wrap gap-3 pt-1">
                <Button type="submit" variant="primary">
                  {t.designSystem.validateButton}
                </Button>
                <Button type="button" variant="ghost" onClick={handleReset}>
                  {t.designSystem.resetButton}
                </Button>
              </div>
            </form>
          </Card>
        </section>

        {/* Global notifications and native modal dialog controls. */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink-primary">
              {t.designSystem.notificationsTitle}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {t.designSystem.notificationsLead}
            </p>
            <Card className="mt-4 flex flex-wrap gap-3">
              <Button
                variant="secondary"
                onClick={() =>
                  notify({
                    variant: 'info',
                    title: t.designSystem.noticeMessages.infoTitle,
                    description: t.designSystem.noticeMessages.infoBody,
                  })
                }
              >
                {t.designSystem.triggerInfo}
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  notify({
                    variant: 'success',
                    title: t.designSystem.noticeMessages.successTitle,
                    description: t.designSystem.noticeMessages.successBody,
                  })
                }
              >
                {t.designSystem.triggerSuccess}
              </Button>
              <Button
                variant="ghost"
                onClick={() =>
                  notify({
                    variant: 'warning',
                    title: t.designSystem.noticeMessages.warningTitle,
                    description: t.designSystem.noticeMessages.warningBody,
                  })
                }
              >
                {t.designSystem.triggerWarning}
              </Button>
              <Button
                variant="danger"
                onClick={() =>
                  notify({
                    variant: 'error',
                    title: t.designSystem.noticeMessages.errorTitle,
                    description: t.designSystem.noticeMessages.errorBody,
                  })
                }
              >
                {t.designSystem.triggerError}
              </Button>
            </Card>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-ink-primary">
              {t.designSystem.modalTitle}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {t.designSystem.modalLead}
            </p>
            <Card className="mt-4 flex items-center">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                {t.designSystem.openModal}
              </Button>
            </Card>
          </div>
        </section>

        {/* Loading, empty, and error state showcases. */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-primary">
            {t.designSystem.statesTitle}
          </h2>
          <p className="mt-2 max-w-[var(--layout-prose-width)] text-sm text-ink-secondary">
            {t.designSystem.statesLead}
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <LoadingState label={t.designSystem.loadingLabel} />
            <EmptyState
              title={t.designSystem.emptyTitle}
              description={t.designSystem.emptyBody}
            />
            <ErrorState
              title={t.designSystem.errorTitle}
              description={t.designSystem.errorBody}
              retryLabel={t.designSystem.retryAction}
              onRetry={() =>
                notify({
                  variant: 'info',
                  title: t.designSystem.retriedToast,
                })
              }
            />
          </div>
        </section>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t.designSystem.modalHeading}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              {t.designSystem.modalCancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalOpen(false);
                notify({
                  variant: 'success',
                  title: t.designSystem.noticeMessages.successTitle,
                });
              }}
            >
              {t.designSystem.modalConfirm}
            </Button>
          </>
        }
      >
        <p>{t.designSystem.modalBody}</p>
      </Modal>
    </div>
  );
}
