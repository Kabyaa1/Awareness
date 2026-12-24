import { useEffect, useState, type FormEvent } from 'react';
import { ShieldAlert } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { LoadingState } from '../../components/ui/LoadingState';
import { useNotifications } from '../../components/ui/Notification';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { listPlatformSettings, updatePlatformSetting } from '../../services/adminService';
import type { PlatformSettingKey, PlatformSettingRecord } from '../../types/admin';

const BOOLEAN_SETTING_KEYS: readonly PlatformSettingKey[] = [
  'allow_registrations',
  'allow_community_discussions',
  'require_discussion_moderation',
  'show_impact_estimated_reach',
  'maintenance_banner_enabled',
];

/** Super-Admin-only non-secret platform configuration page. */
export default function AdminSettingsPage() {
  const { isConfigured } = useAuth();
  const { t } = useI18n();
  const { notify } = useNotifications();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [values, setValues] = useState<Record<PlatformSettingKey, boolean | string>>({
    allow_registrations: true,
    allow_community_discussions: true,
    require_discussion_moderation: false,
    show_impact_estimated_reach: true,
    maintenance_banner_enabled: false,
    platform_notice_en: '',
    platform_notice_ne: '',
  });
  const [initialValues, setInitialValues] = useState<Record<PlatformSettingKey, boolean | string> | null>(null);

  useEffect(() => {
    let active = true;
    void (async () => {
      const res = await listPlatformSettings();
      if (!active) return;
      const mapped = { ...values };
      for (const item of res.items as PlatformSettingRecord[]) {
        mapped[item.key] = item.value;
      }
      setValues(mapped);
      setInitialValues(mapped);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    if (!isConfigured) {
      notify({ variant: 'error', title: t.admin.cmsErrors.backendRequired });
      return;
    }

    const keysToSave = (Object.keys(values) as PlatformSettingKey[]).filter(
      (k) => !initialValues || initialValues[k] !== values[k],
    );

    if (keysToSave.length === 0) {
      notify({ variant: 'success', title: t.admin.settingsSavedTitle });
      return;
    }

    setSaving(true);
    let failed = false;
    for (const key of keysToSave) {
      const res = await updatePlatformSetting(key, values[key]);
      if (!res.ok) {
        failed = true;
        break;
      }
    }
    setSaving(false);

    if (failed) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }

    setInitialValues({ ...values });
    notify({ variant: 'success', title: t.admin.settingsSavedTitle });
  }

  return (
    <AdminLayout title={t.admin.settingsTitle} description={t.admin.settingsLead}>
      <div className="max-w-3xl space-y-6">
        <div
          role="note"
          className="flex items-start gap-3 rounded-[var(--radius-md)] border border-warning-border bg-warning-soft p-4 text-sm text-ink-secondary"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <span>{t.admin.settingsSuperOnlyNote}</span>
        </div>

        {loading ? (
          <LoadingState label={t.common.loading} />
        ) : (
          <Card padding="lg">
            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-4">
                {BOOLEAN_SETTING_KEYS.map((key) => (
                  <label
                    key={key}
                    className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 rounded-[var(--radius-sm)] border border-border-subtle px-4 py-3 hover:bg-canvas"
                  >
                    <span className="text-sm font-medium text-ink-primary">
                      {t.admin.settingsLabels[key]}
                    </span>
                    <input
                      type="checkbox"
                      checked={Boolean(values[key])}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [key]: e.target.checked }))
                      }
                      className="h-5 w-5 accent-civic-blue"
                    />
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-border-subtle pt-5">
                <Input
                  label={t.admin.settingsLabels.platform_notice_en}
                  value={String(values.platform_notice_en ?? '')}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, platform_notice_en: e.target.value }))
                  }
                />
                <Input
                  label={t.admin.settingsLabels.platform_notice_ne}
                  value={String(values.platform_notice_ne ?? '')}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, platform_notice_ne: e.target.value }))
                  }
                />
              </div>

              <div className="flex justify-end border-t border-border-subtle pt-4">
                <Button type="submit" variant="primary" isLoading={saving}>
                  {t.admin.settingsSaveAction}
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
