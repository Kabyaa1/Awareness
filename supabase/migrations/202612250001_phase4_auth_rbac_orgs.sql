-- Phase 4 database migration: Authentication profiles, RBAC roles, organization verification, and audit logging.
-- Strictly additive migration preserving all Phase 3 content tables and RLS policies.

-- Six authenticated platform roles (general visitors require no account).
do $$
begin
  if not exists (select 1 from pg_type where typname = 'platform_role') then
    create type public.platform_role as enum (
      'super_admin',
      'administrator',
      'content_creator',
      'moderator',
      'verified_organization',
      'registered_citizen'
    );
  end if;
end
$$;

-- Account lifecycle status flags managed strictly by authorized server processes/admins.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'account_status') then
    create type public.account_status as enum (
      'active',
      'pending_verification',
      'suspended',
      'deactivated'
    );
  end if;
end
$$;

-- Organization verification review states (never automatically approved at registration).
do $$
begin
  if not exists (select 1 from pg_type where typname = 'verification_status') then
    create type public.verification_status as enum (
      'pending',
      'under_review',
      'approved',
      'rejected'
    );
  end if;
end
$$;

-- Extend existing minimal user_profiles table with Phase 4 profile fields without storing passwords.
alter table public.user_profiles
  add column if not exists avatar_path text,
  add column if not exists account_status public.account_status not null default 'active',
  add column if not exists email_verified boolean not null default false,
  add column if not exists last_sign_in_at timestamptz;

-- Authoritative role assignments table separated from editable profile fields to block self-escalation.
create table if not exists public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  role public.platform_role not null default 'registered_citizen',
  assigned_by uuid references auth.users (id) on delete set null,
  reason text check (reason is null or char_length(reason) <= 400),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_role_assignments_updated_at
before update on public.role_assignments
for each row execute function public.set_updated_at();

create index if not exists idx_role_assignments_role
  on public.role_assignments (role);

-- Organization profiles belonging strictly to one registered owner account.
create table if not exists public.organization_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null unique references public.user_profiles (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 2 and 160),
  registration_number text not null check (char_length(trim(registration_number)) between 2 and 80),
  province text not null check (char_length(trim(province)) between 2 and 80),
  district text not null check (char_length(trim(district)) between 2 and 80),
  contact_email text not null check (position('@' in contact_email) > 1),
  website_url text check (website_url is null or website_url ~ '^https://'),
  mission_summary text not null check (char_length(trim(mission_summary)) between 10 and 1000),
  verification_status public.verification_status not null default 'pending',
  verified_at timestamptz,
  verified_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_organization_profiles_updated_at
before update on public.organization_profiles
for each row execute function public.set_updated_at();

create index if not exists idx_org_profiles_status
  on public.organization_profiles (verification_status);

-- Verification request records requiring explicit administrator review and approval.
create table if not exists public.organization_verification_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organization_profiles (id) on delete cascade,
  submitted_by uuid not null references public.user_profiles (id) on delete cascade,
  status public.verification_status not null default 'pending',
  submitted_notes text check (submitted_notes is null or char_length(submitted_notes) <= 1000),
  evidence_path text,
  reviewed_by uuid references auth.users (id) on delete set null,
  review_notes text check (review_notes is null or char_length(review_notes) <= 1000),
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_org_verification_requests_updated_at
before update on public.organization_verification_requests
for each row execute function public.set_updated_at();

create index if not exists idx_org_verifications_status
  on public.organization_verification_requests (status, created_at desc);

-- Append-only audit log recording privileged role changes and verification decisions.
create table if not exists public.role_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users (id) on delete set null,
  target_user_id uuid references auth.users (id) on delete set null,
  action text not null check (char_length(trim(action)) between 2 and 80),
  previous_value text,
  new_value text,
  notes text check (notes is null or char_length(notes) <= 500),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_role_audit_log_created
  on public.role_audit_log (created_at desc);

-- Returns the authenticated caller's authoritative platform role from the database server.
create or replace function public.get_current_platform_role()
returns public.platform_role
language sql
stable
security definer
set search_path = public
as $$
  select ra.role
  from public.role_assignments ra
  join public.user_profiles up on up.id = ra.user_id
  where ra.user_id = auth.uid()
    and up.account_status = 'active'
  limit 1;
$$;

-- Checks whether the active authenticated caller holds any of the allowed platform roles.
create or replace function public.has_platform_role(allowed_roles public.platform_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.role_assignments ra
    join public.user_profiles up on up.id = ra.user_id
    where ra.user_id = auth.uid()
      and up.account_status = 'active'
      and ra.role = any (allowed_roles)
  );
$$;

-- Keeps Phase 3 user_profiles.role aligned whenever authoritative role_assignments change.
create or replace function public.sync_profile_role_from_assignment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  mapped_role public.app_role;
begin
  mapped_role := case new.role
    when 'super_admin' then 'administrator'::public.app_role
    when 'administrator' then 'administrator'::public.app_role
    when 'content_creator' then 'editor'::public.app_role
    when 'moderator' then 'moderator'::public.app_role
    else 'citizen'::public.app_role
  end;

  update public.user_profiles
  set role = mapped_role
  where id = new.user_id;

  return new;
end;
$$;

create trigger trg_sync_profile_role
after insert or update of role on public.role_assignments
for each row execute function public.sync_profile_role_from_assignment();

-- Prevents self-escalation by blocking non-admins from modifying privileged profile columns.
create or replace function public.protect_profile_privileged_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_is_admin boolean;
begin
  caller_is_admin := public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]);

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

  return new;
end;
$$;

create trigger trg_protect_profile_privileged_fields
before update on public.user_profiles
for each row execute function public.protect_profile_privileged_fields();

-- Provisions new auth users strictly as registered_citizen, never trusting client metadata roles.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  safe_name text;
  safe_locale public.content_locale;
begin
  safe_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(coalesce(new.email, 'Member'), '@', 1));
  if char_length(safe_name) < 2 then
    safe_name := 'Member';
  end if;

  safe_locale := case
    when (new.raw_user_meta_data ->> 'preferred_locale') = 'ne' then 'ne'::public.content_locale
    else 'en'::public.content_locale
  end;

  insert into public.user_profiles (id, display_name, preferred_locale, role, account_status, email_verified)
  values (
    new.id,
    left(safe_name, 120),
    safe_locale,
    'citizen',
    'active',
    new.email_confirmed_at is not null
  )
  on conflict (id) do nothing;

  insert into public.role_assignments (user_id, role, reason)
  values (new.id, 'registered_citizen', 'Default role assigned on registration')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists trg_on_auth_user_created on auth.users;
create trigger trg_on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();

-- Synchronizes email verification state from auth.users safely onto public.user_profiles.
create or replace function public.handle_auth_user_updated()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.user_profiles
  set
    email_verified = (new.email_confirmed_at is not null),
    last_sign_in_at = new.last_sign_in_at
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists trg_on_auth_user_updated on auth.users;
create trigger trg_on_auth_user_updated
after update of email_confirmed_at, last_sign_in_at on auth.users
for each row execute function public.handle_auth_user_updated();

-- Guarded RPC allowing administrators or super admins to assign roles with strict escalation blocks.
create or replace function public.assign_user_role(
  target_user_id uuid,
  next_role public.platform_role,
  change_reason text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  actor_role public.platform_role;
  target_current_role public.platform_role;
begin
  actor_role := public.get_current_platform_role();
  if actor_role not in ('administrator', 'super_admin') then
    raise exception 'Insufficient permissions to assign roles.';
  end if;

  if target_user_id = auth.uid() then
    raise exception 'Administrators cannot modify their own role.';
  end if;

  select role into target_current_role
  from public.role_assignments
  where user_id = target_user_id;

  if target_current_role is null then
    raise exception 'Target user role assignment not found.';
  end if;

  if actor_role <> 'super_admin' and (
    target_current_role in ('super_admin', 'administrator')
    or next_role in ('super_admin', 'administrator')
  ) then
    raise exception 'Only a Super Admin may assign or modify administrator roles.';
  end if;

  update public.role_assignments
  set
    role = next_role,
    assigned_by = auth.uid(),
    reason = left(coalesce(change_reason, ''), 400)
  where user_id = target_user_id;

  insert into public.role_audit_log (actor_id, target_user_id, action, previous_value, new_value, notes)
  values (
    auth.uid(),
    target_user_id,
    'role_assignment_updated',
    target_current_role::text,
    next_role::text,
    left(coalesce(change_reason, ''), 500)
  );
end;
$$;

-- Guarded RPC letting administrators approve or reject organization verification requests atomically.
create or replace function public.review_organization_verification(
  request_id uuid,
  decision public.verification_status,
  notes text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  req_row record;
  owner_role public.platform_role;
begin
  if not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Insufficient permissions to review organization verification requests.';
  end if;

  if decision not in ('under_review', 'approved', 'rejected') then
    raise exception 'Invalid verification decision.';
  end if;

  select r.id, r.organization_id, o.owner_user_id
  into req_row
  from public.organization_verification_requests r
  join public.organization_profiles o on o.id = r.organization_id
  where r.id = request_id;

  if req_row.id is null then
    raise exception 'Verification request not found.';
  end if;

  update public.organization_verification_requests
  set
    status = decision,
    review_notes = left(coalesce(notes, ''), 1000),
    reviewed_by = auth.uid(),
    reviewed_at = timezone('utc', now())
  where id = request_id;

  update public.organization_profiles
  set
    verification_status = decision,
    verified_at = case when decision = 'approved' then timezone('utc', now()) else null end,
    verified_by = case when decision = 'approved' then auth.uid() else null end
  where id = req_row.organization_id;

  if decision = 'approved' then
    select role into owner_role
    from public.role_assignments
    where user_id = req_row.owner_user_id;

    if owner_role = 'registered_citizen' then
      update public.role_assignments
      set
        role = 'verified_organization',
        assigned_by = auth.uid(),
        reason = 'Organization verification approved'
      where user_id = req_row.owner_user_id;
    end if;
  end if;

  insert into public.role_audit_log (actor_id, target_user_id, action, previous_value, new_value, notes)
  values (
    auth.uid(),
    req_row.owner_user_id,
    'organization_verification_reviewed',
    req_row.organization_id::text,
    decision::text,
    left(coalesce(notes, ''), 500)
  );
end;
$$;

-- Enable Row Level Security on every Phase 4 table.
alter table public.role_assignments enable row level security;
alter table public.organization_profiles enable row level security;
alter table public.organization_verification_requests enable row level security;
alter table public.role_audit_log enable row level security;

-- Role assignments: users may read only their own role; mutations occur only via guarded RPCs/admins.
create policy "role_assignments_select_self_or_admin"
  on public.role_assignments for select
  using (
    user_id = auth.uid()
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  );

-- Organization profiles: strictly scoped to owner or administrators; status resets to pending on owner edit.
create policy "org_profiles_select_owner_or_admin"
  on public.organization_profiles for select
  using (
    owner_user_id = auth.uid()
    or verification_status = 'approved'
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  );

create policy "org_profiles_insert_owner_pending"
  on public.organization_profiles for insert
  with check (
    owner_user_id = auth.uid()
    and verification_status = 'pending'
    and verified_at is null
    and verified_by is null
  );

create policy "org_profiles_update_owner_restricted"
  on public.organization_profiles for update
  using (owner_user_id = auth.uid())
  with check (
    owner_user_id = auth.uid()
    and verification_status in ('pending', 'rejected')
    and verified_at is null
    and verified_by is null
  );

-- Verification requests: strictly scoped to submitter or administrators.
create policy "org_verifications_select_owner_or_admin"
  on public.organization_verification_requests for select
  using (
    submitted_by = auth.uid()
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  );

create policy "org_verifications_insert_owner_pending"
  on public.organization_verification_requests for insert
  with check (
    submitted_by = auth.uid()
    and status = 'pending'
    and reviewed_by is null
    and reviewed_at is null
    and exists (
      select 1 from public.organization_profiles o
      where o.id = organization_id
        and o.owner_user_id = auth.uid()
    )
  );

-- Audit log: strictly read-only for administrators and super admins.
create policy "role_audit_log_select_admins"
  on public.role_audit_log for select
  using (public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]));

-- Restrict direct execution of privileged RPC helpers to authenticated callers only.
revoke all on function public.assign_user_role(uuid, public.platform_role, text) from public;
grant execute on function public.assign_user_role(uuid, public.platform_role, text) to authenticated;

revoke all on function public.review_organization_verification(uuid, public.verification_status, text) from public;
grant execute on function public.review_organization_verification(uuid, public.verification_status, text) to authenticated;
