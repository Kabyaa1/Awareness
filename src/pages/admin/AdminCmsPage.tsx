import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Eye, FileText, Image as ImageIcon, Info, Plus, Tag, Trash2, Archive } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ArticleContentRenderer } from '../../components/content/ArticleContentRenderer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { LoadingState } from '../../components/ui/LoadingState';
import { Modal } from '../../components/ui/Modal';
import { useNotifications } from '../../components/ui/Notification';
import { AWARENESS_CATEGORIES } from '../../config/categories';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import {
  archiveOrDeleteCmsArticle,
  archiveOrDeleteCmsPoster,
  articleToCmsFormInput,
  deleteCmsTag,
  listManagedCategories,
  listManagedCmsArticles,
  listManagedCmsPosters,
  updateManagedCategory,
  uploadCmsMediaAsset,
  upsertCmsArticle,
  upsertCmsPoster,
  upsertCmsTag,
} from '../../services/adminService';
import { listPublicTags } from '../../services/contentService';
import type {
  BilingualTranslationStatus,
  CmsArticleFormInput,
  CmsPosterFormInput,
  ManagedCategoryRecord,
  ManagedCmsArticleRecord,
  ManagedCmsPosterRecord,
} from '../../types/admin';
import type { ContentTag, PublicationStatus } from '../../types/content';
import type { Locale } from '../../types/env';
import {
  evaluateArticleTranslationStatus,
  evaluatePosterTranslationStatus,
  parseCmsBlocksText,
} from '../../utils/admin';
import { formatFileSize, formatPublishedDate, isValidImageSrc } from '../../utils/content';

const EMPTY_ARTICLE_FORM: CmsArticleFormInput = {
  slug: '',
  categorySlug: 'education-literacy',
  tagSlugs: [],
  authorName: '',
  authorRoleEn: 'Editorial Team',
  authorRoleNe: 'सम्पादकीय समूह',
  isFeatured: false,
  coverImagePath: '',
  coverImageAltEn: '',
  coverImageAltNe: '',
  status: 'draft',
  scheduledPublishAt: '',
  titleEn: '',
  summaryEn: '',
  bodyEnText: '',
  titleNe: '',
  summaryNe: '',
  bodyNeText: '',
};

const EMPTY_POSTER_FORM: CmsPosterFormInput = {
  slug: '',
  categorySlug: 'education-literacy',
  tagSlugs: [],
  titleEn: '',
  titleNe: '',
  descriptionEn: '',
  descriptionNe: '',
  altTextEn: '',
  altTextNe: '',
  imagePath: '',
  thumbnailPath: '',
  mimeType: 'image/png',
  fileSizeBytes: 102400,
  aspectRatio: '4:3',
  localeCode: 'bilingual',
  allowPublicDownload: true,
  status: 'draft',
  scheduledPublishAt: '',
};

function translationBadgeVariant(status: BilingualTranslationStatus) {
  if (status === 'complete') return 'success' as const;
  if (status === 'en_only' || status === 'ne_only') return 'warning' as const;
  return 'error' as const;
}

function statusBadgeVariant(status: PublicationStatus) {
  if (status === 'published') return 'success' as const;
  if (status === 'review') return 'info' as const;
  if (status === 'archived') return 'neutral' as const;
  return 'warning' as const;
}

/** Integrated bilingual CMS for Articles, Educational Posters, Categories, and Tags. */
export default function AdminCmsPage() {
  const { isConfigured, user } = useAuth();
  const { locale, t } = useI18n();
  const { notify } = useNotifications();

  const [activeTab, setActiveTab] = useState<'articles' | 'posters' | 'taxonomy'>('articles');
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'supabase' | 'preview'>('preview');

  const [articles, setArticles] = useState<ManagedCmsArticleRecord[]>([]);
  const [posters, setPosters] = useState<ManagedCmsPosterRecord[]>([]);
  const [categories, setCategories] = useState<ManagedCategoryRecord[]>([]);
  const [tags, setTags] = useState<ContentTag[]>([]);

  const [articleSearch, setArticleSearch] = useState('');
  const [articleStatusFilter, setArticleStatusFilter] = useState<string>('');
  const [articleOriginFilter, setArticleOriginFilter] = useState<'all' | 'sample' | 'custom'>('all');
  const [articleForm, setArticleForm] = useState<CmsArticleFormInput>(EMPTY_ARTICLE_FORM);
  const [articleErrors, setArticleErrors] = useState<Record<string, string>>({});
  const [savingArticle, setSavingArticle] = useState(false);
  const [uploadingArticleMedia, setUploadingArticleMedia] = useState(false);
  const [previewLocale, setPreviewLocale] = useState<Locale>(locale);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [posterSearch, setPosterSearch] = useState('');
  const [posterForm, setPosterForm] = useState<CmsPosterFormInput>(EMPTY_POSTER_FORM);
  const [posterErrors, setPosterErrors] = useState<Record<string, string>>({});
  const [savingPoster, setSavingPoster] = useState(false);
  const [uploadingPosterAsset, setUploadingPosterAsset] = useState(false);
  const [posterPreviewOpen, setPosterPreviewOpen] = useState(false);

  const [tagSlug, setTagSlug] = useState('');
  const [tagEn, setTagEn] = useState('');
  const [tagNe, setTagNe] = useState('');
  const [savingTag, setSavingTag] = useState(false);

  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    kind: 'archiveArticle' | 'deleteArticle' | 'archivePoster' | 'deletePoster' | 'deleteTag';
    id: string;
  } | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

  const loadCmsData = useCallback(async () => {
    setLoading(true);
    const [artRes, posRes, catRes, tagRes] = await Promise.all([
      listManagedCmsArticles(),
      listManagedCmsPosters(),
      listManagedCategories(),
      listPublicTags(),
    ]);
    setArticles(artRes.items);
    setPosters(posRes.items);
    setSource(artRes.source);
    setCategories(catRes);
    setTags(tagRes);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadCmsData();
  }, [loadCmsData]);

  const liveArticleTranslation = evaluateArticleTranslationStatus(
    { title: articleForm.titleEn, summary: articleForm.summaryEn, bodyText: articleForm.bodyEnText },
    { title: articleForm.titleNe, summary: articleForm.summaryNe, bodyText: articleForm.bodyNeText },
  );

  const livePosterTranslation = evaluatePosterTranslationStatus({
    titleEn: posterForm.titleEn,
    titleNe: posterForm.titleNe,
    descriptionEn: posterForm.descriptionEn,
    descriptionNe: posterForm.descriptionNe,
    altTextEn: posterForm.altTextEn,
    altTextNe: posterForm.altTextNe,
  });

  function resolveCmsError(code: string | undefined): string {
    if (!code) return t.account.errors.unknownError;
    const key = code as keyof typeof t.admin.cmsErrors;
    return t.admin.cmsErrors[key] ?? code;
  }

  async function handleArticleImageUpload(file: File | undefined) {
    if (!file) return;
    setUploadingArticleMedia(true);
    const res = await uploadCmsMediaAsset(
      file,
      'article-media',
      articleForm.status === 'published',
    );
    setUploadingArticleMedia(false);
    if (!res.ok || !res.publicUrl) {
      notify({ variant: 'error', title: t.admin.uploadMediaLabel, description: resolveCmsError(res.error) });
      return;
    }
    setArticleForm((prev) => ({ ...prev, coverImagePath: res.publicUrl ?? '' }));
  }

  async function handlePosterUpload(file: File | undefined) {
    if (!file) return;
    setUploadingPosterAsset(true);
    const res = await uploadCmsMediaAsset(
      file,
      'awareness-posters',
      posterForm.status === 'published',
    );
    setUploadingPosterAsset(false);
    if (!res.ok || !res.publicUrl) {
      notify({ variant: 'error', title: t.admin.uploadPosterLabel, description: resolveCmsError(res.error) });
      return;
    }
    setPosterForm((prev) => ({
      ...prev,
      imagePath: res.publicUrl ?? '',
      thumbnailPath: res.publicUrl ?? '',
      mimeType: (res.mimeType as CmsPosterFormInput['mimeType']) ?? prev.mimeType,
      fileSizeBytes: res.sizeBytes ?? prev.fileSizeBytes,
    }));
  }

  async function handleSaveArticle(event: FormEvent) {
    event.preventDefault();
    if (!user) return;
    setSavingArticle(true);
    const res = await upsertCmsArticle(user.id, articleForm);
    setSavingArticle(false);
    if (!res.ok) {
      setArticleErrors(res.fieldErrors ?? {});
      notify({ variant: 'error', title: t.admin.saveArticleAction, description: resolveCmsError(res.error) });
      return;
    }
    setArticleErrors({});
    notify({ variant: 'success', title: t.admin.cmsSavedTitle, description: t.admin.cmsSavedBody });
    await loadCmsData();
  }

  async function handleSavePoster(event: FormEvent) {
    event.preventDefault();
    setSavingPoster(true);
    const res = await upsertCmsPoster(posterForm);
    setSavingPoster(false);
    if (!res.ok) {
      setPosterErrors(res.fieldErrors ?? {});
      notify({ variant: 'error', title: t.admin.savePosterAction, description: resolveCmsError(res.error) });
      return;
    }
    setPosterErrors({});
    notify({ variant: 'success', title: t.admin.cmsSavedTitle, description: t.admin.cmsSavedBody });
    await loadCmsData();
  }

  async function handleSaveTag(event: FormEvent) {
    event.preventDefault();
    setSavingTag(true);
    const res = await upsertCmsTag({ slug: tagSlug, labelEn: tagEn, labelNe: tagNe });
    setSavingTag(false);
    if (!res.ok) {
      notify({ variant: 'error', title: t.admin.saveTagAction, description: resolveCmsError(res.error) });
      return;
    }
    setTagSlug('');
    setTagEn('');
    setTagNe('');
    notify({ variant: 'success', title: t.admin.cmsSavedTitle });
    await loadCmsData();
  }

  async function handleSaveCategory(cat: ManagedCategoryRecord) {
    if (!isConfigured) {
      notify({ variant: 'error', title: t.admin.cmsErrors.backendRequired });
      return;
    }
    const res = await updateManagedCategory(cat);
    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }
    notify({ variant: 'success', title: t.admin.cmsSavedTitle });
    await loadCmsData();
  }

  async function executeConfirmAction() {
    if (!confirmState) return;
    setConfirmBusy(true);
    let ok = false;
    if (confirmState.kind === 'archiveArticle') {
      ok = (await archiveOrDeleteCmsArticle(confirmState.id, 'archive')).ok;
    } else if (confirmState.kind === 'deleteArticle') {
      ok = (await archiveOrDeleteCmsArticle(confirmState.id, 'delete')).ok;
      if (ok && articleForm.id === confirmState.id) setArticleForm(EMPTY_ARTICLE_FORM);
    } else if (confirmState.kind === 'archivePoster') {
      ok = (await archiveOrDeleteCmsPoster(confirmState.id, 'archive')).ok;
    } else if (confirmState.kind === 'deletePoster') {
      ok = (await archiveOrDeleteCmsPoster(confirmState.id, 'delete')).ok;
      if (ok && posterForm.id === confirmState.id) setPosterForm(EMPTY_POSTER_FORM);
    } else if (confirmState.kind === 'deleteTag') {
      ok = (await deleteCmsTag(confirmState.id)).ok;
    }
    setConfirmBusy(false);
    setConfirmState(null);

    if (!ok) {
      notify({ variant: 'error', title: t.admin.cmsErrors.backendRequired });
      return;
    }
    notify({ variant: 'success', title: t.admin.cmsDeletedTitle });
    await loadCmsData();
  }

  const filteredArticles = articles.filter((a) => {
    if (articleStatusFilter && a.status !== articleStatusFilter) return false;
    if (articleOriginFilter === 'sample' && !a.isInitialSample) return false;
    if (articleOriginFilter === 'custom' && a.isInitialSample) return false;
    if (!articleSearch.trim()) return true;
    const hay = `${a.slug} ${a.authorName} ${a.translations.en?.title ?? ''} ${a.translations.ne?.title ?? ''}`.toLowerCase();
    return hay.includes(articleSearch.trim().toLowerCase());
  });

  const filteredPosters = posters.filter((p) => {
    if (!posterSearch.trim()) return true;
    const hay = `${p.slug} ${p.titleEn} ${p.titleNe}`.toLowerCase();
    return hay.includes(posterSearch.trim().toLowerCase());
  });

  const previewTitle = previewLocale === 'ne' ? articleForm.titleNe || articleForm.titleEn : articleForm.titleEn || articleForm.titleNe;
  const previewSummary = previewLocale === 'ne' ? articleForm.summaryNe || articleForm.summaryEn : articleForm.summaryEn || articleForm.summaryNe;
  const previewBlocks = parseCmsBlocksText(
    previewLocale === 'ne' ? articleForm.bodyNeText || articleForm.bodyEnText : articleForm.bodyEnText || articleForm.bodyNeText,
  );

  return (
    <AdminLayout title={t.admin.cmsTitle} description={t.admin.cmsLead}>
      <div className="space-y-6">
        {source === 'preview' ? (
          <div
            role="note"
            className="flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft p-4 text-sm text-ink-secondary"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-civic-blue" aria-hidden="true" />
            <span>{t.admin.cmsPreviewBanner}</span>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2 border-b border-border-default pb-3" role="tablist">
          {[
            { id: 'articles' as const, label: t.admin.tabArticles, icon: FileText },
            { id: 'posters' as const, label: t.admin.tabPosters, icon: ImageIcon },
            { id: 'taxonomy' as const, label: t.admin.tabCategoriesTags, icon: Tag },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium cursor-pointer transition-colors duration-150',
                  active
                    ? 'border-civic-blue bg-civic-blue-soft text-civic-blue font-semibold'
                    : 'border-border-default bg-surface text-ink-secondary hover:text-ink-primary',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <LoadingState label={t.common.loading} />
        ) : activeTab === 'articles' ? (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <div className="space-y-4 xl:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setArticleForm(EMPTY_ARTICLE_FORM);
                    setArticleErrors({});
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {t.admin.newArticleAction}
                  </span>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Input
                  label={t.content.searchLabel}
                  value={articleSearch}
                  onChange={(e) => setArticleSearch(e.target.value)}
                />
                <Select
                  label={t.admin.filterStatusLabel}
                  value={articleStatusFilter}
                  onChange={(e) => setArticleStatusFilter(e.target.value)}
                >
                  <option value="">{t.admin.allAccountStatuses}</option>
                  <option value="draft">Draft</option>
                  <option value="review">Review</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </Select>
                <Select
                  label={t.admin.cmsOriginFilterLabel}
                  value={articleOriginFilter}
                  onChange={(e) =>
                    setArticleOriginFilter(e.target.value as 'all' | 'sample' | 'custom')
                  }
                >
                  <option value="all">{t.admin.cmsOriginAll}</option>
                  <option value="sample">{t.admin.cmsOriginSample}</option>
                  <option value="custom">{t.admin.cmsOriginCustom}</option>
                </Select>
              </div>

              <div className="space-y-3">
                {filteredArticles.map((art) => {
                  const selected = articleForm.id === art.id;
                  const title =
                    art.translations[locale]?.title ??
                    art.translations.en?.title ??
                    art.translations.ne?.title ??
                    art.slug;
                  return (
                    <div
                      key={art.id}
                      className={[
                        'rounded-[var(--radius-md)] border p-4 transition-colors duration-150',
                        selected ? 'border-civic-blue bg-civic-blue-soft' : 'border-border-subtle bg-surface',
                      ].join(' ')}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={statusBadgeVariant(art.status)}>{art.status}</Badge>
                          <Badge variant={translationBadgeVariant(art.translationSummary.status)}>
                            {t.admin.translationLabels[art.translationSummary.status]}
                          </Badge>
                          {art.isInitialSample ? (
                            <Badge variant="info">{t.admin.initialSampleBadge}</Badge>
                          ) : null}
                        </div>
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          {art.translationSummary.completionPercent}%
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-base font-semibold text-ink-primary">
                        {title}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        /{art.slug} · {art.authorName}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setArticleForm(articleToCmsFormInput(art));
                            setArticleErrors({});
                          }}
                        >
                          {t.admin.editArticleAction}
                        </Button>
                        {art.status !== 'archived' ? (
                          <Button
                            variant="ghost"
                            onClick={() =>
                              setConfirmState({ open: true, kind: 'archiveArticle', id: art.id })
                            }
                          >
                            <span className="inline-flex items-center gap-1">
                              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.admin.archiveArticleAction}
                            </span>
                          </Button>
                        ) : null}
                        <Button
                          variant="ghost"
                          onClick={() =>
                            setConfirmState({ open: true, kind: 'deleteArticle', id: art.id })
                          }
                        >
                          <span className="inline-flex items-center gap-1 text-error">
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.admin.deleteArticleAction}
                          </span>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="xl:col-span-7">
              <Card padding="lg">
                <form onSubmit={handleSaveArticle} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                    <Badge variant={translationBadgeVariant(liveArticleTranslation.status)}>
                      {t.admin.translationLabels[liveArticleTranslation.status]} ({liveArticleTranslation.completionPercent}%)
                    </Badge>
                    <Button type="button" variant="secondary" onClick={() => setPreviewOpen(true)}>
                      <span className="inline-flex items-center gap-1.5">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        {t.admin.previewBeforePublishAction}
                      </span>
                    </Button>
                  </div>

                  {articleErrors.translations ? (
                    <p className="text-sm font-medium text-error">{resolveCmsError(articleErrors.translations)}</p>
                  ) : null}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label={t.campaigns.slugLabel}
                      value={articleForm.slug}
                      error={articleErrors.slug ? resolveCmsError(articleErrors.slug) : undefined}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, slug: e.target.value }))}
                    />
                    <Select
                      label={t.campaigns.categoryFieldLabel}
                      value={articleForm.categorySlug}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, categorySlug: e.target.value }))}
                    >
                      {AWARENESS_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {t.categories.items[cat.id].title}
                        </option>
                      ))}
                    </Select>
                    <Select
                      label={t.campaigns.statusFieldLabel}
                      value={articleForm.status}
                      onChange={(e) =>
                        setArticleForm((prev) => ({ ...prev, status: e.target.value as PublicationStatus }))
                      }
                    >
                      <option value="draft">Draft</option>
                      <option value="review">In review</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </Select>
                    <Input
                      type="datetime-local"
                      label={t.admin.schedulePublishLabel}
                      helperText={t.admin.schedulePublishHelper}
                      value={articleForm.scheduledPublishAt}
                      error={articleErrors.scheduledPublishAt ? resolveCmsError(articleErrors.scheduledPublishAt) : undefined}
                      onChange={(e) =>
                        setArticleForm((prev) => ({ ...prev, scheduledPublishAt: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Input
                      label={t.admin.authorNameLabel}
                      value={articleForm.authorName}
                      error={articleErrors.authorName ? resolveCmsError(articleErrors.authorName) : undefined}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, authorName: e.target.value }))}
                    />
                    <Input
                      label={t.admin.authorRoleEnLabel}
                      value={articleForm.authorRoleEn}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, authorRoleEn: e.target.value }))}
                    />
                    <Input
                      label={t.admin.authorRoleNeLabel}
                      value={articleForm.authorRoleNe}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, authorRoleNe: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                    <Input
                      label={t.admin.coverImagePathLabel}
                      value={articleForm.coverImagePath}
                      error={articleErrors.coverImagePath ? resolveCmsError(articleErrors.coverImagePath) : undefined}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, coverImagePath: e.target.value }))}
                    />
                    <div>
                      <label className="block text-sm font-semibold text-ink-primary">
                        {t.admin.uploadMediaLabel}
                      </label>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        disabled={uploadingArticleMedia}
                        onChange={(e) => void handleArticleImageUpload(e.target.files?.[0])}
                        className="mt-1.5 block min-h-[44px] w-full text-sm text-ink-secondary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label={t.admin.coverAltEnLabel}
                      value={articleForm.coverImageAltEn}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, coverImageAltEn: e.target.value }))}
                    />
                    <Input
                      label={t.admin.coverAltNeLabel}
                      value={articleForm.coverImageAltNe}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, coverImageAltNe: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-ink-primary">{t.admin.tagsSelectLabel}</p>
                    <div className="flex flex-wrap gap-3">
                      {tags.map((tag) => {
                        const checked = articleForm.tagSlugs.includes(tag.slug);
                        return (
                          <label key={tag.slug} className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-ink-secondary">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) =>
                                setArticleForm((prev) => ({
                                  ...prev,
                                  tagSlugs: e.target.checked
                                    ? [...prev.tagSlugs, tag.slug]
                                    : prev.tagSlugs.filter((s) => s !== tag.slug),
                                }))
                              }
                            />
                            {tag.label[locale]}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-ink-primary">
                    <input
                      type="checkbox"
                      checked={articleForm.isFeatured}
                      onChange={(e) => setArticleForm((prev) => ({ ...prev, isFeatured: e.target.checked }))}
                    />
                    {t.admin.featuredToggleLabel}
                  </label>

                  <div className="grid grid-cols-1 gap-6 border-t border-border-subtle pt-5 lg:grid-cols-2">
                    <div className="space-y-4">
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        {t.admin.englishEditorHeading}
                      </h3>
                      <Input
                        label={t.admin.titleLabel}
                        value={articleForm.titleEn}
                        error={articleErrors.titleEn ? resolveCmsError(articleErrors.titleEn) : undefined}
                        onChange={(e) => setArticleForm((prev) => ({ ...prev, titleEn: e.target.value }))}
                      />
                      <Textarea
                        label={t.admin.summaryLabel}
                        rows={2}
                        value={articleForm.summaryEn}
                        error={articleErrors.summaryEn ? resolveCmsError(articleErrors.summaryEn) : undefined}
                        onChange={(e) => setArticleForm((prev) => ({ ...prev, summaryEn: e.target.value }))}
                      />
                      <Textarea
                        label={t.admin.bodyBlocksLabel}
                        helperText={t.admin.bodyBlocksHelper}
                        rows={8}
                        value={articleForm.bodyEnText}
                        error={articleErrors.bodyEnText ? resolveCmsError(articleErrors.bodyEnText) : undefined}
                        onChange={(e) => setArticleForm((prev) => ({ ...prev, bodyEnText: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        {t.admin.nepaliEditorHeading}
                      </h3>
                      <Input
                        label={t.admin.titleLabel}
                        value={articleForm.titleNe}
                        error={articleErrors.titleNe ? resolveCmsError(articleErrors.titleNe) : undefined}
                        onChange={(e) => setArticleForm((prev) => ({ ...prev, titleNe: e.target.value }))}
                      />
                      <Textarea
                        label={t.admin.summaryLabel}
                        rows={2}
                        value={articleForm.summaryNe}
                        error={articleErrors.summaryNe ? resolveCmsError(articleErrors.summaryNe) : undefined}
                        onChange={(e) => setArticleForm((prev) => ({ ...prev, summaryNe: e.target.value }))}
                      />
                      <Textarea
                        label={t.admin.bodyBlocksLabel}
                        helperText={t.admin.bodyBlocksHelper}
                        rows={8}
                        value={articleForm.bodyNeText}
                        error={articleErrors.bodyNeText ? resolveCmsError(articleErrors.bodyNeText) : undefined}
                        onChange={(e) => setArticleForm((prev) => ({ ...prev, bodyNeText: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-border-subtle pt-4">
                    <Button type="submit" variant="primary" isLoading={savingArticle}>
                      {t.admin.saveArticleAction}
                    </Button>
                  </div>
                </form>
              </Card>
            </div>
          </div>
        ) : activeTab === 'posters' ? (
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
            <div className="space-y-4 xl:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setPosterForm(EMPTY_POSTER_FORM);
                    setPosterErrors({});
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {t.admin.newPosterAction}
                  </span>
                </Button>
              </div>
              <Input
                label={t.content.searchLabel}
                value={posterSearch}
                onChange={(e) => setPosterSearch(e.target.value)}
              />
              <div className="space-y-3">
                {filteredPosters.map((pos) => {
                  const selected = posterForm.id === pos.id;
                  return (
                    <div
                      key={pos.id}
                      className={[
                        'rounded-[var(--radius-md)] border p-4 transition-colors duration-150',
                        selected ? 'border-civic-blue bg-civic-blue-soft' : 'border-border-subtle bg-surface',
                      ].join(' ')}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={statusBadgeVariant(pos.status)}>{pos.status}</Badge>
                          <Badge variant={translationBadgeVariant(pos.translationSummary.status)}>
                            {t.admin.translationLabels[pos.translationSummary.status]}
                          </Badge>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          {formatFileSize(pos.fileSizeBytes)}
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-base font-semibold text-ink-primary">
                        {locale === 'ne' ? pos.titleNe || pos.titleEn : pos.titleEn || pos.titleNe}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-ink-muted">/{pos.slug}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setPosterForm({
                              id: pos.id,
                              slug: pos.slug,
                              categorySlug: pos.categorySlug,
                              tagSlugs: pos.tagSlugs,
                              titleEn: pos.titleEn,
                              titleNe: pos.titleNe,
                              descriptionEn: pos.descriptionEn,
                              descriptionNe: pos.descriptionNe,
                              altTextEn: pos.altTextEn,
                              altTextNe: pos.altTextNe,
                              imagePath: pos.imagePath,
                              thumbnailPath: pos.thumbnailPath,
                              mimeType: pos.mimeType,
                              fileSizeBytes: pos.fileSizeBytes,
                              aspectRatio: pos.aspectRatio,
                              localeCode: pos.localeCode,
                              allowPublicDownload: pos.allowPublicDownload,
                              status: pos.status,
                              scheduledPublishAt: pos.scheduledPublishAt ? pos.scheduledPublishAt.slice(0, 16) : '',
                            });
                            setPosterErrors({});
                          }}
                        >
                          {t.admin.editArticleAction}
                        </Button>
                        {pos.status !== 'archived' ? (
                          <Button
                            variant="ghost"
                            onClick={() =>
                              setConfirmState({ open: true, kind: 'archivePoster', id: pos.id })
                            }
                          >
                            {t.admin.archivePosterAction}
                          </Button>
                        ) : null}
                        <Button
                          variant="ghost"
                          onClick={() =>
                            setConfirmState({ open: true, kind: 'deletePoster', id: pos.id })
                          }
                        >
                          <span className="text-error">{t.admin.deletePosterAction}</span>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="xl:col-span-7">
              <Card padding="lg">
                <form onSubmit={handleSavePoster} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                    <Badge variant={translationBadgeVariant(livePosterTranslation.status)}>
                      {t.admin.translationLabels[livePosterTranslation.status]} ({livePosterTranslation.completionPercent}%)
                    </Badge>
                    <Button type="button" variant="secondary" onClick={() => setPosterPreviewOpen(true)}>
                      <span className="inline-flex items-center gap-1.5">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        {t.admin.previewBeforePublishAction}
                      </span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label={t.campaigns.slugLabel}
                      value={posterForm.slug}
                      error={posterErrors.slug ? resolveCmsError(posterErrors.slug) : undefined}
                      onChange={(e) => setPosterForm((prev) => ({ ...prev, slug: e.target.value }))}
                    />
                    <Select
                      label={t.campaigns.categoryFieldLabel}
                      value={posterForm.categorySlug}
                      onChange={(e) => setPosterForm((prev) => ({ ...prev, categorySlug: e.target.value }))}
                    >
                      {AWARENESS_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {t.categories.items[cat.id].title}
                        </option>
                      ))}
                    </Select>
                    <Select
                      label={t.campaigns.statusFieldLabel}
                      value={posterForm.status}
                      onChange={(e) =>
                        setPosterForm((prev) => ({ ...prev, status: e.target.value as PublicationStatus }))
                      }
                    >
                      <option value="draft">Draft</option>
                      <option value="review">In review</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </Select>
                    <Input
                      type="datetime-local"
                      label={t.admin.schedulePublishLabel}
                      value={posterForm.scheduledPublishAt}
                      onChange={(e) =>
                        setPosterForm((prev) => ({ ...prev, scheduledPublishAt: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                    <Input
                      label={t.admin.posterImagePathLabel}
                      value={posterForm.imagePath}
                      error={posterErrors.imagePath ? resolveCmsError(posterErrors.imagePath) : undefined}
                      onChange={(e) => setPosterForm((prev) => ({ ...prev, imagePath: e.target.value }))}
                    />
                    <div>
                      <label className="block text-sm font-semibold text-ink-primary">
                        {t.admin.uploadPosterLabel}
                      </label>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,application/pdf"
                        disabled={uploadingPosterAsset}
                        onChange={(e) => void handlePosterUpload(e.target.files?.[0])}
                        className="mt-1.5 block min-h-[44px] w-full text-sm text-ink-secondary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label={t.admin.aspectRatioLabel}
                      value={posterForm.aspectRatio}
                      onChange={(e) => setPosterForm((prev) => ({ ...prev, aspectRatio: e.target.value }))}
                    />
                    <Select
                      label={t.admin.localeScopeLabel}
                      value={posterForm.localeCode}
                      onChange={(e) =>
                        setPosterForm((prev) => ({
                          ...prev,
                          localeCode: e.target.value as CmsPosterFormInput['localeCode'],
                        }))
                      }
                    >
                      <option value="bilingual">Bilingual (EN + NE)</option>
                      <option value="en">English (EN)</option>
                      <option value="ne">Nepali (NE)</option>
                    </Select>
                  </div>

                  <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-ink-primary">
                    <input
                      type="checkbox"
                      checked={posterForm.allowPublicDownload}
                      onChange={(e) =>
                        setPosterForm((prev) => ({ ...prev, allowPublicDownload: e.target.checked }))
                      }
                    />
                    {t.admin.allowPublicDownloadLabel}
                  </label>

                  <div className="grid grid-cols-1 gap-6 border-t border-border-subtle pt-5 lg:grid-cols-2">
                    <div className="space-y-4">
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        {t.admin.englishEditorHeading}
                      </h3>
                      <Input
                        label={t.admin.titleLabel}
                        value={posterForm.titleEn}
                        error={posterErrors.titleEn ? resolveCmsError(posterErrors.titleEn) : undefined}
                        onChange={(e) => setPosterForm((prev) => ({ ...prev, titleEn: e.target.value }))}
                      />
                      <Textarea
                        label={t.admin.summaryLabel}
                        rows={3}
                        value={posterForm.descriptionEn}
                        error={posterErrors.descriptionEn ? resolveCmsError(posterErrors.descriptionEn) : undefined}
                        onChange={(e) => setPosterForm((prev) => ({ ...prev, descriptionEn: e.target.value }))}
                      />
                      <Input
                        label={t.admin.posterAltEnLabel}
                        value={posterForm.altTextEn}
                        error={posterErrors.altTextEn ? resolveCmsError(posterErrors.altTextEn) : undefined}
                        onChange={(e) => setPosterForm((prev) => ({ ...prev, altTextEn: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        {t.admin.nepaliEditorHeading}
                      </h3>
                      <Input
                        label={t.admin.titleLabel}
                        value={posterForm.titleNe}
                        error={posterErrors.titleNe ? resolveCmsError(posterErrors.titleNe) : undefined}
                        onChange={(e) => setPosterForm((prev) => ({ ...prev, titleNe: e.target.value }))}
                      />
                      <Textarea
                        label={t.admin.summaryLabel}
                        rows={3}
                        value={posterForm.descriptionNe}
                        error={posterErrors.descriptionNe ? resolveCmsError(posterErrors.descriptionNe) : undefined}
                        onChange={(e) => setPosterForm((prev) => ({ ...prev, descriptionNe: e.target.value }))}
                      />
                      <Input
                        label={t.admin.posterAltNeLabel}
                        value={posterForm.altTextNe}
                        error={posterErrors.altTextNe ? resolveCmsError(posterErrors.altTextNe) : undefined}
                        onChange={(e) => setPosterForm((prev) => ({ ...prev, altTextNe: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-border-subtle pt-4">
                    <Button type="submit" variant="primary" isLoading={savingPoster}>
                      {t.admin.savePosterAction}
                    </Button>
                  </div>
                </form>
              </Card>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Card padding="lg" className="space-y-5">
              <h2 className="font-display text-xl font-bold text-ink-primary">
                {t.admin.categoriesHeading}
              </h2>
              <div className="space-y-5">
                {categories.map((cat) => (
                  <div key={cat.id} className="space-y-3 border-b border-border-subtle pb-4 last:border-b-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-civic-blue">
                        /{cat.slug}
                      </span>
                      <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-xs text-ink-secondary">
                        <input
                          type="checkbox"
                          checked={cat.isActive}
                          onChange={(e) =>
                            setCategories((prev) =>
                              prev.map((c) => (c.id === cat.id ? { ...c, isActive: e.target.checked } : c)),
                            )
                          }
                        />
                        {t.admin.categoryActiveLabel}
                      </label>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Input
                        label={t.admin.englishEditorHeading}
                        value={cat.titleEn}
                        onChange={(e) =>
                          setCategories((prev) =>
                            prev.map((c) => (c.id === cat.id ? { ...c, titleEn: e.target.value } : c)),
                          )
                        }
                      />
                      <Input
                        label={t.admin.nepaliEditorHeading}
                        value={cat.titleNe}
                        onChange={(e) =>
                          setCategories((prev) =>
                            prev.map((c) => (c.id === cat.id ? { ...c, titleNe: e.target.value } : c)),
                          )
                        }
                      />
                    </div>
                    <Button variant="secondary" onClick={() => void handleSaveCategory(cat)}>
                      {t.admin.saveCategoryAction}
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-5">
              <h2 className="font-display text-xl font-bold text-ink-primary">
                {t.admin.tagsHeading}
              </h2>
              <form onSubmit={handleSaveTag} className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
                <Input label={t.admin.tagSlugLabel} value={tagSlug} onChange={(e) => setTagSlug(e.target.value)} />
                <Input label={t.admin.tagEnLabel} value={tagEn} onChange={(e) => setTagEn(e.target.value)} />
                <Input label={t.admin.tagNeLabel} value={tagNe} onChange={(e) => setTagNe(e.target.value)} />
                <div className="sm:col-span-3">
                  <Button type="submit" variant="primary" isLoading={savingTag}>
                    {t.admin.saveTagAction}
                  </Button>
                </div>
              </form>

              {tags.length === 0 ? (
                <EmptyState title={t.admin.tagsHeading} description={t.admin.tagsEmpty} />
              ) : (
                <div className="divide-y divide-border-subtle border-t border-border-subtle pt-3">
                  {tags.map((tag) => (
                    <div key={tag.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                      <div>
                        <span className="font-semibold text-ink-primary">{tag.label.en}</span>
                        <span className="mx-2 text-ink-muted">·</span>
                        <span className="text-ink-secondary">{tag.label.ne}</span>
                        <span className="ml-2 font-mono text-xs text-ink-muted">/{tag.slug}</span>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => setConfirmState({ open: true, kind: 'deleteTag', id: tag.id })}
                      >
                        <span className="text-error">{t.admin.deleteTagAction}</span>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>

      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={t.admin.previewBeforePublishAction}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Button
              variant={previewLocale === 'en' ? 'primary' : 'secondary'}
              onClick={() => setPreviewLocale('en')}
            >
              English
            </Button>
            <Button
              variant={previewLocale === 'ne' ? 'primary' : 'secondary'}
              onClick={() => setPreviewLocale('ne')}
            >
              नेपाली
            </Button>
          </div>
          <h3 className="font-display text-2xl font-bold text-ink-primary">
            {previewTitle || articleForm.slug || 'Untitled draft'}
          </h3>
          {previewSummary ? <p className="text-sm font-medium text-ink-secondary">{previewSummary}</p> : null}
          {articleForm.scheduledPublishAt ? (
            <p className="font-mono text-xs text-ink-muted">
              {formatPublishedDate(new Date(articleForm.scheduledPublishAt).toISOString(), previewLocale)}
            </p>
          ) : null}
          <ArticleContentRenderer blocks={previewBlocks} />
        </div>
      </Modal>

      <Modal
        isOpen={posterPreviewOpen}
        onClose={() => setPosterPreviewOpen(false)}
        title={t.admin.previewBeforePublishAction}
      >
        <div className="space-y-4">
          {isValidImageSrc(posterForm.imagePath) ? (
            <img
              src={posterForm.imagePath}
              alt={locale === 'ne' ? posterForm.altTextNe || posterForm.altTextEn : posterForm.altTextEn || posterForm.altTextNe}
              className="max-h-72 w-full rounded-[var(--radius-sm)] border border-border-subtle object-contain bg-canvas"
            />
          ) : null}
          <h3 className="font-display text-xl font-bold text-ink-primary">
            {locale === 'ne' ? posterForm.titleNe || posterForm.titleEn : posterForm.titleEn || posterForm.titleNe}
          </h3>
          <p className="text-sm text-ink-secondary">
            {locale === 'ne'
              ? posterForm.descriptionNe || posterForm.descriptionEn
              : posterForm.descriptionEn || posterForm.descriptionNe}
          </p>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmState?.open)}
        onClose={() => setConfirmState(null)}
        onConfirm={() => executeConfirmAction()}
        isLoading={confirmBusy}
        title={
          confirmState?.kind.startsWith('archive')
            ? t.admin.confirmArchiveTitle
            : t.admin.confirmDeleteTitle
        }
        description={
          confirmState?.kind.startsWith('archive')
            ? t.admin.confirmArchiveBody
            : t.admin.confirmDeleteBody
        }
      />
    </AdminLayout>
  );
}
