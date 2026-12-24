-- Phase 8 database migration: Final platform analytics, governance flag enforcement, and production hardening.
-- Preserves all Phase 1-7 schemas and strengthens privacy-preserving analytics and configuration enforcement.

-- 1. Enforce Super-Admin platform settings at the database layer.

create or replace function public.enforce_discussion_platform_setting()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_allowed boolean := true;
begin
  select coalesce((value_json)::boolean, true)
  into v_allowed
  from public.platform_settings
  where key = 'allow_community_discussions';

  if not v_allowed and not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Community discussion creation is currently paused by platform administrators.';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_discussion_platform_setting on public.discussions;
create trigger trg_enforce_discussion_platform_setting
before insert on public.discussions
for each row execute function public.enforce_discussion_platform_setting();

-- 2. Upgrade server-derived aggregate platform analytics RPC covering every Phase 8 metric
-- strictly as aggregated totals (zero PII, zero individual report details, strict child-protection isolation).

create or replace function public.admin_get_overview_metrics()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_role public.platform_role;
  v_cp_allowed boolean;
  v_category_engagement jsonb;
  v_report_categories jsonb;
begin
  v_role := public.get_current_platform_role();
  if v_role not in ('super_admin', 'administrator', 'moderator', 'content_creator') then
    raise exception 'Insufficient permissions to read administrative metrics.';
  end if;

  v_cp_allowed := public.can_access_sensitive_child_reports();

  -- Per-category aggregate engagement rollup across articles, posters, discussions, campaigns, and participations.
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'slug', ac.slug,
        'publishedArticles', (
          select count(*)
          from public.articles a
          where a.primary_category_id = ac.id
            and a.status = 'published'
            and (a.scheduled_publish_at is null or a.scheduled_publish_at <= timezone('utc', now()))
        ),
        'publishedPosters', (
          select count(*)
          from public.educational_posters p
          where p.category_id = ac.id
            and p.status = 'published'
            and (p.scheduled_publish_at is null or p.scheduled_publish_at <= timezone('utc', now()))
        ),
        'discussions', (
          select count(*)
          from public.discussions d
          where d.category_id = ac.id
            and d.moderation_status = 'published'
        ),
        'campaigns', (
          select count(*)
          from public.campaigns c
          where c.category_id = ac.id
            and c.status in ('upcoming', 'active', 'completed')
        ),
        'participations', (
          select count(*)
          from public.campaign_participations cp
          join public.campaigns c on c.id = cp.campaign_id
          where c.category_id = ac.id
            and cp.status = 'registered'
        )
      )
      order by ac.sort_order asc
    ),
    '[]'::jsonb
  )
  into v_category_engagement
  from public.awareness_categories ac
  where ac.is_active = true;

  -- Non-identifying aggregate anonymous report counts scoped by clearance (zero narratives/contacts).
  if v_role in ('super_admin', 'administrator') then
    select coalesce(
      jsonb_agg(
        jsonb_build_object(
          'categorySlug', rc.slug,
          'totalCount', rc.total_count,
          'openCount', rc.open_count
        )
        order by rc.total_count desc, rc.slug asc
      ),
      '[]'::jsonb
    )
    into v_report_categories
    from (
      select
        ar.category_slug as slug,
        count(*) as total_count,
        count(*) filter (where ar.status in ('submitted', 'under_review', 'in_progress')) as open_count
      from public.anonymous_reports ar
      where v_cp_allowed or not ar.is_sensitive_child_protection
      group by ar.category_slug
    ) rc;
  else
    v_report_categories := '[]'::jsonb;
  end if;

  return jsonb_build_object(
    'totalUsers', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.user_profiles) else 0 end,
    'suspendedUsers', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.user_profiles where account_status = 'suspended') else 0 end,
    'pendingVerifications', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.organization_verification_requests where status in ('pending', 'under_review')) else 0 end,
    'verifiedOrganizations', (select count(*) from public.organization_profiles where verification_status = 'approved' and is_suspended = false),
    'organizationsParticipatingInCampaigns', (
      select count(distinct c.organization_id)
      from public.campaigns c
      join public.organization_profiles op on op.id = c.organization_id
      where c.organization_id is not null
        and op.verification_status = 'approved'
        and op.is_suspended = false
        and c.status in ('upcoming', 'active', 'completed')
    ),
    'publishedArticles', (
      select count(*)
      from public.articles
      where status = 'published'
        and (scheduled_publish_at is null or scheduled_publish_at <= timezone('utc', now()))
    ),
    'draftArticles', (select count(*) from public.articles where status in ('draft', 'review')),
    'publishedPosters', (
      select count(*)
      from public.educational_posters
      where status = 'published'
        and (scheduled_publish_at is null or scheduled_publish_at <= timezone('utc', now()))
    ),
    'totalDiscussions', (select count(*) from public.discussions where moderation_status <> 'removed'),
    'publishedDiscussions', (select count(*) from public.discussions where moderation_status = 'published'),
    'activeCampaigns', (select count(*) from public.campaigns where status in ('active', 'upcoming')),
    'totalCampaignParticipations', (select count(*) from public.campaign_participations where status = 'registered'),
    'verifiedCampaignParticipants', (select count(*) from public.campaign_participations where status = 'registered' and attendance_verified = true),
    'pendingImpactVerifications', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.campaign_impact_records where verification_status = 'pending') else 0 end,
    'openDiscussionReports', case when v_role in ('super_admin', 'administrator', 'moderator') then (select count(*) from public.discussion_reports where status = 'open') else 0 end,
    'totalAnonymousReports', case
      when v_role not in ('super_admin', 'administrator') then 0
      when v_cp_allowed then (select count(*) from public.anonymous_reports)
      else (select count(*) from public.anonymous_reports where not is_sensitive_child_protection)
    end,
    'openAnonymousReports', case
      when v_role not in ('super_admin', 'administrator') then 0
      when v_cp_allowed then (select count(*) from public.anonymous_reports where status in ('submitted', 'under_review', 'in_progress'))
      else (select count(*) from public.anonymous_reports where not is_sensitive_child_protection and status in ('submitted', 'under_review', 'in_progress'))
    end,
    'resolvedAnonymousReports', case
      when v_role not in ('super_admin', 'administrator') then 0
      when v_cp_allowed then (select count(*) from public.anonymous_reports where status in ('resolved', 'closed'))
      else (select count(*) from public.anonymous_reports where not is_sensitive_child_protection and status in ('resolved', 'closed'))
    end,
    'anonymousReportsByCategory', v_report_categories,
    'categoryEngagement', v_category_engagement
  );
end;
$$;

revoke all on function public.admin_get_overview_metrics() from public;
grant execute on function public.admin_get_overview_metrics() to authenticated;
