import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquarePlus, ShieldCheck } from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  DEFAULT_PUBLIC_PLATFORM_SETTINGS,
  fetchPublicPlatformSettings,
} from '../services/adminService';
import { createDiscussion, listDiscussions } from '../services/communityService';
import type { DiscussionRecord, DiscussionSortOrder } from '../types/community';
import type { PaginatedResult } from '../types/content';
import { DISCUSSION_PAGE_SIZE, validateDiscussionInput } from '../utils/community';
import { PaginationControls } from '../components/content/PaginationControls';
import { DiscussionCard } from '../components/community/DiscussionCard';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';

/** Publicly browsable community discussion hub with citizen thread creation, search, sort, and guidelines. */
export default function CommunityPage() {
  const { isConfigured, isAuthenticated, user } = useAuth();
  const { t } = useI18n();
  const { notify } = useNotifications();
  const navigate = useNavigate();

  const [categorySlug, setCategorySlug] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<DiscussionSortOrder>('recent');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<PaginatedResult<DiscussionRecord>>({
    items: [],
    page: 1,
    pageSize: DISCUSSION_PAGE_SIZE,
    totalItems: 0,
    totalPages: 0,
    hasPrev: false,
    hasNext: false,
    source: 'preview',
  });

  const [composerOpen, setComposerOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<string>(AWARENESS_CATEGORIES[0].slug);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [discussionsEnabled, setDiscussionsEnabled] = useState(
    DEFAULT_PUBLIC_PLATFORM_SETTINGS.allowCommunityDiscussions,
  );

  useEffect(() => {
    let active = true;
    void fetchPublicPlatformSettings().then((settings) => {
      if (active) {
        setDiscussionsEnabled(settings.allowCommunityDiscussions);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const loadDiscussions = useCallback(async () => {
    setLoading(true);
    const data = await listDiscussions({
      categorySlug: categorySlug || undefined,
      search: search || undefined,
      sort,
      page,
      pageSize: DISCUSSION_PAGE_SIZE,
    });
    setResult(data);
    setLoading(false);
  }, [categorySlug, page, search, sort]);

  useEffect(() => {
    void loadDiscussions();
  }, [loadDiscussions]);

  async function handleCreateDiscussion(event: FormEvent) {
    event.preventDefault();
    const errors = validateDiscussionInput({
      categorySlug: newCategory,
      title: newTitle,
      body: newBody,
    });
    setFormErrors(errors);
    if (Object.keys(errors).length > 0 || !user) {
      return;
    }

    setSubmitting(true);
    const res = await createDiscussion({
      userId: user.id,
      categorySlug: newCategory,
      title: newTitle,
      body: newBody,
    });
    setSubmitting(false);

    if (!res.ok || !res.discussionId) {
      const msgKey = (res.errorCode ?? 'unknownError') as keyof typeof t.account.errors;
      notify({
        variant: 'error',
        title: t.account.errors[msgKey] ?? t.account.errors.unknownError,
      });
      return;
    }

    notify({
      variant: 'success',
      title: t.community.discussionCreatedTitle,
      description: t.community.discussionCreatedBody,
    });
    setNewTitle('');
    setNewBody('');
    setComposerOpen(false);
    navigate(`/discussions/${res.discussionId}`);
  }

  return (
    <div>
      <header className="border-b border-border-default bg-surface">
        <div className="portal-container py-10 md:py-14">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-display text-display-lg font-bold text-ink-primary">
                {t.community.pageTitle}
              </h1>
              <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
                {t.community.pageLead}
              </p>
            </div>
            {!discussionsEnabled ? null : isAuthenticated && isConfigured ? (
              <Button
                variant={composerOpen ? 'ghost' : 'primary'}
                onClick={() => setComposerOpen((prev) => !prev)}
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  {composerOpen
                    ? t.community.hideComposerButton
                    : t.community.startDiscussionButton}
                </span>
              </Button>
            ) : (
              <Link to="/login" className={getButtonClasses('primary', 'md')}>
                {t.community.signInAction}
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="portal-container py-10 md:py-12">
        {result.source === 'preview' ? (
          <div
            role="note"
            className="mb-8 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm text-info"
          >
            {t.community.previewNotice}
          </div>
        ) : null}

        {!discussionsEnabled ? (
          <div
            role="note"
            className="mb-8 rounded-[var(--radius-md)] border border-warning-border bg-warning-soft px-4 py-3 text-sm text-ink-primary"
          >
            {t.community.discussionsPausedNotice}
          </div>
        ) : null}

        <Card className="mb-8 bg-surface">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-civic-blue" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-ink-primary">
                {t.community.guidelinesTitle}
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-secondary">
                {t.community.guidelinesList.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {!isAuthenticated && discussionsEnabled ? (
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-border-default bg-surface p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-ink-primary">
                {t.community.signInPromptTitle}
              </p>
              <p className="mt-1 text-sm text-ink-secondary">
                {t.community.signInPromptBody}
              </p>
            </div>
            <Link to="/login" className={getButtonClasses('secondary', 'md')}>
              {t.community.signInAction}
            </Link>
          </div>
        ) : null}

        {composerOpen && discussionsEnabled && isAuthenticated && isConfigured ? (
          <Card className="mb-10">
            <form onSubmit={handleCreateDiscussion} className="space-y-5" noValidate>
              <h2 className="font-display text-xl font-semibold text-ink-primary">
                {t.community.startDiscussionButton}
              </h2>
              <Select
                label={t.community.categoryLabel}
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                error={
                  formErrors.categorySlug ? t.account.errors.required : undefined
                }
                required
              >
                {AWARENESS_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {t.categories.items[cat.id].title}
                  </option>
                ))}
              </Select>
              <Input
                label={t.community.titleLabel}
                placeholder={t.community.titlePlaceholder}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                error={
                  formErrors.title
                    ? t.account.errors[
                        formErrors.title as keyof typeof t.account.errors
                      ]
                    : undefined
                }
                required
              />
              <Textarea
                label={t.community.bodyLabel}
                placeholder={t.community.bodyPlaceholder}
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                error={
                  formErrors.body
                    ? t.account.errors[
                        formErrors.body as keyof typeof t.account.errors
                      ]
                    : undefined
                }
                rows={5}
                required
              />
              <div className="flex flex-wrap gap-3">
                <Button type="submit" variant="primary" isLoading={submitting}>
                  {t.community.submitDiscussion}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setComposerOpen(false)}
                >
                  {t.community.cancelAction}
                </Button>
              </div>
            </form>
          </Card>
        ) : null}

        <div className="mb-8 grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <Input
              label={t.content.searchLabel}
              placeholder={t.community.searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="md:col-span-4">
            <Select
              label={t.content.categoryFilterLabel}
              value={categorySlug}
              onChange={(e) => {
                setCategorySlug(e.target.value);
                setPage(1);
              }}
            >
              <option value="">{t.content.allCategories}</option>
              {AWARENESS_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {t.categories.items[cat.id].title}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex gap-2 md:col-span-3 md:justify-end">
            <Button
              variant={sort === 'recent' ? 'primary' : 'ghost'}
              onClick={() => {
                setSort('recent');
                setPage(1);
              }}
            >
              {t.community.sortRecent}
            </Button>
            <Button
              variant={sort === 'popular' ? 'primary' : 'ghost'}
              onClick={() => {
                setSort('popular');
                setPage(1);
              }}
            >
              {t.community.sortPopular}
            </Button>
          </div>
        </div>

        {loading ? (
          <LoadingState label={t.common.loading} />
        ) : result.items.length === 0 ? (
          <EmptyState
            title={t.community.emptyTitle}
            description={t.community.emptyBody}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setCategorySlug('');
                  setSearch('');
                  setPage(1);
                }}
              >
                {t.content.resetFilters}
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {result.items.map((discussion) => (
                <DiscussionCard key={discussion.id} discussion={discussion} />
              ))}
            </div>
            <PaginationControls
              page={result.page}
              totalPages={result.totalPages}
              hasPrev={result.hasPrev}
              hasNext={result.hasNext}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
