import { useEffect, useState, type FormEvent } from 'react';
import { Info, Plus, ShieldCheck } from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { useNotifications } from '../components/ui/Notification';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  addCampaignActivity,
  listApprovedOrganizationsForCampaigns,
  listCampaignRosterForManager,
  listManageableCampaigns,
  publishCampaignUpdate,
  recordCampaignImpactMetric,
  saveManagedCampaign,
  toggleCampaignActivityCompleted,
  uploadCampaignCoverImage,
  verifyCampaignImpactRecord,
  verifyCampaignParticipantAttendance,
  type CampaignRosterMember,
} from '../services/campaignService';
import type { OrganizationProfileRecord } from '../types/auth';
import type {
  CampaignFormInput,
  CampaignRecord,
  CampaignStatus,
  ImpactMetricTier,
  ImpactMetricType,
} from '../types/campaigns';
import { NEPAL_PROVINCES, resolveCampaignTranslation } from '../utils/campaigns';
import { formatPublishedDate } from '../utils/content';
import { canVerifyCampaignAttendance, hasPermission } from '../utils/rbac';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Select, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';

const EMPTY_FORM: CampaignFormInput = {
  slug: '',
  categorySlug: 'education-literacy',
  status: 'draft',
  startDate: '',
  endDate: '',
  locationProvince: 'Bagmati',
  locationDistrict: '',
  locationSummary: '',
  isOnline: false,
  participationRequiresVerification: false,
  maxParticipants: '',
  coverImagePath: '',
  titleEn: '',
  titleNe: '',
  descriptionEn: '',
  descriptionNe: '',
  objectivesEn: '',
  objectivesNe: '',
  participationInfoEn: '',
  participationInfoNe: '',
  coverImageAltEn: '',
  coverImageAltNe: '',
};

function campaignToFormInput(campaign: CampaignRecord): CampaignFormInput {
  return {
    slug: campaign.slug,
    categorySlug: campaign.categorySlug,
    status: campaign.status,
    startDate: campaign.startDate,
    endDate: campaign.endDate,
    locationProvince: campaign.locationProvince,
    locationDistrict: campaign.locationDistrict ?? '',
    locationSummary: campaign.locationSummary ?? '',
    isOnline: campaign.isOnline,
    participationRequiresVerification: campaign.participationRequiresVerification,
    maxParticipants: campaign.maxParticipants !== null ? String(campaign.maxParticipants) : '',
    coverImagePath: campaign.coverImagePath ?? '',
    titleEn: campaign.translations.en?.title ?? '',
    titleNe: campaign.translations.ne?.title ?? '',
    descriptionEn: campaign.translations.en?.description ?? '',
    descriptionNe: campaign.translations.ne?.description ?? '',
    objectivesEn: (campaign.translations.en?.objectives ?? []).join('\n'),
    objectivesNe: (campaign.translations.ne?.objectives ?? []).join('\n'),
    participationInfoEn: campaign.translations.en?.participationInfo ?? '',
    participationInfoNe: campaign.translations.ne?.participationInfo ?? '',
    coverImageAltEn: campaign.translations.en?.coverImageAlt ?? '',
    coverImageAltNe: campaign.translations.ne?.coverImageAlt ?? '',
  };
}

/** Protected Campaign Studio & Impact Audit Console for creators, verified organizations, and administrators. */
export default function CampaignManagePage() {
  const { locale, t } = useI18n();
  const { user, role, isConfigured } = useAuth();
  const { notify } = useNotifications();

  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'supabase' | 'preview'>('preview');
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [approvedOrgs, setApprovedOrgs] = useState<OrganizationProfileRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedOrgId, setSelectedOrgId] = useState<string>('');
  const [form, setForm] = useState<CampaignFormInput>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [roster, setRoster] = useState<CampaignRosterMember[]>([]);
  const [actTitleEn, setActTitleEn] = useState('');
  const [actTitleNe, setActTitleNe] = useState('');
  const [actDate, setActDate] = useState('');
  const [actLocation, setActLocation] = useState('');
  const [actMaterials, setActMaterials] = useState('0');
  const [actCompleted, setActCompleted] = useState(false);

  const [updTitleEn, setUpdTitleEn] = useState('');
  const [updTitleNe, setUpdTitleNe] = useState('');
  const [updBodyEn, setUpdBodyEn] = useState('');
  const [updBodyNe, setUpdBodyNe] = useState('');

  const [metricType, setMetricType] = useState<ImpactMetricType>('materials_distributed');
  const [metricValue, setMetricValue] = useState('0');
  const [unitEn, setUnitEn] = useState('printed guides');
  const [unitNe, setUnitNe] = useState('मुद्रित सामग्री');
  const [sourceSummary, setSourceSummary] = useState('');

  const canVerifyImpact = hasPermission(role, 'canVerifyCampaignImpact');

  async function refreshAll(preferId?: string | null) {
    if (!user) {
      return;
    }
    setLoading(true);
    const [campRes, orgRes] = await Promise.all([
      listManageableCampaigns(user.id, role),
      listApprovedOrganizationsForCampaigns(user.id, role),
    ]);
    setCampaigns(campRes.items);
    setSource(campRes.source);
    setApprovedOrgs(orgRes);

    const targetId = preferId !== undefined ? preferId : selectedId ?? campRes.items[0]?.id ?? null;
    const match = campRes.items.find((c) => c.id === targetId) ?? null;
    if (match) {
      setSelectedId(match.id);
      setForm(campaignToFormInput(match));
      setSelectedOrgId(match.organizationId ?? '');
      const members = await listCampaignRosterForManager(match.id);
      setRoster(members);
    } else {
      setSelectedId(null);
      setForm(EMPTY_FORM);
      setSelectedOrgId(orgRes[0]?.id ?? '');
      setRoster([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    void refreshAll();
  }, [user?.id, role]);

  const activeCampaign = campaigns.find((c) => c.id === selectedId) ?? null;

  function startNewCampaign() {
    setSelectedId(null);
    setForm(EMPTY_FORM);
    setSelectedOrgId(approvedOrgs[0]?.id ?? '');
    setFieldErrors({});
    setRoster([]);
  }

  async function selectCampaign(campaign: CampaignRecord) {
    setSelectedId(campaign.id);
    setForm(campaignToFormInput(campaign));
    setSelectedOrgId(campaign.organizationId ?? '');
    setFieldErrors({});
    const members = await listCampaignRosterForManager(campaign.id);
    setRoster(members);
  }

  async function handleImageUpload(file: File | undefined) {
    if (!file) {
      return;
    }
    setUploadingImage(true);
    const res = await uploadCampaignCoverImage(
      file,
      form.status === 'active' || form.status === 'upcoming' || form.status === 'completed',
    );
    setUploadingImage(false);
    if (!res.ok || !res.publicUrl) {
      const errorKey = (res.error ?? 'backendRequired') as keyof typeof t.campaigns.errors;
      notify({
        variant: 'error',
        title: t.campaigns.uploadCoverLabel,
        description: t.campaigns.errors[errorKey] ?? res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    setForm((prev) => ({ ...prev, coverImagePath: res.publicUrl ?? '' }));
  }

  async function handleSaveCampaign(event: FormEvent) {
    event.preventDefault();
    if (!user) {
      return;
    }
    setSaving(true);
    const res = await saveManagedCampaign({
      campaignId: selectedId ?? undefined,
      userId: user.id,
      organizationId: selectedOrgId || null,
      input: form,
    });
    setSaving(false);

    if (!res.ok) {
      setFieldErrors(res.fieldErrors ?? {});
      notify({
        variant: 'error',
        title: t.campaigns.saveCampaignButton,
        description:
          res.error === 'backendRequired'
            ? t.campaigns.errors.backendRequired
            : res.error === 'validationFailed'
              ? t.account.errors.validationFailed
              : res.error ?? t.account.errors.unknownError,
      });
      return;
    }

    setFieldErrors({});
    notify({
      variant: 'success',
      title: t.campaigns.campaignSavedTitle,
      description: t.campaigns.campaignSavedBody,
    });
    await refreshAll(res.campaignId ?? null);
  }

  async function handleAddActivity(event: FormEvent) {
    event.preventDefault();
    if (!activeCampaign || !user) {
      return;
    }
    const res = await addCampaignActivity(activeCampaign.id, user.id, {
      titleEn: actTitleEn,
      titleNe: actTitleNe,
      descriptionEn: '',
      descriptionNe: '',
      activityDate: actDate,
      locationText: actLocation,
      isCompleted: actCompleted,
      materialsDistributedCount: Number(actMaterials) || 0,
      verifiedAttendanceCount: 0,
    });
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.addActivityButton,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    setActTitleEn('');
    setActTitleNe('');
    setActDate('');
    setActLocation('');
    setActMaterials('0');
    setActCompleted(false);
    await refreshAll(activeCampaign.id);
  }

  async function handleToggleActivity(activityId: string, nextCompleted: boolean) {
    if (!activeCampaign) {
      return;
    }
    const res = await toggleCampaignActivityCompleted(activityId, nextCompleted);
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.manageActivitiesHeading,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    await refreshAll(activeCampaign.id);
  }

  async function handlePublishUpdate(event: FormEvent) {
    event.preventDefault();
    if (!activeCampaign || !user) {
      return;
    }
    const res = await publishCampaignUpdate(activeCampaign.id, user.id, {
      titleEn: updTitleEn,
      titleNe: updTitleNe,
      bodyEn: updBodyEn,
      bodyNe: updBodyNe,
    });
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.publishUpdateButton,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    setUpdTitleEn('');
    setUpdTitleNe('');
    setUpdBodyEn('');
    setUpdBodyNe('');
    await refreshAll(activeCampaign.id);
  }

  async function handleRecordImpact(event: FormEvent) {
    event.preventDefault();
    if (!activeCampaign || !user) {
      return;
    }
    const tier: ImpactMetricTier =
      metricType === 'estimated_reach' ? 'estimated_reach' : 'actual_recorded';
    const res = await recordCampaignImpactMetric(activeCampaign.id, user.id, {
      metricType,
      evidenceTier: tier,
      numericValue: Number(metricValue),
      unitLabelEn: unitEn,
      unitLabelNe: unitNe,
      sourceSummary,
    });
    if (!res.ok) {
      const errorKey = (res.error ?? 'backendRequired') as keyof typeof t.campaigns.errors;
      notify({
        variant: 'error',
        title: t.campaigns.recordImpactButton,
        description: t.campaigns.errors[errorKey] ?? res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    setMetricValue('0');
    setSourceSummary('');
    await refreshAll(activeCampaign.id);
  }

  async function handleAuditImpact(impactId: string, decision: 'verified' | 'rejected') {
    if (!activeCampaign) {
      return;
    }
    const res = await verifyCampaignImpactRecord(impactId, decision);
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.manageImpactHeading,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    await refreshAll(activeCampaign.id);
  }

  async function handleAttendanceToggle(participationId: string, nextVerified: boolean) {
    if (!activeCampaign) {
      return;
    }
    const res = await verifyCampaignParticipantAttendance(participationId, nextVerified);
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.participantRosterHeading,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    await refreshAll(activeCampaign.id);
  }

  if (loading) {
    return (
      <div className="portal-container py-16">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  const canVerifyActiveRoster =
    activeCampaign &&
    user &&
    canVerifyCampaignAttendance(role, activeCampaign.createdBy === user.id);

  const errorText = (key: string | undefined) => {
    if (!key) {
      return undefined;
    }
    return (
      t.campaigns.errors[key as keyof typeof t.campaigns.errors] ??
      t.account.errors[key as keyof typeof t.account.errors] ??
      key
    );
  };

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="flex flex-col gap-4 border-b border-border-default pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.campaigns.manageTitle}
          </h1>
          <p className="mt-2 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.campaigns.manageLead}
          </p>
        </div>
        <Button variant="primary" onClick={startNewCampaign}>
          <span className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.campaigns.newCampaignAction}
          </span>
        </Button>
      </div>

      {!isConfigured || source === 'preview' ? (
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.campaigns.backendWriteNotice}</p>
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="space-y-3 lg:col-span-4">
          {campaigns.map((camp) => {
            const tr = resolveCampaignTranslation(camp, locale);
            const selected = camp.id === selectedId;
            return (
              <button
                key={camp.id}
                type="button"
                onClick={() => void selectCampaign(camp)}
                className={[
                  'w-full min-h-[44px] rounded-[var(--radius-md)] border p-4 text-left transition-colors duration-150',
                  selected
                    ? 'border-crimson bg-crimson-soft'
                    : 'border-border-subtle bg-surface hover:border-border-strong',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    {camp.locationProvince}
                  </span>
                  <Badge variant={camp.status === 'active' ? 'success' : 'neutral'}>
                    {t.campaigns.statuses[camp.status]}
                  </Badge>
                </div>
                <p className="mt-1.5 font-display text-base font-semibold text-ink-primary">
                  {tr?.title ?? camp.slug}
                </p>
              </button>
            );
          })}
        </aside>

        <div className="space-y-8 lg:col-span-8">
          <Card className="p-6">
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              {selectedId ? t.campaigns.editCampaignLabel : t.campaigns.createCampaignTab}
            </h2>

            <form onSubmit={handleSaveCampaign} className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label={t.campaigns.slugLabel}
                  helperText={t.campaigns.slugHelper}
                  value={form.slug}
                  error={errorText(fieldErrors.slug)}
                  onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                />
                <Select
                  label={t.campaigns.categoryFieldLabel}
                  value={form.categorySlug}
                  onChange={(e) => setForm((p) => ({ ...p, categorySlug: e.target.value }))}
                >
                  {AWARENESS_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {t.categories.items[cat.id].title}
                    </option>
                  ))}
                </Select>
                <Select
                  label={t.campaigns.statusFieldLabel}
                  value={form.status}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, status: e.target.value as CampaignStatus }))
                  }
                >
                  {(['draft', 'upcoming', 'active', 'completed', 'cancelled'] as CampaignStatus[]).map(
                    (st) => (
                      <option key={st} value={st}>
                        {t.campaigns.statuses[st]}
                      </option>
                    ),
                  )}
                </Select>
                <Select
                  label={t.campaigns.organizationFieldLabel}
                  value={selectedOrgId}
                  onChange={(e) => setSelectedOrgId(e.target.value)}
                >
                  <option value="">{t.campaigns.noOrganizationOption}</option>
                  {approvedOrgs.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.name}
                    </option>
                  ))}
                </Select>
                <Input
                  label={t.campaigns.startDateLabel}
                  type="date"
                  value={form.startDate}
                  error={errorText(fieldErrors.startDate)}
                  onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
                />
                <Input
                  label={t.campaigns.endDateLabel}
                  type="date"
                  value={form.endDate}
                  error={errorText(fieldErrors.endDate)}
                  onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
                />
                <Select
                  label={t.campaigns.provinceFieldLabel}
                  value={form.locationProvince}
                  onChange={(e) => setForm((p) => ({ ...p, locationProvince: e.target.value }))}
                >
                  {NEPAL_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </Select>
                <Input
                  label={t.campaigns.districtFieldLabel}
                  value={form.locationDistrict}
                  onChange={(e) => setForm((p) => ({ ...p, locationDistrict: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label={t.campaigns.locationSummaryLabel}
                  value={form.locationSummary}
                  onChange={(e) => setForm((p) => ({ ...p, locationSummary: e.target.value }))}
                />
                <Input
                  label={t.campaigns.maxParticipantsLabel}
                  type="number"
                  min={1}
                  value={form.maxParticipants}
                  error={errorText(fieldErrors.maxParticipants)}
                  onChange={(e) => setForm((p) => ({ ...p, maxParticipants: e.target.value }))}
                />
              </div>

              <div className="flex flex-wrap gap-6">
                <label className="inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-primary">
                  <input
                    type="checkbox"
                    checked={form.isOnline}
                    onChange={(e) => setForm((p) => ({ ...p, isOnline: e.target.checked }))}
                  />
                  <span>{t.campaigns.isOnlineLabel}</span>
                </label>
                <label className="inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-primary">
                  <input
                    type="checkbox"
                    checked={form.participationRequiresVerification}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        participationRequiresVerification: e.target.checked,
                      }))
                    }
                  />
                  <span>{t.campaigns.requiresVerificationLabel}</span>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label={t.campaigns.coverImageUrlLabel}
                  value={form.coverImagePath}
                  error={errorText(fieldErrors.coverImagePath)}
                  onChange={(e) => setForm((p) => ({ ...p, coverImagePath: e.target.value }))}
                />
                <div>
                  <label className="block text-sm font-semibold text-ink-primary">
                    {uploadingImage ? t.campaigns.uploadingLabel : t.campaigns.uploadCoverLabel}
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={uploadingImage}
                    onChange={(e) => void handleImageUpload(e.target.files?.[0])}
                    className="mt-2 block w-full text-sm text-ink-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label={t.campaigns.titleEnLabel}
                  value={form.titleEn}
                  error={errorText(fieldErrors.titleEn)}
                  onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
                />
                <Input
                  label={t.campaigns.titleNeLabel}
                  value={form.titleNe}
                  error={errorText(fieldErrors.titleNe)}
                  onChange={(e) => setForm((p) => ({ ...p, titleNe: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Textarea
                  label={t.campaigns.descriptionEnLabel}
                  rows={3}
                  value={form.descriptionEn}
                  error={errorText(fieldErrors.descriptionEn)}
                  onChange={(e) => setForm((p) => ({ ...p, descriptionEn: e.target.value }))}
                />
                <Textarea
                  label={t.campaigns.descriptionNeLabel}
                  rows={3}
                  value={form.descriptionNe}
                  error={errorText(fieldErrors.descriptionNe)}
                  onChange={(e) => setForm((p) => ({ ...p, descriptionNe: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Textarea
                  label={t.campaigns.objectivesEnLabel}
                  rows={3}
                  value={form.objectivesEn}
                  onChange={(e) => setForm((p) => ({ ...p, objectivesEn: e.target.value }))}
                />
                <Textarea
                  label={t.campaigns.objectivesNeLabel}
                  rows={3}
                  value={form.objectivesNe}
                  onChange={(e) => setForm((p) => ({ ...p, objectivesNe: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Textarea
                  label={t.campaigns.participationInfoEnLabel}
                  rows={2}
                  value={form.participationInfoEn}
                  error={errorText(fieldErrors.participationInfoEn)}
                  onChange={(e) => setForm((p) => ({ ...p, participationInfoEn: e.target.value }))}
                />
                <Textarea
                  label={t.campaigns.participationInfoNeLabel}
                  rows={2}
                  value={form.participationInfoNe}
                  error={errorText(fieldErrors.participationInfoNe)}
                  onChange={(e) => setForm((p) => ({ ...p, participationInfoNe: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label={t.campaigns.coverAltEnLabel}
                  value={form.coverImageAltEn}
                  onChange={(e) => setForm((p) => ({ ...p, coverImageAltEn: e.target.value }))}
                />
                <Input
                  label={t.campaigns.coverAltNeLabel}
                  value={form.coverImageAltNe}
                  onChange={(e) => setForm((p) => ({ ...p, coverImageAltNe: e.target.value }))}
                />
              </div>

              <Button type="submit" variant="primary" isLoading={saving}>
                {t.campaigns.saveCampaignButton}
              </Button>
            </form>
          </Card>

          {activeCampaign ? (
            <>
              <Card className="p-6">
                <h2 className="font-display text-xl font-semibold text-ink-primary">
                  {t.campaigns.manageActivitiesHeading}
                </h2>
                <div className="mt-4 space-y-2.5">
                  {activeCampaign.activities.map((act) => (
                    <div
                      key={act.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-border-subtle p-3"
                    >
                      <div>
                        <p className="font-semibold text-ink-primary">{act.title[locale]}</p>
                        <p className="font-mono text-xs tabular-nums text-ink-muted">
                          {formatPublishedDate(act.activityDate, locale)} ·{' '}
                          {act.materialsDistributedCount} materials
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => void handleToggleActivity(act.id, !act.isCompleted)}
                      >
                        {act.isCompleted
                          ? t.campaigns.markPlannedButton
                          : t.campaigns.markCompleteButton}
                      </Button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddActivity}
                  className="mt-5 grid grid-cols-1 gap-3 border-t border-border-subtle pt-4 sm:grid-cols-2"
                >
                  <Input
                    label={t.campaigns.titleEnLabel}
                    value={actTitleEn}
                    onChange={(e) => setActTitleEn(e.target.value)}
                  />
                  <Input
                    label={t.campaigns.titleNeLabel}
                    value={actTitleNe}
                    onChange={(e) => setActTitleNe(e.target.value)}
                  />
                  <Input
                    label={t.campaigns.startDateLabel}
                    type="date"
                    value={actDate}
                    onChange={(e) => setActDate(e.target.value)}
                  />
                  <Input
                    label={t.campaigns.locationLabel}
                    value={actLocation}
                    onChange={(e) => setActLocation(e.target.value)}
                  />
                  <Input
                    label={t.campaigns.metricMaterialsDistributed}
                    type="number"
                    min={0}
                    value={actMaterials}
                    onChange={(e) => setActMaterials(e.target.value)}
                  />
                  <label className="inline-flex min-h-[44px] items-center gap-2 self-end text-sm">
                    <input
                      type="checkbox"
                      checked={actCompleted}
                      onChange={(e) => setActCompleted(e.target.checked)}
                    />
                    <span>{t.campaigns.activityCompletedBadge}</span>
                  </label>
                  <div className="sm:col-span-2">
                    <Button type="submit" variant="secondary">
                      {t.campaigns.addActivityButton}
                    </Button>
                  </div>
                </form>
              </Card>

              <Card className="p-6">
                <h2 className="font-display text-xl font-semibold text-ink-primary">
                  {t.campaigns.manageUpdatesHeading}
                </h2>
                <form onSubmit={handlePublishUpdate} className="mt-4 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input
                      label={t.campaigns.titleEnLabel}
                      value={updTitleEn}
                      onChange={(e) => setUpdTitleEn(e.target.value)}
                    />
                    <Input
                      label={t.campaigns.titleNeLabel}
                      value={updTitleNe}
                      onChange={(e) => setUpdTitleNe(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Textarea
                      label={t.campaigns.descriptionEnLabel}
                      rows={2}
                      value={updBodyEn}
                      onChange={(e) => setUpdBodyEn(e.target.value)}
                    />
                    <Textarea
                      label={t.campaigns.descriptionNeLabel}
                      rows={2}
                      value={updBodyNe}
                      onChange={(e) => setUpdBodyNe(e.target.value)}
                    />
                  </div>
                  <Button type="submit" variant="secondary">
                    {t.campaigns.publishUpdateButton}
                  </Button>
                </form>
              </Card>

              <Card className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold text-ink-primary">
                    {t.campaigns.manageImpactHeading}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <ShieldCheck className="h-4 w-4 text-civic-blue" aria-hidden="true" />
                    {t.campaigns.adminOnlyVerifyNote}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {activeCampaign.impactRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-border-subtle p-3"
                    >
                      <div>
                        <p className="font-mono text-sm font-bold tabular-nums text-ink-primary">
                          {rec.numericValue} {rec.unitLabel[locale]} ·{' '}
                          {t.campaigns.metricTypes[rec.metricType]}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-secondary">{rec.sourceSummary}</p>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                          <Badge variant={rec.evidenceTier === 'independently_verified' ? 'success' : 'info'}>
                            {t.campaigns.tierBadges[rec.evidenceTier]}
                          </Badge>
                          <Badge variant={rec.verificationStatus === 'verified' ? 'success' : rec.verificationStatus === 'rejected' ? 'error' : 'warning'}>
                            {t.campaigns.verificationBadges[rec.verificationStatus]}
                          </Badge>
                        </div>
                      </div>

                      {canVerifyImpact && rec.metricType !== 'estimated_reach' ? (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="secondary"
                            onClick={() => void handleAuditImpact(rec.id, 'verified')}
                          >
                            {t.campaigns.verifyAction}
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => void handleAuditImpact(rec.id, 'rejected')}
                          >
                            {t.campaigns.rejectAction}
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleRecordImpact}
                  className="mt-5 grid grid-cols-1 gap-3 border-t border-border-subtle pt-4 sm:grid-cols-2"
                >
                  <Select
                    label={t.campaigns.impactSectionHeading}
                    value={metricType}
                    onChange={(e) => setMetricType(e.target.value as ImpactMetricType)}
                  >
                    {(
                      [
                        'materials_distributed',
                        'verified_attendance',
                        'organizational_contribution',
                        'activity_milestone',
                        'estimated_reach',
                      ] as ImpactMetricType[]
                    ).map((mt) => (
                      <option key={mt} value={mt}>
                        {t.campaigns.metricTypes[mt]}
                      </option>
                    ))}
                  </Select>
                  <Input
                    label={t.campaigns.metricValueLabel}
                    type="number"
                    min={0}
                    value={metricValue}
                    onChange={(e) => setMetricValue(e.target.value)}
                  />
                  <Input
                    label={t.campaigns.unitEnLabel}
                    value={unitEn}
                    onChange={(e) => setUnitEn(e.target.value)}
                  />
                  <Input
                    label={t.campaigns.unitNeLabel}
                    value={unitNe}
                    onChange={(e) => setUnitNe(e.target.value)}
                  />
                  <div className="sm:col-span-2">
                    <Textarea
                      label={t.campaigns.sourceSummaryLabel}
                      rows={2}
                      value={sourceSummary}
                      onChange={(e) => setSourceSummary(e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" variant="secondary">
                      {t.campaigns.recordImpactButton}
                    </Button>
                  </div>
                </form>
              </Card>

              {canVerifyActiveRoster ? (
                <Card className="p-6">
                  <h2 className="font-display text-xl font-semibold text-ink-primary">
                    {t.campaigns.participantRosterHeading}
                  </h2>
                  {roster.length === 0 ? (
                    <p className="mt-3 text-sm text-ink-muted">{t.campaigns.rosterEmpty}</p>
                  ) : (
                    <div className="mt-4 divide-y divide-border-subtle">
                      {roster.map((member) => (
                        <div
                          key={member.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3"
                        >
                          <div>
                            <p className="font-semibold text-ink-primary">{member.fullName}</p>
                            <p className="font-mono text-xs tabular-nums text-ink-muted">
                              {formatPublishedDate(member.joinedAt, locale)}
                              {member.notes ? ` · ${member.notes}` : ''}
                            </p>
                          </div>
                          {member.status === 'registered' ? (
                            <div className="flex items-center gap-2">
                              <Badge variant={member.attendanceVerified ? 'success' : 'neutral'}>
                                {member.attendanceVerified
                                  ? t.campaigns.attendanceConfirmedLabel
                                  : t.campaigns.attendancePendingLabel}
                              </Badge>
                              <Button
                                variant="ghost"
                                onClick={() =>
                                  void handleAttendanceToggle(
                                    member.id,
                                    !member.attendanceVerified,
                                  )
                                }
                              >
                                {member.attendanceVerified
                                  ? t.campaigns.clearAttendanceAction
                                  : t.campaigns.confirmAttendanceAction}
                              </Button>
                            </div>
                          ) : (
                            <Badge variant="neutral">
                              {t.campaigns.participationStatusWithdrawn}
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
