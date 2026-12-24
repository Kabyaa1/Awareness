import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Building2, CheckCircle2, Megaphone, Pencil, ShieldOff } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { VerificationBadge } from '../../components/auth/RoleBadge';
import { Badge } from '../../components/ui/Badge';
import { Button, getButtonClasses } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { LoadingState } from '../../components/ui/LoadingState';
import { Modal } from '../../components/ui/Modal';
import { useNotifications } from '../../components/ui/Notification';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import {
  listAdminOrganizations,
  listOrganizationCampaigns,
  manageAdminOrganization,
} from '../../services/adminService';
import { listVerificationRequests, reviewVerificationRequest } from '../../services/authService';
import type { AdminOrganizationRecord } from '../../types/admin';
import type { OrganizationVerificationRequestRecord } from '../../types/auth';
import { filterAdminOrganizations } from '../../utils/admin';

/** Unified administrator console for organization verification queue, profile governance, suspension, and linked campaigns. */
export default function AdminOrganizationsPage() {
  const { isConfigured } = useAuth();
  const { t } = useI18n();
  const { notify } = useNotifications();

  const [activeTab, setActiveTab] = useState<'requests' | 'all'>('requests');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [requests, setRequests] = useState<OrganizationVerificationRequestRecord[]>([]);
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [busyReqId, setBusyReqId] = useState<string | null>(null);

  const [organizations, setOrganizations] = useState<AdminOrganizationRecord[]>([]);
  const [orgSearch, setOrgSearch] = useState('');
  const [orgFilter, setOrgFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'suspended'>('all');

  const [suspendTarget, setSuspendTarget] = useState<AdminOrganizationRecord | null>(null);
  const [suspending, setSuspending] = useState(false);

  const [editTarget, setEditTarget] = useState<AdminOrganizationRecord | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    province: '',
    district: '',
    contactEmail: '',
    websiteUrl: '',
    missionSummary: '',
    reason: '',
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const [campaignsModalOrg, setCampaignsModalOrg] = useState<AdminOrganizationRecord | null>(null);
  const [orgCampaigns, setOrgCampaigns] = useState<
    Array<{ id: string; slug: string; status: string; startDate: string; endDate: string; locationProvince: string; title: string }>
  >([]);
  const [loadingCampaigns, setLoadingCampaigns] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    const [reqRes, orgRes] = await Promise.all([
      listVerificationRequests(),
      listAdminOrganizations(),
    ]);
    if (!reqRes.ok && isConfigured) {
      setErrorMsg(t.account.errors[reqRes.errorCode ?? 'unknownError']);
    }
    setRequests(reqRes.data ?? []);
    setOrganizations(orgRes.data ?? []);
    setLoading(false);
  }, [isConfigured, t.account.errors]);

  useEffect(() => {
    if (isConfigured) {
      void loadAll();
    } else {
      setLoading(false);
    }
  }, [isConfigured, loadAll]);

  async function handleRequestDecision(requestId: string, decision: 'approved' | 'rejected') {
    setBusyReqId(requestId);
    const res = await reviewVerificationRequest(requestId, decision, notesById[requestId] ?? '');
    setBusyReqId(null);
    if (!res.ok) {
      setErrorMsg(t.account.errors[res.errorCode ?? 'unknownError']);
      return;
    }
    notify({
      variant: 'success',
      title: t.account.decisionSavedTitle,
      description: t.account.decisionSavedBody,
    });
    await loadAll();
  }

  async function handleSuspendOrReinstate(org: AdminOrganizationRecord, reason?: string) {
    setSuspending(true);
    const action = org.isSuspended ? 'reinstate' : 'suspend';
    const res = await manageAdminOrganization({ orgId: org.id, action, reason });
    setSuspending(false);
    setSuspendTarget(null);
    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors[res.errorCode ?? 'unknownError'] });
      return;
    }
    notify({ variant: 'success', title: t.admin.orgUpdatedTitle });
    await loadAll();
  }

  function openEditOrg(org: AdminOrganizationRecord) {
    setEditTarget(org);
    setEditForm({
      name: org.name,
      province: org.province,
      district: org.district,
      contactEmail: org.contactEmail,
      websiteUrl: org.websiteUrl ?? '',
      missionSummary: org.missionSummary,
      reason: '',
    });
  }

  async function handleSaveOrgEdit(event: FormEvent) {
    event.preventDefault();
    if (!editTarget) return;
    setSavingEdit(true);
    const res = await manageAdminOrganization({
      orgId: editTarget.id,
      action: 'update_profile',
      reason: editForm.reason,
      profile: {
        name: editForm.name,
        province: editForm.province,
        district: editForm.district,
        contactEmail: editForm.contactEmail,
        websiteUrl: editForm.websiteUrl,
        missionSummary: editForm.missionSummary,
      },
    });
    setSavingEdit(false);
    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors[res.errorCode ?? 'unknownError'] });
      return;
    }
    setEditTarget(null);
    notify({ variant: 'success', title: t.admin.orgUpdatedTitle });
    await loadAll();
  }

  async function openOrgCampaigns(org: AdminOrganizationRecord) {
    setCampaignsModalOrg(org);
    setLoadingCampaigns(true);
    const items = await listOrganizationCampaigns(org.id);
    setOrgCampaigns(items);
    setLoadingCampaigns(false);
  }

  const filteredOrgs = filterAdminOrganizations(organizations, {
    search: orgSearch,
    filter: orgFilter,
  });

  return (
    <AdminLayout title={t.admin.orgsTitle} description={t.admin.orgsLead}>
      <div className="space-y-6">
        {errorMsg ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2 border-b border-border-default pb-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'requests'}
            onClick={() => setActiveTab('requests')}
            className={[
              'min-h-[44px] rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium cursor-pointer',
              activeTab === 'requests'
                ? 'border-civic-blue bg-civic-blue-soft text-civic-blue font-semibold'
                : 'border-border-default bg-surface text-ink-secondary',
            ].join(' ')}
          >
            {t.admin.tabRequestsQueue} ({requests.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={[
              'min-h-[44px] rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium cursor-pointer',
              activeTab === 'all'
                ? 'border-civic-blue bg-civic-blue-soft text-civic-blue font-semibold'
                : 'border-border-default bg-surface text-ink-secondary',
            ].join(' ')}
          >
            {t.admin.tabAllOrganizations} ({organizations.length})
          </button>
        </div>

        {!isConfigured ? (
          <EmptyState
            title={t.admin.orgsTitle}
            description={t.account.supabaseRequiredNotice}
            action={
              <Link to="/status" className={getButtonClasses('secondary')}>
                {t.account.checkStatusLink}
              </Link>
            }
          />
        ) : loading ? (
          <LoadingState label={t.common.loading} />
        ) : activeTab === 'requests' ? (
          requests.length === 0 ? (
            <EmptyState
              title={t.account.adminVerificationsTitle}
              description={t.account.adminVerificationsEmpty}
            />
          ) : (
            <div className="flex flex-col gap-5">
              {requests.map((req) => (
                <Card key={req.id} padding="lg">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-4">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-ink-primary">
                        {req.organizationName}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        {req.registrationNumber} · {req.district}, {req.province} · {req.contactEmail}
                      </p>
                    </div>
                    <VerificationBadge status={req.status} />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {req.missionSummary}
                  </p>
                  {req.submittedNotes ? (
                    <p className="mt-2 text-xs text-ink-muted">{req.submittedNotes}</p>
                  ) : null}
                  <div className="mt-4">
                    <Textarea
                      label={t.account.adminReviewNoteLabel}
                      rows={2}
                      value={notesById[req.id] ?? req.reviewNotes ?? ''}
                      onChange={(e) => setNotesById((prev) => ({ ...prev, [req.id]: e.target.value }))}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button
                      variant="primary"
                      isLoading={busyReqId === req.id}
                      onClick={() => void handleRequestDecision(req.id, 'approved')}
                    >
                      {t.account.approveAction}
                    </Button>
                    <Button
                      variant="danger"
                      isLoading={busyReqId === req.id}
                      onClick={() => void handleRequestDecision(req.id, 'rejected')}
                    >
                      {t.account.rejectAction}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 sm:grid-cols-2">
              <Input
                label={t.content.searchLabel}
                placeholder={t.admin.orgSearchPlaceholder}
                value={orgSearch}
                onChange={(e) => setOrgSearch(e.target.value)}
              />
              <Select
                label={t.admin.filterStatusLabel}
                value={orgFilter}
                onChange={(e) => setOrgFilter(e.target.value as typeof orgFilter)}
              >
                <option value="all">{t.admin.orgFilterAll}</option>
                <option value="pending">{t.admin.orgFilterPending}</option>
                <option value="approved">{t.admin.orgFilterApproved}</option>
                <option value="rejected">{t.admin.orgFilterRejected}</option>
                <option value="suspended">{t.admin.orgFilterSuspended}</option>
              </Select>
            </div>

            {filteredOrgs.length === 0 ? (
              <EmptyState
                title={t.admin.orgsTitle}
                description={t.account.adminVerificationsEmpty}
                icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
              />
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredOrgs.map((org) => (
                  <Card key={org.id} padding="md">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-lg font-semibold text-ink-primary">
                          {org.name}
                        </h2>
                        <p className="mt-1 font-mono text-xs text-ink-muted">
                          {org.registrationNumber} · {org.district}, {org.province} · {org.contactEmail}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <VerificationBadge status={org.verificationStatus} />
                        {org.isSuspended ? (
                          <Badge variant="error">{t.admin.suspendedBadge}</Badge>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-ink-secondary">{org.missionSummary}</p>
                    {org.isSuspended && org.suspensionReason ? (
                      <p className="mt-2 text-xs font-medium text-error">
                        {t.admin.suspensionReasonLabel}: {org.suspensionReason}
                      </p>
                    ) : null}

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                      <Button variant="secondary" onClick={() => openEditOrg(org)}>
                        <span className="inline-flex items-center gap-1.5">
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                          {t.admin.editOrgAction}
                        </span>
                      </Button>
                      <Button variant="ghost" onClick={() => void openOrgCampaigns(org)}>
                        <span className="inline-flex items-center gap-1.5">
                          <Megaphone className="h-4 w-4" aria-hidden="true" />
                          {t.admin.viewOrgCampaignsAction}
                        </span>
                      </Button>
                      {org.isSuspended ? (
                        <Button
                          variant="primary"
                          onClick={() => void handleSuspendOrReinstate(org, 'Reinstated by administrator')}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            {t.admin.reinstateOrgAction}
                          </span>
                        </Button>
                      ) : org.verificationStatus === 'approved' ? (
                        <Button variant="danger" onClick={() => setSuspendTarget(org)}>
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldOff className="h-4 w-4" aria-hidden="true" />
                            {t.admin.suspendOrgAction}
                          </span>
                        </Button>
                      ) : null}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(suspendTarget)}
        onClose={() => setSuspendTarget(null)}
        onConfirm={(reason) =>
          suspendTarget ? handleSuspendOrReinstate(suspendTarget, reason) : Promise.resolve()
        }
        isLoading={suspending}
        requireReason
        title={t.admin.confirmSuspendOrgTitle}
        description={t.admin.confirmSuspendOrgBody}
      />

      <Modal
        isOpen={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        title={t.admin.editOrgAction}
      >
        <form onSubmit={handleSaveOrgEdit} className="space-y-4">
          <Input
            label={t.account.orgNameLabel}
            value={editForm.name}
            onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label={t.account.orgProvinceLabel}
              value={editForm.province}
              onChange={(e) => setEditForm((prev) => ({ ...prev, province: e.target.value }))}
            />
            <Input
              label={t.account.orgDistrictLabel}
              value={editForm.district}
              onChange={(e) => setEditForm((prev) => ({ ...prev, district: e.target.value }))}
            />
          </div>
          <Input
            label={t.account.orgEmailLabel}
            value={editForm.contactEmail}
            onChange={(e) => setEditForm((prev) => ({ ...prev, contactEmail: e.target.value }))}
          />
          <Input
            label={t.account.orgWebsiteLabel}
            value={editForm.websiteUrl}
            onChange={(e) => setEditForm((prev) => ({ ...prev, websiteUrl: e.target.value }))}
          />
          <Textarea
            label={t.account.orgMissionLabel}
            rows={3}
            value={editForm.missionSummary}
            onChange={(e) => setEditForm((prev) => ({ ...prev, missionSummary: e.target.value }))}
          />
          <Input
            label={t.admin.suspensionReasonLabel}
            value={editForm.reason}
            onChange={(e) => setEditForm((prev) => ({ ...prev, reason: e.target.value }))}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setEditTarget(null)}>
              {t.admin.cancelActionLabel}
            </Button>
            <Button type="submit" variant="primary" isLoading={savingEdit}>
              {t.admin.confirmActionLabel}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(campaignsModalOrg)}
        onClose={() => setCampaignsModalOrg(null)}
        title={campaignsModalOrg ? `${campaignsModalOrg.name} — ${t.admin.orgCampaignsHeading}` : t.admin.orgCampaignsHeading}
      >
        {loadingCampaigns ? (
          <LoadingState label={t.common.loading} />
        ) : orgCampaigns.length === 0 ? (
          <p className="text-sm text-ink-secondary">{t.admin.orgCampaignsEmpty}</p>
        ) : (
          <ul className="divide-y divide-border-subtle">
            {orgCampaigns.map((camp) => (
              <li key={camp.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="font-semibold text-ink-primary">{camp.title}</p>
                  <p className="font-mono text-xs tabular-nums text-ink-muted">
                    {camp.startDate} – {camp.endDate} · {camp.locationProvince}
                  </p>
                </div>
                <Link
                  to={`/campaigns/${camp.slug}`}
                  className={getButtonClasses('ghost', 'md')}
                >
                  {camp.status}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </AdminLayout>
  );
}
