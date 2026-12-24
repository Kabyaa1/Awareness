-- Phase 5 database schema: Community discussions, comments, moderation, and restricted anonymous reporting.
-- Preserves all Phase 3 & Phase 4 tables and adds strict separation between public discussions and private reports.

-- Report lifecycle statuses managed exclusively by authorized staff/admins.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'report_status') then
    create type public.report_status as enum (
      'submitted',
      'under_review',
      'in_progress',
      'resolved',
      'closed',
      'rejected'
    );
  end if;
end
$$;

-- Specialized handler flag protecting sensitive child-protection reports from ordinary moderators.
alter table public.user_profiles
  add column if not exists can_handle_child_protection boolean not null default false;

-- Harden Phase 4 privileged-field trigger so only Super Admins can toggle specialized child-protection access.
create or replace function public.protect_profile_privileged_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_is_admin boolean;
  caller_is_super_admin boolean;
begin
  caller_is_admin := public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]);
  caller_is_super_admin := public.has_platform_role(array['super_admin']::public.platform_role[]);

  if not caller_is_admin and auth.uid() is not null then
    if new.role is distinct from old.role then
      raise exception 'Users cannot modify their own role assignment.';
    end if;
    if new.account_status is distinct from old.account_status then
      raise exception 'Users cannot modify their own account status.';
    end if;
    if new.email_verified is distinct from old.email_verified then
      raise exception 'Users cannot modify email verification status.';
    end if;
  end if;

  if not caller_is_super_admin and auth.uid() is not null then
    if new.can_handle_child_protection is distinct from old.can_handle_child_protection then
      raise exception 'Only a Super Admin may grant specialized child-protection access.';
    end if;
  end if;

  return new;
end;
$$;

-- Helper verifying whether the active caller is explicitly authorized for child-protection reports.
create or replace function public.can_access_sensitive_child_reports()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select (
    public.has_platform_role(array['super_admin']::public.platform_role[])
    or (
      public.has_platform_role(array['administrator', 'moderator']::public.platform_role[])
      and exists (
        select 1 from public.user_profiles up
        where up.id = auth.uid()
          and up.account_status = 'active'
          and up.can_handle_child_protection = true
      )
    )
  );
$$;

-- =====================================================================
-- A. COMMUNITY DISCUSSION SYSTEM
-- =====================================================================

create table if not exists public.discussions (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.awareness_categories (id) on delete restrict,
  author_id uuid not null references public.user_profiles (id) on delete cascade,
  title text not null check (char_length(trim(title)) between 5 and 200),
  body text not null check (char_length(trim(body)) between 15 and 5000),
  moderation_status text not null default 'published' check (moderation_status in ('published', 'hidden', 'removed')),
  is_locked boolean not null default false,
  comment_count integer not null default 0 check (comment_count >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_discussions_updated_at
before update on public.discussions
for each row execute function public.set_updated_at();

create index if not exists idx_discussions_status_recent
  on public.discussions (moderation_status, created_at desc);
create index if not exists idx_discussions_status_popular
  on public.discussions (moderation_status, comment_count desc, updated_at desc);
create index if not exists idx_discussions_category_status
  on public.discussions (category_id, moderation_status);

create table if not exists public.discussion_comments (
  id uuid primary key default gen_random_uuid(),
  discussion_id uuid not null references public.discussions (id) on delete cascade,
  parent_comment_id uuid references public.discussion_comments (id) on delete cascade,
  author_id uuid not null references public.user_profiles (id) on delete cascade,
  body text not null check (char_length(trim(body)) between 2 and 2000),
  moderation_status text not null default 'published' check (moderation_status in ('published', 'hidden', 'removed')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_discussion_comments_updated_at
before update on public.discussion_comments
for each row execute function public.set_updated_at();

create index if not exists idx_discussion_comments_thread
  on public.discussion_comments (discussion_id, moderation_status, created_at asc);

-- Keep discussion comment_count synchronized with published comments cleanly.
create or replace function public.sync_discussion_comment_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_discussion uuid;
begin
  target_discussion := coalesce(new.discussion_id, old.discussion_id);
  update public.discussions
  set comment_count = (
    select count(*)
    from public.discussion_comments c
    where c.discussion_id = target_discussion
      and c.moderation_status = 'published'
  )
  where id = target_discussion;
  return null;
end;
$$;

create trigger trg_sync_discussion_comment_count
after insert or update of moderation_status or delete on public.discussion_comments
for each row execute function public.sync_discussion_comment_count();

-- Prevent regular authors from altering moderation_status or lock state on their own threads/comments.
create or replace function public.protect_discussion_moderation_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[]) then
    if new.moderation_status is distinct from old.moderation_status then
      raise exception 'Only moderators may update moderation status.';
    end if;
    if tg_table_name = 'discussions' and new.is_locked is distinct from old.is_locked then
      raise exception 'Only moderators may lock or unlock discussions.';
    end if;
  end if;
  return new;
end;
$$;

create trigger trg_protect_discussion_fields
before update on public.discussions
for each row execute function public.protect_discussion_moderation_fields();

create trigger trg_protect_comment_fields
before update on public.discussion_comments
for each row execute function public.protect_discussion_moderation_fields();

-- Community content reports filed by signed-in members against discussions or comments.
create table if not exists public.discussion_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.user_profiles (id) on delete cascade,
  target_type text not null check (target_type in ('discussion', 'comment')),
  target_id uuid not null,
  reason text not null check (char_length(trim(reason)) between 5 and 500),
  status text not null default 'open' check (status in ('open', 'reviewed', 'dismissed', 'actioned')),
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  unique (reporter_id, target_type, target_id)
);

create index if not exists idx_discussion_reports_status
  on public.discussion_reports (status, created_at desc);

-- Immutable moderation audit log.
create table if not exists public.moderation_actions (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users (id) on delete set null,
  target_type text not null check (target_type in ('discussion', 'comment', 'report')),
  target_id uuid not null,
  action text not null check (action in ('hide', 'unhide', 'remove', 'lock', 'unlock', 'dismiss_report', 'action_report')),
  notes text check (notes is null or char_length(notes) <= 500),
  created_at timestamptz not null default timezone('utc', now())
);

-- Guarded moderation RPC restricting hide/remove/lock actions strictly to moderators and administrators.
create or replace function public.apply_discussion_moderation(
  p_target_type text,
  p_target_id uuid,
  p_action text,
  p_notes text default null,
  p_report_id uuid default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Insufficient permissions to moderate community content.';
  end if;

  if p_target_type = 'discussion' then
    if p_action = 'hide' then
      update public.discussions set moderation_status = 'hidden' where id = p_target_id;
    elsif p_action = 'unhide' then
      update public.discussions set moderation_status = 'published' where id = p_target_id;
    elsif p_action = 'remove' then
      update public.discussions set moderation_status = 'removed' where id = p_target_id;
    elsif p_action = 'lock' then
      update public.discussions set is_locked = true where id = p_target_id;
    elsif p_action = 'unlock' then
      update public.discussions set is_locked = false where id = p_target_id;
    end if;
  elsif p_target_type = 'comment' then
    if p_action = 'hide' then
      update public.discussion_comments set moderation_status = 'hidden' where id = p_target_id;
    elsif p_action = 'unhide' then
      update public.discussion_comments set moderation_status = 'published' where id = p_target_id;
    elsif p_action = 'remove' then
      update public.discussion_comments set moderation_status = 'removed' where id = p_target_id;
    end if;
  end if;

  if p_report_id is not null then
    update public.discussion_reports
    set
      status = case when p_action = 'dismiss_report' then 'dismissed' else 'actioned' end,
      reviewed_by = auth.uid(),
      reviewed_at = timezone('utc', now())
    where id = p_report_id;
  end if;

  insert into public.moderation_actions (actor_id, target_type, target_id, action, notes)
  values (
    auth.uid(),
    p_target_type,
    p_target_id,
    p_action,
    left(coalesce(p_notes, ''), 500)
  );
end;
$$;

-- =====================================================================
-- B. ANONYMOUS REPORTING & ADMINISTRATIVE CASE MANAGEMENT
-- =====================================================================

create table if not exists public.report_categories (
  slug text primary key check (slug ~ '^[a-z0-9_]+$'),
  label_en text not null,
  label_ne text not null,
  is_sensitive boolean not null default false,
  sort_order smallint not null default 0
);

insert into public.report_categories (slug, label_en, label_ne, is_sensitive, sort_order)
values
  ('education_issues', 'Education-related issues', 'शिक्षासम्बन्धी समस्या', false, 1),
  ('womens_rights', 'Women''s rights violations', 'महिला अधिकार उल्लङ्घन', false, 2),
  ('child_protection', 'Child protection concerns', 'बाल संरक्षणसम्बन्धी चासो', true, 3),
  ('environment_issues', 'Environmental issues', 'वातावरणीय समस्या', false, 4),
  ('civic_public_service', 'Civic and public-service concerns', 'नागरिक तथा सार्वजनिक सेवा चासो', false, 5),
  ('other_social', 'Other relevant social issues', 'अन्य सामाजिक विषय', false, 6)
on conflict (slug) do nothing;

-- Private incident reports created strictly via validated server-side submissions (never open browser inserts).
create table if not exists public.anonymous_reports (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique check (reference_code ~ '^NSAP-[A-Z0-9]{6}-[A-Z0-9]{4}$'),
  category_slug text not null references public.report_categories (slug) on delete restrict,
  title text not null check (char_length(trim(title)) between 5 and 200),
  description text not null check (char_length(trim(description)) between 20 and 5000),
  general_location text check (general_location is null or char_length(trim(general_location)) <= 160),
  incident_date date,
  optional_contact text check (optional_contact is null or char_length(trim(optional_contact)) <= 200),
  status public.report_status not null default 'submitted',
  assigned_to uuid references public.user_profiles (id) on delete set null,
  is_sensitive_child_protection boolean generated always as (category_slug = 'child_protection') stored,
  submission_fingerprint text,
  retention_expires_at timestamptz not null default (timezone('utc', now()) + interval '365 days'),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_anonymous_reports_updated_at
before update on public.anonymous_reports
for each row execute function public.set_updated_at();

create index if not exists idx_anonymous_reports_status_cat
  on public.anonymous_reports (status, category_slug, created_at desc);
create index if not exists idx_anonymous_reports_fingerprint
  on public.anonymous_reports (submission_fingerprint, created_at desc);

create table if not exists public.report_attachments (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.anonymous_reports (id) on delete cascade,
  storage_path text not null,
  original_filename text not null,
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'application/pdf')),
  file_size_bytes integer not null check (file_size_bytes > 0 and file_size_bytes <= 5242880),
  created_at timestamptz not null default timezone('utc', now())
);

-- Separate private internal notes table completely isolated from public schemas and visitor queries.
create table if not exists public.report_internal_notes (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.anonymous_reports (id) on delete cascade,
  author_id uuid references auth.users (id) on delete set null,
  note text not null check (char_length(trim(note)) between 2 and 2000),
  created_at timestamptz not null default timezone('utc', now())
);

-- Immutable administrative action & assignment history for each private report.
create table if not exists public.report_assignment_history (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.anonymous_reports (id) on delete cascade,
  actor_id uuid references auth.users (id) on delete set null,
  action_type text not null check (action_type in ('created', 'status_updated', 'assigned', 'note_added')),
  previous_value text,
  new_value text,
  details text check (details is null or char_length(details) <= 500),
  created_at timestamptz not null default timezone('utc', now())
);

-- Guarded admin RPC for updating status, assigning authorized staff, and appending internal notes atomically.
create or replace function public.manage_anonymous_report(
  p_report_id uuid,
  p_next_status public.report_status default null,
  p_assign_to uuid default null,
  p_internal_note text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  rep_row public.anonymous_reports%rowtype;
begin
  select * into rep_row
  from public.anonymous_reports
  where id = p_report_id;

  if rep_row.id is null then
    raise exception 'Report not found.';
  end if;

  if rep_row.is_sensitive_child_protection then
    if not public.can_access_sensitive_child_reports() then
      raise exception 'Specialized authorization required for child-protection reports.';
    end if;
  elsif not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Administrator authorization required to manage reports.';
  end if;

  if p_next_status is not null and p_next_status is distinct from rep_row.status then
    update public.anonymous_reports
    set status = p_next_status
    where id = p_report_id;

    insert into public.report_assignment_history (report_id, actor_id, action_type, previous_value, new_value)
    values (p_report_id, auth.uid(), 'status_updated', rep_row.status::text, p_next_status::text);
  end if;

  if p_assign_to is not null and p_assign_to is distinct from rep_row.assigned_to then
    update public.anonymous_reports
    set assigned_to = p_assign_to
    where id = p_report_id;

    insert into public.report_assignment_history (report_id, actor_id, action_type, previous_value, new_value)
    values (p_report_id, auth.uid(), 'assigned', coalesce(rep_row.assigned_to::text, ''), p_assign_to::text);
  end if;

  if p_internal_note is not null and char_length(trim(p_internal_note)) >= 2 then
    insert into public.report_internal_notes (report_id, author_id, note)
    values (p_report_id, auth.uid(), left(trim(p_internal_note), 2000));

    insert into public.report_assignment_history (report_id, actor_id, action_type, details)
    values (p_report_id, auth.uid(), 'note_added', 'Internal review note added');
  end if;
end;
$$;

-- =====================================================================
-- C. STRICT ROW LEVEL SECURITY
-- =====================================================================

alter table public.discussions enable row level security;
alter table public.discussion_comments enable row level security;
alter table public.discussion_reports enable row level security;
alter table public.moderation_actions enable row level security;
alter table public.report_categories enable row level security;
alter table public.anonymous_reports enable row level security;
alter table public.report_attachments enable row level security;
alter table public.report_internal_notes enable row level security;
alter table public.report_assignment_history enable row level security;

-- Discussions & comments: published publicly readable; owners edit/delete own published rows; moderators see/act on all.
create policy "discussions_select_public_or_mod"
  on public.discussions for select
  using (
    moderation_status = 'published'
    or author_id = auth.uid()
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "discussions_insert_authenticated"
  on public.discussions for insert
  with check (
    author_id = auth.uid()
    and moderation_status = 'published'
    and is_locked = false
    and exists (
      select 1 from public.user_profiles up
      where up.id = auth.uid() and up.account_status = 'active'
    )
  );

create policy "discussions_update_owner_or_mod"
  on public.discussions for update
  using (
    (author_id = auth.uid() and moderation_status = 'published' and not is_locked)
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  )
  with check (
    (author_id = auth.uid() and moderation_status = 'published' and not is_locked)
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "discussions_delete_owner_or_mod"
  on public.discussions for delete
  using (
    (author_id = auth.uid() and moderation_status = 'published')
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "comments_select_public_or_mod"
  on public.discussion_comments for select
  using (
    (
      moderation_status = 'published'
      and exists (
        select 1 from public.discussions d
        where d.id = discussion_id and d.moderation_status = 'published'
      )
    )
    or author_id = auth.uid()
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "comments_insert_authenticated"
  on public.discussion_comments for insert
  with check (
    author_id = auth.uid()
    and moderation_status = 'published'
    and exists (
      select 1 from public.discussions d
      where d.id = discussion_id and d.moderation_status = 'published' and not d.is_locked
    )
  );

create policy "comments_update_owner_or_mod"
  on public.discussion_comments for update
  using (
    (author_id = auth.uid() and moderation_status = 'published')
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  )
  with check (
    (author_id = auth.uid() and moderation_status = 'published')
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "comments_delete_owner_or_mod"
  on public.discussion_comments for delete
  using (
    (author_id = auth.uid() and moderation_status = 'published')
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "discussion_reports_select_own_or_mod"
  on public.discussion_reports for select
  using (
    reporter_id = auth.uid()
    or public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[])
  );

create policy "discussion_reports_insert_authenticated"
  on public.discussion_reports for insert
  with check (
    reporter_id = auth.uid()
    and status = 'open'
  );

create policy "moderation_actions_select_mods"
  on public.moderation_actions for select
  using (public.has_platform_role(array['moderator', 'administrator', 'super_admin']::public.platform_role[]));

-- Report categories are safe metadata for the public reporting selector.
create policy "report_categories_select_public"
  on public.report_categories for select using (true);

-- Anonymous reports: ZERO public/browser INSERT or SELECT policies; only authorized handlers read!
create policy "anonymous_reports_select_authorized"
  on public.anonymous_reports for select
  using (
    (
      not is_sensitive_child_protection
      and public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    )
    or (
      is_sensitive_child_protection
      and public.can_access_sensitive_child_reports()
    )
  );

create policy "report_attachments_select_authorized"
  on public.report_attachments for select
  using (
    exists (
      select 1 from public.anonymous_reports r
      where r.id = report_id
        and (
          (not r.is_sensitive_child_protection and public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
          or (r.is_sensitive_child_protection and public.can_access_sensitive_child_reports())
        )
    )
  );

create policy "report_internal_notes_select_authorized"
  on public.report_internal_notes for select
  using (
    exists (
      select 1 from public.anonymous_reports r
      where r.id = report_id
        and (
          (not r.is_sensitive_child_protection and public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
          or (r.is_sensitive_child_protection and public.can_access_sensitive_child_reports())
        )
    )
  );

create policy "report_assignment_history_select_authorized"
  on public.report_assignment_history for select
  using (
    exists (
      select 1 from public.anonymous_reports r
      where r.id = report_id
        and (
          (not r.is_sensitive_child_protection and public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
          or (r.is_sensitive_child_protection and public.can_access_sensitive_child_reports())
        )
    )
  );

-- Restrict execution of privileged RPCs exclusively to authenticated callers.
revoke all on function public.apply_discussion_moderation(text, uuid, text, text, uuid) from public;
grant execute on function public.apply_discussion_moderation(text, uuid, text, text, uuid) to authenticated;

revoke all on function public.manage_anonymous_report(uuid, public.report_status, uuid, text) from public;
grant execute on function public.manage_anonymous_report(uuid, public.report_status, uuid, text) to authenticated;
