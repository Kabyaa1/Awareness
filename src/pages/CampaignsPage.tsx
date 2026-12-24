import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BarChart3, HeartHandshake, Info, Megaphone, Plus } from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { listPublicCampaigns } from '../services/campaignService';
import type { CampaignRecord } from '../types/campaigns';
import type { PaginatedResult } from '../types/content';
import { NEPAL_PROVINCES } from '../utils/campaigns';
import { hasPermission } from '../utils/rbac';
import { CampaignCard } from '../components/campaigns/CampaignCard';
import { PaginationControls } from '../components/content/PaginationControls';
import { Button, getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';

type StatusTab = 'all' | 'active' | 'upcoming' | 'completed';

/** Public awareness campaigns directory with lifecycle tabs, category/province/search filters, and pagination. */
export default function CampaignsPage() {
  const { locale, t } = useI18n();
  const { role } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawStatus = searchParams.get('status');
  const activeTab: StatusTab =
    rawStatus === 'active' || rawStatus === 'upcoming' || rawStatus === 'completed'
      ? rawStatus
      : 'all';
  const activeCategory = searchParams.get('category') ?? '';
  const activeProvince = searchParams.get('province') ?? '';
  const initialQuery = searchParams.get('q') ?? '';
  const activePage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<PaginatedResult<CampaignRecord> | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    listPublicCampaigns(
      {
        status: activeTab === 'all' ? undefined : activeTab,
        categorySlug: activeCategory || undefined,
        province: activeProvince || undefined,
        search: searchInput,
        page: activePage,
        pageSize: 6,
      },
      locale,
    ).then((res) => {
      if (active) {
        setResult(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [activeTab, activeCategory, activeProvince, searchInput, activePage, locale]);

  function updateFilter(next: {
    status?: StatusTab;
    category?: string;
    province?: string;
    page?: number;
  }) {
    const params = new URLSearchParams(searchParams);
    if (next.status !== undefined) {
      if (next.status === 'all') {
        params.delete('status');
      } else {
        params.set('status', next.status);
      }
    }
    if (next.category !== undefined) {
      if (!next.category) {
        params.delete('category');
      } else {
        params.set('category', next.category);
      }
    }
    if (next.province !== undefined) {
      if (!next.province) {
        params.delete('province');
      } else {
        params.set('province', next.province);
      }
    }
    params.set('page', String(next.page ?? 1));
    setSearchParams(params);
  }

  function clearAllFilters() {
    setSearchInput('');
    setSearchParams(new URLSearchParams());
  }

  const canManage = hasPermission(role, 'canManageCampaigns');

  const tabs: { id: StatusTab; label: string }[] = [
    { id: 'all', label: t.campaigns.tabs.all },
    { id: 'active', label: t.campaigns.tabs.active },
    { id: 'upcoming', label: t.campaigns.tabs.upcoming },
    { id: 'completed', label: t.campaigns.tabs.completed },
  ];

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="flex flex-col gap-6 border-b border-border-default pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[var(--layout-prose-width)]">
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.campaigns.pageTitle}
          </h1>
          <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.campaigns.pageLead}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/donate" className={getButtonClasses('secondary')}>
            <span className="inline-flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.nav.donateDemo}
            </span>
          </Link>
          <Link to="/impact" className={getButtonClasses('secondary')}>
            <span className="inline-flex items-center gap-2">
              <BarChart3 className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.campaigns.openImpactDashboard}
            </span>
          </Link>
          {canManage ? (
            <Link to="/manage/campaigns" className={getButtonClasses('primary')}>
              <span className="inline-flex items-center gap-2">
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t.campaigns.manageCampaignsCta}
              </span>
            </Link>
          ) : null}
        </div>
      </div>

      {result?.source === 'preview' ? (
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.campaigns.previewNotice}</p>
        </div>
      ) : null}

      <div
        role="tablist"
        aria-label={t.campaigns.statusFieldLabel}
        className="mt-8 flex flex-wrap gap-2 border-b border-border-subtle pb-4"
      >
        {tabs.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => updateFilter({ status: tab.id, page: 1 })}
              className={[
                'min-h-[44px] rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150',
                isSelected
                  ? 'border-crimson bg-crimson text-white'
                  : 'border-border-default bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary',
              ].join(' ')}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <Input
            label={t.campaigns.searchLabel}
            type="search"
            value={searchInput}
            placeholder={t.campaigns.searchPlaceholder}
            onChange={(event) => {
              setSearchInput(event.target.value);
              if (activePage !== 1) {
                updateFilter({ page: 1 });
              }
            }}
          />
        </div>

        <div className="md:col-span-3">
          <Select
            label={t.content.categoryFilterLabel}
            value={activeCategory}
            onChange={(event) => updateFilter({ category: event.target.value, page: 1 })}
          >
            <option value="">{t.content.allCategories}</option>
            {AWARENESS_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {t.categories.items[cat.id].title}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <Select
            label={t.campaigns.provinceLabel}
            value={activeProvince}
            onChange={(event) => updateFilter({ province: event.target.value, page: 1 })}
          >
            <option value="">{t.campaigns.allProvinces}</option>
            {NEPAL_PROVINCES.map((prov) => (
              <option key={prov} value={prov}>
                {prov}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-2">
          <Button
            variant="ghost"
            onClick={clearAllFilters}
            className="w-full"
          >
            {t.campaigns.resetFilters}
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="mt-10">
          <LoadingState label={t.common.loading} />
        </div>
      ) : result && result.items.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {result.items.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
          <PaginationControls
            page={result.page}
            totalPages={result.totalPages}
            hasPrev={result.hasPrev}
            hasNext={result.hasNext}
            onPageChange={(nextPage) => updateFilter({ page: nextPage })}
          />
        </>
      ) : (
        <div className="mt-8">
          <EmptyState
            title={t.campaigns.emptyTitle}
            description={t.campaigns.emptyBody}
            icon={<Megaphone className="h-5 w-5" aria-hidden="true" />}
            action={
              <Button variant="secondary" onClick={clearAllFilters}>
                {t.campaigns.resetFilters}
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}
