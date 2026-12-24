-- Phase 7 database migration: Centralized administration, CMS scheduling, organization suspension,
-- super-admin platform settings, overview aggregate metrics, and unified immutable audit logging.
-- Preserves all Phase 3-6 tables, triggers, and strict RLS isolation.

-- 1. Harden Phase 3 content role helper so suspended/deactivated accounts immediately lose write access.
create or replace function public.has_content_role(allowed_roles public.app_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_profiles up
    where up.id = auth.uid()
      and up.account_status = 'active'
      and up.role = any (allowed_roles)
  );
$$;

-- 2. Extend CMS articles and educational posters with optional scheduled publication timestamps.
alter table public.articles
  add column if not exists scheduled_publish_at timestamptz;

alter table public.educational_posters
  add column if not exists scheduled_publish_at timestamptz;

-- Ensure scheduled future publications remain hidden from public visitors until published_at arrives.
drop policy if exists "articles_select_published_public" on public.articles;
create policy "articles_select_published_public"
  on public.articles for select
  using (
    (
      status = 'published'
      and published_at is not null
      and published_at <= timezone('utc', now())
    )
    or public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
  );

drop policy if exists "articles_insert_authorized" on public.articles;
create policy "articles_insert_authorized"
  on public.articles for insert
  with check (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
  );

drop policy if exists "articles_update_authorized" on public.articles;
create policy "articles_update_authorized"
  on public.articles for update
  using (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['editor', 'administrator']::public.app_role[])
  )
  with check (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['editor', 'administrator']::public.app_role[])
  );

drop policy if exists "posters_select_published_public" on public.educational_posters;
create policy "posters_select_published_public"
  on public.educational_posters for select
  using (
    (
      status = 'published'
      and published_at is not null
      and published_at <= timezone('utc', now())
    )
    or public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
  );

drop policy if exists "posters_manage_editors" on public.educational_posters;
create policy "posters_manage_editors"
  on public.educational_posters for all
  using (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['editor', 'administrator']::public.app_role[])
  )
  with check (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['editor', 'administrator']::public.app_role[])
  );

drop policy if exists "categories_manage_editors" on public.awareness_categories;
create policy "categories_manage_editors"
  on public.awareness_categories for all
  using (public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
  with check (public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]));

drop policy if exists "tags_manage_content_roles" on public.tags;
create policy "tags_manage_content_roles"
  on public.tags for all
  using (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
  )
  with check (
    public.has_platform_role(array['content_creator', 'administrator', 'super_admin']::public.platform_role[])
    or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
  );

-- 3. Extend organization_profiles with administrative suspension governance columns.
alter table public.organization_profiles
  add column if not exists is_suspended boolean not null default false,
  add column if not exists suspended_at timestamptz,
  add column if not exists suspended_by uuid references auth.users (id) on delete set null,
  add column if not exists suspension_reason text check (suspension_reason is null or char_length(suspension_reason) <= 500);

create index if not exists idx_org_profiles_suspended
  on public.organization_profiles (is_suspended, verification_status);

-- Ensure suspended organizations are hidden from verified public showcase and cannot launch new campaigns.
drop policy if exists "org_profiles_select_owner_or_admin" on public.organization_profiles;
create policy "org_profiles_select_owner_or_admin"
  on public.organization_profiles for select
  using (
    owner_user_id = auth.uid()
    or (verification_status = 'approved' and is_suspended = false)
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  );

create or replace function public.enforce_verified_campaign_organization()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  org_row record;
begin
  if new.organization_id is not null then
    select verification_status, is_suspended
    into org_row
    from public.organization_profiles
    where id = new.organization_id;

    if org_row.verification_status is distinct from 'approved' or coalesce(org_row.is_suspended, false) then
      raise exception 'Only active, verified organizations may be linked as campaign organizers.';
    end if;
  end if;

  if new.status in ('upcoming', 'active', 'completed') and new.published_at is null then
    new.published_at := timezone('utc', now());
  end if;

  return new;
end;
$$;

-- 4. Super-Admin non-secret platform configuration table.
create table if not exists public.platform_settings (
  key text primary key check (
    key in (
      'allow_registrations',
      'allow_community_discussions',
      'require_discussion_moderation',
      'show_impact_estimated_reach',
      'maintenance_banner_enabled',
      'platform_notice_en',
      'platform_notice_ne'
    )
  ),
  value_json jsonb not null,
  description text not null,
  is_public boolean not null default true,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_platform_settings_updated_at
before update on public.platform_settings
for each row execute function public.set_updated_at();

insert into public.platform_settings (key, value_json, description, is_public)
values
  ('allow_registrations', 'true'::jsonb, 'Allow new citizen account registrations.', true),
  ('allow_community_discussions', 'true'::jsonb, 'Allow registered citizens to start and reply in community discussions.', true),
  ('require_discussion_moderation', 'false'::jsonb, 'Flag newly created discussion posts for priority moderator review.', false),
  ('show_impact_estimated_reach', 'true'::jsonb, 'Display separately labeled estimated reach alongside verified campaign metrics.', true),
  ('maintenance_banner_enabled', 'false'::jsonb, 'Display a non-intrusive bilingual platform notice banner.', true),
  ('platform_notice_en', '""'::jsonb, 'Optional English platform announcement banner text.', true),
  ('platform_notice_ne', '""'::jsonb, 'Optional Nepali platform announcement banner text.', true)
on conflict (key) do nothing;

alter table public.platform_settings enable row level security;

create policy "platform_settings_select_scoped"
  on public.platform_settings for select
  using (
    is_public = true
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  );

-- 5. Unified strictly immutable administrative audit log (no passwords, tokens, or private report narratives).
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users (id) on delete set null,
  actor_role public.platform_role,
  action text not null check (char_length(trim(action)) between 2 and 100),
  target_table text not null check (char_length(trim(target_table)) between 2 and 80),
  target_id text not null check (char_length(trim(target_id)) between 1 and 120),
  summary text not null check (char_length(trim(summary)) between 2 and 400),
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_admin_audit_logs_created
  on public.admin_audit_logs (created_at desc);
create index if not exists idx_admin_audit_logs_action
  on public.admin_audit_logs (action, created_at desc);

alter table public.admin_audit_logs enable row level security;

create policy "admin_audit_logs_select_admins"
  on public.admin_audit_logs for select
  using (public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]));

-- Hard trigger guaranteeing immutability: nobody may update or delete audit rows.
create or replace function public.prevent_audit_log_mutation()
returns trigger
language plpgsql
as $$
begin
  raise exception 'Administrative audit logs are strictly immutable.';
end;
$$;

drop trigger if exists trg_prevent_admin_audit_mutation on public.admin_audit_logs;
create trigger trg_prevent_admin_audit_mutation
before update or delete on public.admin_audit_logs
for each row execute function public.prevent_audit_log_mutation();

-- Internal server-only audit helper stripping any sensitive keys automatically.
create or replace function public.record_admin_audit(
  p_action text,
  p_target_table text,
  p_target_id text,
  p_summary text,
  p_metadata jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role public.platform_role;
  v_sanitized jsonb;
begin
  v_role := public.get_current_platform_role();
  v_sanitized := coalesce(p_metadata, '{}'::jsonb)
    - 'password'
    - 'token'
    - 'secret'
    - 'api_key'
    - 'service_role'
    - 'description'
    - 'narrative'
    - 'optional_contact'
    - 'incident_description'
    - 'attachment';

  insert into public.admin_audit_logs (
    actor_id,
    actor_role,
    action,
    target_table,
    target_id,
    summary,
    metadata
  )
  values (
    auth.uid(),
    v_role,
    left(trim(p_action), 100),
    left(trim(p_target_table), 80),
    left(trim(p_target_id), 120),
    left(trim(p_summary), 400),
    v_sanitized
  );
end;
$$;

revoke all on function public.record_admin_audit(text, text, text, text, jsonb) from public;

-- Triggers automatically mirroring Phase 4-6 governance events into admin_audit_logs cleanly.
create or replace function public.mirror_role_audit_to_admin_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.record_admin_audit(
    new.action,
    'role_assignments',
    coalesce(new.target_user_id::text, 'unknown'),
    coalesce(nullif(trim(new.notes), ''), new.action),
    jsonb_build_object(
      'previous_value', coalesce(new.previous_value, ''),
      'new_value', coalesce(new.new_value, '')
    )
  );
  return new;
end;
$$;

drop trigger if exists trg_mirror_role_audit on public.role_audit_log;
create trigger trg_mirror_role_audit
after insert on public.role_audit_log
for each row execute function public.mirror_role_audit_to_admin_log();

create or replace function public.mirror_moderation_to_admin_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.record_admin_audit(
    'moderation_' || new.action,
    new.target_type,
    new.target_id::text,
    coalesce(nullif(trim(new.notes), ''), 'Community moderation action applied'),
    jsonb_build_object('action', new.action)
  );
  return new;
end;
$$;

drop trigger if exists trg_mirror_moderation_audit on public.moderation_actions;
create trigger trg_mirror_moderation_audit
after insert on public.moderation_actions
for each row execute function public.mirror_moderation_to_admin_log();

create or replace function public.mirror_impact_verify_to_admin_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.record_admin_audit(
    'impact_' || new.decision,
    'campaign_impact_records',
    new.impact_record_id::text,
    coalesce(nullif(trim(new.verification_notes), ''), 'Campaign impact verification decision'),
    jsonb_build_object('decision', new.decision)
  );
  return new;
end;
$$;

drop trigger if exists trg_mirror_impact_verify_audit on public.impact_verifications;
create trigger trg_mirror_impact_verify_audit
after insert on public.impact_verifications
for each row execute function public.mirror_impact_verify_to_admin_log();

create or replace function public.mirror_report_history_to_admin_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.action_type = 'created' then
    return new;
  end if;
  -- Strictly omit report narratives, titles, contacts, and internal note bodies from audit summaries.
  perform public.record_admin_audit(
    'report_' || new.action_type,
    'anonymous_reports',
    new.report_id::text,
    'Anonymous report case updated',
    jsonb_build_object(
      'action_type', new.action_type,
      'next_status', case when new.action_type = 'status_updated' then coalesce(new.new_value, '') else '' end
    )
  );
  return new;
end;
$$;

drop trigger if exists trg_mirror_report_history_audit on public.report_assignment_history;
create trigger trg_mirror_report_history_audit
after insert on public.report_assignment_history
for each row execute function public.mirror_report_history_to_admin_log();

-- 6. Guarded Phase 7 Governance RPCs.

-- Updates user account status (suspend/reactivate/deactivate) and Super-Admin child-protection clearance.
create or replace function public.admin_update_user_governance(
  p_target_user_id uuid,
  p_account_status public.account_status default null,
  p_can_handle_child_protection boolean default null,
  p_reason text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_actor_role public.platform_role;
  v_target_role public.platform_role;
  v_prev_status public.account_status;
  v_prev_cp boolean;
begin
  v_actor_role := public.get_current_platform_role();
  if v_actor_role not in ('administrator', 'super_admin') then
    raise exception 'Insufficient permissions to manage user accounts.';
  end if;

  select ra.role, up.account_status, up.can_handle_child_protection
  into v_target_role, v_prev_status, v_prev_cp
  from public.user_profiles up
  join public.role_assignments ra on ra.user_id = up.id
  where up.id = p_target_user_id;

  if v_target_role is null then
    raise exception 'Target user account not found.';
  end if;

  if p_account_status is not null and p_account_status is distinct from v_prev_status then
    if p_target_user_id = auth.uid() then
      raise exception 'Administrators cannot suspend or deactivate their own account.';
    end if;

    if v_actor_role <> 'super_admin' and v_target_role in ('super_admin', 'administrator') then
      raise exception 'Only a Super Admin may alter administrator account statuses.';
    end if;

    update public.user_profiles
    set account_status = p_account_status
    where id = p_target_user_id;

    perform public.record_admin_audit(
      'user_account_status_updated',
      'user_profiles',
      p_target_user_id::text,
      coalesce(nullif(trim(p_reason), ''), 'Account status updated'),
      jsonb_build_object(
        'previous_status', v_prev_status::text,
        'next_status', p_account_status::text
      )
    );
  end if;

  if p_can_handle_child_protection is not null and p_can_handle_child_protection is distinct from v_prev_cp then
    if v_actor_role <> 'super_admin' then
      raise exception 'Only a Super Admin may modify child-protection handling clearance.';
    end if;

    update public.user_profiles
    set can_handle_child_protection = p_can_handle_child_protection
    where id = p_target_user_id;

    perform public.record_admin_audit(
      'child_protection_clearance_updated',
      'user_profiles',
      p_target_user_id::text,
      coalesce(nullif(trim(p_reason), ''), 'Child-protection clearance updated'),
      jsonb_build_object(
        'previous_clearance', v_prev_cp,
        'next_clearance', p_can_handle_child_protection
      )
    );
  end if;
end;
$$;

-- Approves, rejects, suspends, reinstates, or edits organization profiles with full audit logging.
create or replace function public.admin_manage_organization(
  p_org_id uuid,
  p_action text,
  p_reason text default null,
  p_name text default null,
  p_province text default null,
  p_district text default null,
  p_contact_email text default null,
  p_website_url text default null,
  p_mission_summary text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_org public.organization_profiles%rowtype;
  v_owner_role public.platform_role;
begin
  if not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Insufficient permissions to manage organizations.';
  end if;

  if p_action not in ('approve', 'reject', 'suspend', 'reinstate', 'update_profile') then
    raise exception 'Unsupported organization governance action.';
  end if;

  select * into v_org from public.organization_profiles where id = p_org_id;
  if v_org.id is null then
    raise exception 'Organization profile not found.';
  end if;

  select role into v_owner_role from public.role_assignments where user_id = v_org.owner_user_id;

  if p_action in ('approve', 'reinstate') then
    update public.organization_profiles
    set
      verification_status = 'approved',
      is_suspended = false,
      suspended_at = null,
      suspended_by = null,
      suspension_reason = null,
      verified_at = coalesce(verified_at, timezone('utc', now())),
      verified_by = auth.uid()
    where id = p_org_id;

    if v_owner_role = 'registered_citizen' then
      update public.role_assignments
      set role = 'verified_organization',
          assigned_by = auth.uid(),
          reason = left(coalesce(nullif(trim(p_reason), ''), 'Organization verified or reinstated'), 400)
      where user_id = v_org.owner_user_id;
    end if;

    perform public.record_admin_audit(
      'organization_' || p_action,
      'organization_profiles',
      p_org_id::text,
      coalesce(nullif(trim(p_reason), ''), 'Organization verified/reinstated'),
      jsonb_build_object('organization_name', v_org.name)
    );

  elsif p_action = 'reject' then
    update public.organization_profiles
    set
      verification_status = 'rejected',
      is_suspended = false,
      verified_at = null,
      verified_by = null
    where id = p_org_id;

    perform public.record_admin_audit(
      'organization_rejected',
      'organization_profiles',
      p_org_id::text,
      coalesce(nullif(trim(p_reason), ''), 'Organization verification rejected'),
      jsonb_build_object('organization_name', v_org.name)
    );

  elsif p_action = 'suspend' then
    update public.organization_profiles
    set
      is_suspended = true,
      suspended_at = timezone('utc', now()),
      suspended_by = auth.uid(),
      suspension_reason = left(coalesce(nullif(trim(p_reason), ''), 'Suspended by administrator'), 500)
    where id = p_org_id;

    if v_owner_role = 'verified_organization' then
      update public.role_assignments
      set role = 'registered_citizen',
          assigned_by = auth.uid(),
          reason = left(coalesce(nullif(trim(p_reason), ''), 'Organization verification suspended'), 400)
      where user_id = v_org.owner_user_id;
    end if;

    perform public.record_admin_audit(
      'organization_suspended',
      'organization_profiles',
      p_org_id::text,
      coalesce(nullif(trim(p_reason), ''), 'Organization verification suspended'),
      jsonb_build_object('organization_name', v_org.name)
    );

  elsif p_action = 'update_profile' then
    update public.organization_profiles
    set
      name = coalesce(nullif(trim(p_name), ''), name),
      province = coalesce(nullif(trim(p_province), ''), province),
      district = coalesce(nullif(trim(p_district), ''), district),
      contact_email = coalesce(nullif(trim(p_contact_email), ''), contact_email),
      website_url = case when p_website_url is null then website_url else nullif(trim(p_website_url), '') end,
      mission_summary = coalesce(nullif(trim(p_mission_summary), ''), mission_summary)
    where id = p_org_id;

    perform public.record_admin_audit(
      'organization_profile_updated',
      'organization_profiles',
      p_org_id::text,
      coalesce(nullif(trim(p_reason), ''), 'Organization profile updated by administrator'),
      jsonb_build_object('organization_name', coalesce(nullif(trim(p_name), ''), v_org.name))
    );
  end if;
end;
$$;

-- Super-Admin-only non-secret platform setting mutation RPC.
create or replace function public.admin_update_platform_setting(
  p_key text,
  p_value jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_platform_role(array['super_admin']::public.platform_role[]) then
    raise exception 'Only a Super Admin may modify platform configuration.';
  end if;

  if p_key not in (
    'allow_registrations',
    'allow_community_discussions',
    'require_discussion_moderation',
    'show_impact_estimated_reach',
    'maintenance_banner_enabled',
    'platform_notice_en',
    'platform_notice_ne'
  ) then
    raise exception 'Invalid platform setting key.';
  end if;

  update public.platform_settings
  set
    value_json = coalesce(p_value, 'null'::jsonb),
    updated_by = auth.uid()
  where key = p_key;

  perform public.record_admin_audit(
    'platform_setting_updated',
    'platform_settings',
    p_key,
    'Platform setting updated: ' || p_key,
    jsonb_build_object('key', p_key, 'value', p_value)
  );
end;
$$;

-- Server-derived aggregate platform metrics rollup (zero raw PII or private report text).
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
begin
  v_role := public.get_current_platform_role();
  if v_role not in ('super_admin', 'administrator', 'moderator', 'content_creator') then
    raise exception 'Insufficient permissions to read administrative metrics.';
  end if;

  v_cp_allowed := public.can_access_sensitive_child_reports();

  return jsonb_build_object(
    'totalUsers', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.user_profiles) else 0 end,
    'suspendedUsers', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.user_profiles where account_status = 'suspended') else 0 end,
    'pendingVerifications', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.organization_verification_requests where status in ('pending', 'under_review')) else 0 end,
    'verifiedOrganizations', (select count(*) from public.organization_profiles where verification_status = 'approved' and is_suspended = false),
    'publishedArticles', (select count(*) from public.articles where status = 'published'),
    'draftArticles', (select count(*) from public.articles where status in ('draft', 'review')),
    'publishedPosters', (select count(*) from public.educational_posters where status = 'published'),
    'activeCampaigns', (select count(*) from public.campaigns where status in ('active', 'upcoming')),
    'pendingImpactVerifications', case when v_role in ('super_admin', 'administrator') then (select count(*) from public.campaign_impact_records where verification_status = 'pending') else 0 end,
    'openDiscussionReports', case when v_role in ('super_admin', 'administrator', 'moderator') then (select count(*) from public.discussion_reports where status = 'open') else 0 end,
    'openAnonymousReports', case
      when v_role not in ('super_admin', 'administrator') then 0
      when v_cp_allowed then (select count(*) from public.anonymous_reports where status in ('submitted', 'under_review', 'in_progress'))
      else (select count(*) from public.anonymous_reports where not is_sensitive_child_protection and status in ('submitted', 'under_review', 'in_progress'))
    end
  );
end;
$$;

revoke all on function public.admin_update_user_governance(uuid, public.account_status, boolean, text) from public;
grant execute on function public.admin_update_user_governance(uuid, public.account_status, boolean, text) to authenticated;

revoke all on function public.admin_manage_organization(uuid, text, text, text, text, text, text, text, text) from public;
grant execute on function public.admin_manage_organization(uuid, text, text, text, text, text, text, text, text) to authenticated;

revoke all on function public.admin_update_platform_setting(text, jsonb) from public;
grant execute on function public.admin_update_platform_setting(text, jsonb) to authenticated;

revoke all on function public.admin_get_overview_metrics() from public;
grant execute on function public.admin_get_overview_metrics() to authenticated;
