import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  HeartHandshake,
  Info,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import { listPublicCampaigns } from '../services/campaignService';
import type { CampaignRecord } from '../types/campaigns';
import { formatPublishedDate } from '../utils/content';
import {
  buildDemoDonationReceipt,
  DONATION_PRESETS_NPR,
  formatNprAmount,
  validateDemoDonationAmount,
  validateDemoDonationInput,
  type DemoDonationReceipt,
} from '../utils/donation';
import { Badge } from '../components/ui/Badge';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Select, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';

/**
 * Demonstration-only campaign contribution simulator (/donate).
 *
 * Strict safeguard: holds simulated receipts exclusively in transient React session state,
 * requests zero financial credentials, executes zero external payment API calls, and never
 * combines simulated values with verified campaign impact metrics.
 */
export default function DonationDemoPage() {
  const { locale, t } = useI18n();
  const [searchParams] = useSearchParams();
  const initialCampaignParam = searchParams.get('campaign') ?? '';

  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [loadingCampaigns, setLoadingCampaigns] = useState(true);

  const [selectedCampaignSlug, setSelectedCampaignSlug] = useState<string>(initialCampaignParam);
  const [selectedPreset, setSelectedPreset] = useState<number | null>(DONATION_PRESETS_NPR[2]);
  const [customAmount, setCustomAmount] = useState<string>(String(DONATION_PRESETS_NPR[2]));
  const [supporterNote, setSupporterNote] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [activeReceipt, setActiveReceipt] = useState<DemoDonationReceipt | null>(null);
  const [sessionHistory, setSessionHistory] = useState<DemoDonationReceipt[]>([]);

  useEffect(() => {
    let active = true;
    setLoadingCampaigns(true);
    listPublicCampaigns({ page: 1, pageSize: 24 }, locale).then((res) => {
      if (!active) return;
      const eligible = res.items.filter(
        (c) => c.status === 'active' || c.status === 'upcoming' || c.status === 'completed',
      );
      setCampaigns(eligible);
      setSelectedCampaignSlug((current) => {
        if (current && eligible.some((item) => item.slug === current)) {
          return current;
        }
        return eligible[0]?.slug ?? '';
      });
      setLoadingCampaigns(false);
    });
    return () => {
      active = false;
    };
  }, [locale]);

  const selectedCampaign = useMemo(
    () => campaigns.find((item) => item.slug === selectedCampaignSlug) ?? null,
    [campaigns, selectedCampaignSlug],
  );

  const selectedCampaignTitle = useMemo(() => {
    if (!selectedCampaign) return '';
    return (
      selectedCampaign.translations[locale]?.title ??
      selectedCampaign.translations.en?.title ??
      selectedCampaign.translations.ne?.title ??
      selectedCampaign.slug
    );
  }, [selectedCampaign, locale]);

  const selectedCategoryTitle = useMemo(() => {
    if (!selectedCampaign) return '';
    const match = AWARENESS_CATEGORIES.find((cat) => cat.slug === selectedCampaign.categorySlug);
    return match ? t.categories.items[match.id].title : selectedCampaign.categorySlug;
  }, [selectedCampaign, t]);

  const liveAmountPreview = useMemo(() => {
    const check = validateDemoDonationAmount(customAmount);
    return check.valid && check.amountNpr !== null ? check.amountNpr : null;
  }, [customAmount]);

  function resolveFieldError(code: string | undefined): string | undefined {
    if (!code) return undefined;
    const key = code as keyof typeof t.donation.errors;
    return t.donation.errors[key] ?? code;
  }

  function handleSelectPreset(amount: number) {
    setSelectedPreset(amount);
    setCustomAmount(String(amount));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.amount;
      return next;
    });
  }

  function handleCustomAmountChange(rawValue: string) {
    setCustomAmount(rawValue);
    const trimmed = rawValue.trim();
    const numeric = Number(trimmed);
    const matchingPreset =
      Number.isInteger(numeric) && DONATION_PRESETS_NPR.includes(numeric) ? numeric : null;
    setSelectedPreset(matchingPreset);
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.amount;
      return next;
    });
  }

  function handleSimulateConfirmation(event: FormEvent) {
    event.preventDefault();
    const validation = validateDemoDonationInput({
      campaignSlug: selectedCampaignSlug,
      amountRaw: customAmount,
      supporterNote,
    });

    if (!validation.valid || validation.amountNpr === null || !selectedCampaign) {
      const mapped: Record<string, string> = {};
      if (validation.fieldErrors.campaign || !selectedCampaign) {
        mapped.campaign = t.donation.errors.campaignRequired;
      }
      if (validation.fieldErrors.amount) {
        mapped.amount = resolveFieldError(validation.fieldErrors.amount) ?? '';
      }
      if (validation.fieldErrors.supporterNote) {
        mapped.supporterNote = resolveFieldError(validation.fieldErrors.supporterNote) ?? '';
      }
      setFieldErrors(mapped);
      return;
    }

    const receipt = buildDemoDonationReceipt({
      campaignSlug: selectedCampaign.slug,
      campaignTitles: {
        en: selectedCampaign.translations.en?.title ?? selectedCampaign.slug,
        ne:
          selectedCampaign.translations.ne?.title ??
          selectedCampaign.translations.en?.title ??
          selectedCampaign.slug,
      },
      categorySlug: selectedCampaign.categorySlug,
      organizationName:
        selectedCampaign.organizationName ?? t.campaigns.platformOrganizerFallback,
      amountNpr: validation.amountNpr,
      supporterNote,
    });

    setFieldErrors({});
    setActiveReceipt(receipt);
    setSessionHistory((prev) => [receipt, ...prev].slice(0, 8));
  }

  function handleResetSimulation() {
    setActiveReceipt(null);
    setSupporterNote('');
    setFieldErrors({});
  }

  return (
    <div>
      <header className="border-b border-border-default bg-surface">
        <div className="portal-container py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="warning">{t.donation.demoBadge}</Badge>
          </div>
          <h1 className="mt-4 font-display text-display-lg font-bold text-ink-primary">
            {t.donation.pageTitle}
          </h1>
          <p className="mt-4 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.donation.pageLead}
          </p>
        </div>
      </header>

      <div className="portal-container py-10 md:py-12">
        {/* Prominent non-transactional disclaimer banner */}
        <div
          role="note"
          aria-label={t.donation.demoBadge}
          className="mb-8 flex items-start gap-3 rounded-[var(--radius-md)] border border-warning-border bg-warning-soft px-5 py-4 text-sm font-semibold leading-relaxed text-ink-primary"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <div className="space-y-1">
            <p>{t.donation.demoBannerText}</p>
            <p className="text-xs font-normal text-ink-secondary">{t.donation.sessionOnlyNotice}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary simulation column (form or confirmation receipt) */}
          <div className="lg:col-span-7">
            {activeReceipt ? (
              <Card padding="lg" className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-success-border bg-success-soft text-success">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-ink-primary">
                        {t.donation.receiptHeading}
                      </h2>
                      <p className="text-xs font-semibold text-warning">
                        {t.donation.receiptDemoStamp}
                      </p>
                    </div>
                  </div>
                  <Badge variant="warning">{t.donation.demoBadge}</Badge>
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {t.donation.receiptLead}
                </p>

                <dl className="divide-y divide-border-subtle rounded-[var(--radius-md)] border border-border-default bg-surface-muted px-5 py-2 text-sm">
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="text-ink-muted">{t.donation.receiptReferenceLabel}</dt>
                    <dd className="font-mono font-bold tracking-wide text-civic-blue">
                      {activeReceipt.referenceId}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="text-ink-muted">{t.donation.receiptCampaignLabel}</dt>
                    <dd className="font-semibold text-ink-primary sm:text-right">
                      {activeReceipt.campaignTitles[locale]}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="text-ink-muted">{t.donation.receiptAmountLabel}</dt>
                    <dd className="font-mono text-base font-bold tabular-nums text-crimson">
                      {formatNprAmount(activeReceipt.amountNpr, locale)}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="text-ink-muted">{t.donation.receiptTimestampLabel}</dt>
                    <dd className="font-mono text-xs tabular-nums text-ink-secondary">
                      {formatPublishedDate(activeReceipt.createdAtIso, locale)}
                    </dd>
                  </div>
                  {activeReceipt.supporterNote ? (
                    <div className="flex flex-col gap-1 py-3">
                      <dt className="text-ink-muted">{t.donation.receiptNoteLabel}</dt>
                      <dd className="text-ink-primary">{activeReceipt.supporterNote}</dd>
                    </div>
                  ) : null}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="primary" onClick={handleResetSimulation}>
                    <span className="inline-flex items-center gap-2">
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.donation.simulateAnotherButton}
                    </span>
                  </Button>
                  <Link to="/campaigns" className={getButtonClasses('secondary')}>
                    <span className="inline-flex items-center gap-2">
                      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.donation.returnCampaignsButton}
                    </span>
                  </Link>
                </div>
              </Card>
            ) : loadingCampaigns ? (
              <Card padding="lg">
                <LoadingState label={t.common.loading} />
              </Card>
            ) : (
              <Card padding="lg">
                <form onSubmit={handleSimulateConfirmation} noValidate className="space-y-8">
                  <section aria-labelledby="demo-campaign-heading" className="space-y-4">
                    <h2
                      id="demo-campaign-heading"
                      className="font-display text-lg font-bold text-ink-primary"
                    >
                      {t.donation.campaignSectionHeading}
                    </h2>

                    <Select
                      label={t.donation.campaignSelectLabel}
                      helperText={t.donation.campaignSelectHelper}
                      value={selectedCampaignSlug}
                      error={fieldErrors.campaign}
                      required
                      onChange={(event) => {
                        setSelectedCampaignSlug(event.target.value);
                        setFieldErrors((prev) => {
                          const next = { ...prev };
                          delete next.campaign;
                          return next;
                        });
                      }}
                    >
                      {campaigns.map((camp) => {
                        const title =
                          camp.translations[locale]?.title ??
                          camp.translations.en?.title ??
                          camp.translations.ne?.title ??
                          camp.slug;
                        return (
                          <option key={camp.id} value={camp.slug}>
                            {title}
                          </option>
                        );
                      })}
                    </Select>

                    {selectedCampaign ? (
                      <div className="rounded-[var(--radius-sm)] border border-border-subtle bg-surface-muted p-4 text-xs text-ink-secondary">
                        <p className="font-semibold text-ink-primary">{selectedCategoryTitle}</p>
                        <p className="mt-1">
                          <span className="text-ink-muted">{t.donation.campaignOrganizerLabel}: </span>
                          {selectedCampaign.organizationName ?? t.campaigns.platformOrganizerFallback}
                          {' · '}
                          <span className="text-ink-muted">{t.donation.campaignLocationLabel}: </span>
                          {selectedCampaign.locationProvince}
                        </p>
                      </div>
                    ) : null}
                  </section>

                  <section
                    aria-labelledby="demo-amount-heading"
                    className="space-y-4 border-t border-border-subtle pt-6"
                  >
                    <h2
                      id="demo-amount-heading"
                      className="font-display text-lg font-bold text-ink-primary"
                    >
                      {t.donation.amountSectionHeading}
                    </h2>

                    <div>
                      <p className="mb-2.5 text-sm font-semibold text-ink-primary">
                        {t.donation.presetLabel}
                      </p>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                        {DONATION_PRESETS_NPR.map((preset) => {
                          const active = selectedPreset === preset;
                          return (
                            <button
                              key={preset}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleSelectPreset(preset)}
                              className={[
                                'min-h-[44px] cursor-pointer rounded-[var(--radius-sm)] border px-3 py-2 text-sm font-semibold tabular-nums whitespace-nowrap transition-colors duration-150',
                                active
                                  ? 'border-crimson bg-crimson text-white'
                                  : 'border-border-default bg-surface text-ink-primary hover:border-border-strong hover:bg-surface-muted',
                              ].join(' ')}
                            >
                              {formatNprAmount(preset, locale)}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Input
                      label={t.donation.customAmountLabel}
                      type="text"
                      inputMode="numeric"
                      value={customAmount}
                      placeholder={t.donation.customAmountPlaceholder}
                      helperText={t.donation.customAmountHelper}
                      error={fieldErrors.amount}
                      required
                      onChange={(event) => handleCustomAmountChange(event.target.value)}
                    />

                    <Textarea
                      label={t.donation.noteLabel}
                      rows={3}
                      maxLength={240}
                      value={supporterNote}
                      placeholder={t.donation.notePlaceholder}
                      helperText={t.donation.noteHelper}
                      error={fieldErrors.supporterNote}
                      onChange={(event) => {
                        setSupporterNote(event.target.value);
                        setFieldErrors((prev) => {
                          const next = { ...prev };
                          delete next.supporterNote;
                          return next;
                        });
                      }}
                    />
                  </section>

                  <div
                    role="note"
                    className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-info-border bg-info-soft px-4 py-3 text-xs leading-relaxed text-info"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>{t.donation.noCredentialsNotice}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                    <Link to="/campaigns" className={getButtonClasses('ghost')}>
                      {t.donation.returnCampaignsButton}
                    </Link>
                    <Button type="submit" variant="primary" size="lg">
                      <span className="inline-flex items-center gap-2">
                        <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {t.donation.confirmButton}
                      </span>
                    </Button>
                  </div>
                </form>
              </Card>
            )}
          </div>

          {/* Sticky live summary ledger & browser-session receipt log */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <Card tone="muted" padding="lg" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-ink-primary">
                  {t.donation.summaryHeading}
                </h2>
                <Badge variant="warning" showIcon={false}>
                  {t.donation.demoBadge}
                </Badge>
              </div>

              <dl className="divide-y divide-border-subtle text-sm">
                <div className="flex flex-col gap-1 py-3">
                  <dt className="text-xs font-medium text-ink-muted">
                    {t.donation.summaryCampaignLabel}
                  </dt>
                  <dd className="font-semibold text-ink-primary">
                    {selectedCampaignTitle || t.donation.campaignNoSelection}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="text-xs font-medium text-ink-muted">
                    {t.donation.summaryAmountLabel}
                  </dt>
                  <dd className="font-mono text-lg font-bold tabular-nums text-crimson">
                    {liveAmountPreview !== null ? formatNprAmount(liveAmountPreview, locale) : '—'}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="text-xs font-medium text-ink-muted">
                    {t.donation.summaryStatusLabel}
                  </dt>
                  <dd className="text-xs font-semibold text-warning">
                    {t.donation.summaryStatusValue}
                  </dd>
                </div>
              </dl>

              <div className="flex items-start gap-2 rounded-[var(--radius-sm)] border border-border-default bg-surface p-3 text-xs leading-relaxed text-ink-secondary">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue" aria-hidden="true" />
                <p>{t.donation.summaryImpactIsolationNote}</p>
              </div>
            </Card>

            <Card padding="md" className="space-y-3">
              <div>
                <h3 className="font-display text-base font-bold text-ink-primary">
                  {t.donation.sessionHistoryHeading}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">{t.donation.sessionHistoryLead}</p>
              </div>

              {sessionHistory.length === 0 ? (
                <p className="rounded-[var(--radius-sm)] border border-border-subtle bg-surface-muted px-3 py-3 text-xs text-ink-muted">
                  {t.donation.sessionHistoryEmpty}
                </p>
              ) : (
                <ul className="divide-y divide-border-subtle">
                  {sessionHistory.map((item) => (
                    <li key={item.referenceId} className="py-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-civic-blue">
                          {item.referenceId}
                        </span>
                        <span className="font-mono font-bold tabular-nums text-ink-primary">
                          {formatNprAmount(item.amountNpr, locale)}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-ink-secondary">
                        {item.campaignTitles[locale]}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
