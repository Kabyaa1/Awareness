-- Phase 6 database schema: Integrated awareness campaigns, participation, activities, updates, and verified impact tracking.
-- Preserves all Phases 1-5 tables and enforces strict server-derived metrics, duplicate prevention, and verification RBAC.

do $$
begin
  if not exists (select 1 from pg_type where typname = 'campaign_status') then
    create type public.campaign_status as enum (
      'draft',
      'upcoming',
      'active',
      'completed',
      'cancelled'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'campaign_participation_status') then
    create type public.campaign_participation_status as enum (
      'registered',
      'withdrawn'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'impact_metric_tier') then
    create type public.impact_metric_tier as enum (
      'estimated_reach',
      'actual_recorded',
      'independently_verified'
    );
  end if;
end
$$;

-- Core campaigns table linked to the five awareness categories and optionally a verified organization.
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  category_id uuid not null references public.awareness_categories (id) on delete restrict,
  organization_id uuid references public.organization_profiles (id) on delete set null,
  created_by uuid not null references public.user_profiles (id) on delete restrict,
  cover_image_path text,
  start_date date not null,
  end_date date not null,
  location_province text not null check (char_length(trim(location_province)) between 2 and 120),
  location_district text check (location_district is null or char_length(trim(location_district)) <= 120),
  location_summary text check (location_summary is null or char_length(trim(location_summary)) <= 200),
  is_online boolean not null default false,
  status public.campaign_status not null default 'draft',
  participation_requires_verification boolean not null default false,
  max_participants integer check (max_participants is null or max_participants > 0),
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint chk_campaign_dates check (end_date >= start_date)
);

create trigger trg_campaigns_updated_at
before update on public.campaigns
for each row execute function public.set_updated_at();

create index if not exists idx_campaigns_status_dates
  on public.campaigns (status, start_date desc, end_date desc);
create index if not exists idx_campaigns_category_status
  on public.campaigns (category_id, status);
create index if not exists idx_campaigns_province_status
  on public.campaigns (location_province, status);

-- Ensure any linked organizing organization holds approved verification status.
create or replace function public.enforce_verified_campaign_organization()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  org_status public.verification_status;
begin
  if new.organization_id is not null then
    select verification_status into org_status
    from public.organization_profiles
    where id = new.organization_id;

    if org_status is distinct from 'approved' then
      raise exception 'Only verified organizations may be linked as campaign organizers.';
    end if;
  end if;

  if new.status in ('upcoming', 'active', 'completed') and new.published_at is null then
    new.published_at := timezone('utc', now());
  end if;

  return new;
end;
$$;

create trigger trg_enforce_verified_campaign_org
before insert or update on public.campaigns
for each row execute function public.enforce_verified_campaign_organization();

-- Bilingual campaign copy, objectives, and participation details.
create table if not exists public.campaign_translations (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  locale public.content_locale not null,
  title text not null check (char_length(trim(title)) between 4 and 200),
  description text not null check (char_length(trim(description)) between 20 and 5000),
  objectives text[] not null default array[]::text[],
  participation_info text not null check (char_length(trim(participation_info)) between 5 and 2000),
  cover_image_alt text,
  unique (campaign_id, locale)
);

-- Links supporting published educational articles and posters to a campaign.
create table if not exists public.campaign_resources (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  resource_type text not null check (resource_type in ('article', 'poster')),
  resource_id uuid not null,
  sort_order smallint not null default 0,
  unique (campaign_id, resource_type, resource_id)
);

-- Concrete planned and completed campaign activities.
create table if not exists public.campaign_activities (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  title_en text not null check (char_length(trim(title_en)) between 3 and 200),
  title_ne text not null check (char_length(trim(title_ne)) between 3 and 200),
  description_en text not null default '',
  description_ne text not null default '',
  activity_date date not null,
  location_text text not null default '',
  is_completed boolean not null default false,
  materials_distributed_count integer not null default 0 check (materials_distributed_count >= 0),
  verified_attendance_count integer not null default 0 check (verified_attendance_count >= 0),
  created_by uuid references public.user_profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_campaign_activities_updated_at
before update on public.campaign_activities
for each row execute function public.set_updated_at();

create index if not exists idx_campaign_activities_campaign
  on public.campaign_activities (campaign_id, activity_date asc);

-- Authoritative campaign progress updates visible to participants and the public.
create table if not exists public.campaign_updates (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  author_id uuid references public.user_profiles (id) on delete set null,
  title_en text not null check (char_length(trim(title_en)) between 3 and 200),
  title_ne text not null check (char_length(trim(title_ne)) between 3 and 200),
  body_en text not null check (char_length(trim(body_en)) between 10 and 3000),
  body_ne text not null check (char_length(trim(body_ne)) between 10 and 3000),
  published_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_campaign_updates_campaign
  on public.campaign_updates (campaign_id, published_at desc);

-- Strictly protected citizen campaign participation rows preventing duplicates per user and campaign.
create table if not exists public.campaign_participations (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  user_id uuid not null references public.user_profiles (id) on delete cascade,
  status public.campaign_participation_status not null default 'registered',
  attendance_verified boolean not null default false,
  verified_by uuid references auth.users (id) on delete set null,
  verified_at timestamptz,
  notes text check (notes is null or char_length(notes) <= 500),
  joined_at timestamptz not null default timezone('utc', now()),
  withdrawn_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (campaign_id, user_id)
);

create trigger trg_campaign_participations_updated_at
before update on public.campaign_participations
for each row execute function public.set_updated_at();

create index if not exists idx_campaign_participations_campaign_status
  on public.campaign_participations (campaign_id, status);
create index if not exists idx_campaign_participations_user
  on public.campaign_participations (user_id, joined_at desc);

-- Prevent citizens from marking their own attendance as verified on direct updates.
create or replace function public.protect_participation_verification()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    if new.attendance_verified is distinct from old.attendance_verified
      or new.verified_by is distinct from old.verified_by
      or new.verified_at is distinct from old.verified_at then
      raise exception 'Only authorized administrators or organizers may verify participation attendance.';
    end if;
  end if;
  return new;
end;
$$;

create trigger trg_protect_participation_verification
before update on public.campaign_participations
for each row execute function public.protect_participation_verification();

-- Recorded campaign impact measurements distinguishing estimated reach, actual records, and independent verification.
create table if not exists public.campaign_impact_records (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns (id) on delete cascade,
  metric_type text not null check (
    metric_type in (
      'materials_distributed',
      'verified_attendance',
      'organizational_contribution',
      'estimated_reach',
      'activity_milestone'
    )
  ),
  evidence_tier public.impact_metric_tier not null default 'actual_recorded',
  numeric_value integer not null check (numeric_value >= 0),
  unit_label_en text not null check (char_length(trim(unit_label_en)) between 2 and 80),
  unit_label_ne text not null check (char_length(trim(unit_label_ne)) between 2 and 80),
  source_summary text not null check (char_length(trim(source_summary)) between 5 and 400),
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected')),
  recorded_by uuid references public.user_profiles (id) on delete set null,
  recorded_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_campaign_impact_records_updated_at
before update on public.campaign_impact_records
for each row execute function public.set_updated_at();

create index if not exists idx_campaign_impact_records_campaign
  on public.campaign_impact_records (campaign_id, verification_status, evidence_tier);

-- Enforce verification honesty: estimated_reach cannot masquerade as independently verified; non-admins cannot self-verify.
create or replace function public.protect_impact_verification_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.metric_type = 'estimated_reach' and new.evidence_tier = 'independently_verified' then
    raise exception 'Estimated reach cannot be marked as independently verified.';
  end if;

  if not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    if tg_op = 'INSERT' and (new.verification_status <> 'pending' or new.evidence_tier = 'independently_verified') then
      raise exception 'Only administrators may issue independent impact verification.';
    end if;
    if tg_op = 'UPDATE' and (
      new.verification_status is distinct from old.verification_status
      or new.evidence_tier is distinct from old.evidence_tier
    ) then
      raise exception 'Only administrators may alter impact verification status.';
    end if;
  end if;

  return new;
end;
$$;

create trigger trg_protect_impact_verification
before insert or update on public.campaign_impact_records
for each row execute function public.protect_impact_verification_fields();

-- Immutable administrative impact verification audit trail.
create table if not exists public.impact_verifications (
  id uuid primary key default gen_random_uuid(),
  impact_record_id uuid not null references public.campaign_impact_records (id) on delete cascade,
  verifier_id uuid references auth.users (id) on delete set null,
  decision text not null check (decision in ('verified', 'rejected')),
  verification_notes text check (verification_notes is null or char_length(verification_notes) <= 500),
  verified_at timestamptz not null default timezone('utc', now())
);

-- =====================================================================
-- GUARDED PARTICIPATION, VERIFICATION & AGGREGATE METRIC RPCS
-- =====================================================================

-- Allows a signed-in active citizen to join an upcoming/active campaign without duplicates.
create or replace function public.join_campaign(
  p_campaign_id uuid,
  p_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid;
  v_campaign public.campaigns%rowtype;
  v_existing public.campaign_participations%rowtype;
  v_active_count integer;
  v_result_id uuid;
begin
  v_uid := auth.uid();
  if v_uid is null then
    raise exception 'Authentication required to join a campaign.';
  end if;

  select * into v_campaign from public.campaigns where id = p_campaign_id;
  if v_campaign.id is null or v_campaign.status not in ('upcoming', 'active') then
    raise exception 'This campaign is not open for registration.';
  end if;

  select * into v_existing
  from public.campaign_participations
  where campaign_id = p_campaign_id and user_id = v_uid;

  if v_existing.id is not null and v_existing.status = 'registered' then
    raise exception 'You are already registered for this campaign.';
  end if;

  if v_campaign.max_participants is not null then
    select count(*) into v_active_count
    from public.campaign_participations
    where campaign_id = p_campaign_id and status = 'registered';
    if v_active_count >= v_campaign.max_participants then
      raise exception 'Campaign participant capacity has been reached.';
    end if;
  end if;

  if v_existing.id is not null then
    update public.campaign_participations
    set
      status = 'registered',
      withdrawn_at = null,
      joined_at = timezone('utc', now()),
      notes = left(coalesce(nullif(trim(p_notes), ''), v_existing.notes), 500)
    where id = v_existing.id
    returning id into v_result_id;
  else
    insert into public.campaign_participations (campaign_id, user_id, status, notes)
    values (p_campaign_id, v_uid, 'registered', left(nullif(trim(p_notes), ''), 500))
    returning id into v_result_id;
  end if;

  return v_result_id;
end;
$$;

-- Allows a registered participant to cleanly withdraw their own participation.
create or replace function public.withdraw_campaign_participation(p_campaign_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid;
begin
  v_uid := auth.uid();
  if v_uid is null then
    raise exception 'Authentication required.';
  end if;

  update public.campaign_participations
  set
    status = 'withdrawn',
    withdrawn_at = timezone('utc', now())
  where campaign_id = p_campaign_id
    and user_id = v_uid
    and status = 'registered';

  if not found then
    raise exception 'No active campaign participation found to withdraw.';
  end if;
end;
$$;

-- Restricts independent verification of recorded impact metrics strictly to Administrators / Super Admins.
create or replace function public.verify_campaign_impact_record(
  p_impact_id uuid,
  p_decision text,
  p_notes text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Only administrators may verify impact metrics.';
  end if;

  if p_decision not in ('verified', 'rejected') then
    raise exception 'Invalid verification decision.';
  end if;

  update public.campaign_impact_records
  set
    verification_status = p_decision,
    evidence_tier = case
      when p_decision = 'verified' and metric_type <> 'estimated_reach' then 'independently_verified'::public.impact_metric_tier
      when p_decision = 'rejected' and evidence_tier = 'independently_verified' then 'actual_recorded'::public.impact_metric_tier
      else evidence_tier
    end
  where id = p_impact_id;

  insert into public.impact_verifications (impact_record_id, verifier_id, decision, verification_notes)
  values (p_impact_id, auth.uid(), p_decision, left(nullif(trim(p_notes), ''), 500));
end;
$$;

-- Allows administrators or the campaign organizer to verify participant attendance without exposing private profiles globally.
create or replace function public.verify_campaign_participant(
  p_participation_id uuid,
  p_verified boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_campaign_id uuid;
  v_is_owner boolean;
begin
  select cp.campaign_id into v_campaign_id
  from public.campaign_participations cp
  where cp.id = p_participation_id;

  if v_campaign_id is null then
    raise exception 'Participation record not found.';
  end if;

  select exists (
    select 1 from public.campaigns c
    left join public.organization_profiles op on op.id = c.organization_id
    where c.id = v_campaign_id
      and (c.created_by = auth.uid() or op.owner_user_id = auth.uid())
  ) into v_is_owner;

  if not v_is_owner and not public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]) then
    raise exception 'Unauthorized to verify participant attendance for this campaign.';
  end if;

  update public.campaign_participations
  set
    attendance_verified = p_verified,
    verified_by = case when p_verified then auth.uid() else null end,
    verified_at = case when p_verified then timezone('utc', now()) else null end
  where id = p_participation_id and status = 'registered';
end;
$$;

-- Public aggregate campaign metrics strictly derived from database rows (no raw participant PII exposed).
create or replace function public.get_campaign_impact_summaries()
returns table (
  campaign_id uuid,
  registered_participants bigint,
  verified_participants bigint,
  total_activities bigint,
  completed_activities bigint,
  materials_distributed bigint,
  verified_materials_distributed bigint,
  recorded_contributions bigint,
  verified_contributions bigint,
  estimated_reach bigint
)
language sql
stable
security definer
set search_path = public
as $$
  select
    c.id as campaign_id,
    coalesce((select count(*) from public.campaign_participations cp where cp.campaign_id = c.id and cp.status = 'registered'), 0) as registered_participants,
    coalesce((select count(*) from public.campaign_participations cp where cp.campaign_id = c.id and cp.status = 'registered' and cp.attendance_verified = true), 0) as verified_participants,
    coalesce((select count(*) from public.campaign_activities ca where ca.campaign_id = c.id), 0) as total_activities,
    coalesce((select count(*) from public.campaign_activities ca where ca.campaign_id = c.id and ca.is_completed = true), 0) as completed_activities,
    coalesce((select sum(ca.materials_distributed_count) from public.campaign_activities ca where ca.campaign_id = c.id), 0)
      + coalesce((select sum(ir.numeric_value) from public.campaign_impact_records ir where ir.campaign_id = c.id and ir.metric_type = 'materials_distributed' and ir.verification_status <> 'rejected'), 0) as materials_distributed,
    coalesce((select sum(ir.numeric_value) from public.campaign_impact_records ir where ir.campaign_id = c.id and ir.metric_type = 'materials_distributed' and ir.verification_status = 'verified'), 0) as verified_materials_distributed,
    coalesce((select count(*) from public.campaign_impact_records ir where ir.campaign_id = c.id and ir.metric_type = 'organizational_contribution' and ir.verification_status <> 'rejected'), 0) as recorded_contributions,
    coalesce((select sum(ir.numeric_value) from public.campaign_impact_records ir where ir.campaign_id = c.id and ir.metric_type = 'organizational_contribution' and ir.verification_status = 'verified'), 0) as verified_contributions,
    coalesce((select sum(ir.numeric_value) from public.campaign_impact_records ir where ir.campaign_id = c.id and ir.metric_type = 'estimated_reach' and ir.verification_status <> 'rejected'), 0) as estimated_reach
  from public.campaigns c
  where c.status in ('upcoming', 'active', 'completed')
     or c.created_by = auth.uid()
     or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]);
$$;

-- =====================================================================
-- ROW LEVEL SECURITY POLICIES
-- =====================================================================

alter table public.campaigns enable row level security;
alter table public.campaign_translations enable row level security;
alter table public.campaign_resources enable row level security;
alter table public.campaign_activities enable row level security;
alter table public.campaign_updates enable row level security;
alter table public.campaign_participations enable row level security;
alter table public.campaign_impact_records enable row level security;
alter table public.impact_verifications enable row level security;

create policy "campaigns_select_public_or_authorized"
  on public.campaigns for select
  using (
    status in ('upcoming', 'active', 'completed')
    or created_by = auth.uid()
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    or exists (
      select 1 from public.organization_profiles op
      where op.id = organization_id and op.owner_user_id = auth.uid()
    )
  );

create policy "campaigns_insert_authorized"
  on public.campaigns for insert
  with check (
    created_by = auth.uid()
    and (
      public.has_platform_role(array['administrator', 'super_admin', 'content_creator']::public.platform_role[])
      or (
        public.has_platform_role(array['verified_organization']::public.platform_role[])
        and exists (
          select 1 from public.organization_profiles op
          where op.id = organization_id
            and op.owner_user_id = auth.uid()
            and op.verification_status = 'approved'
        )
      )
    )
  );

create policy "campaigns_update_authorized"
  on public.campaigns for update
  using (
    public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    or (
      created_by = auth.uid()
      and public.has_platform_role(array['content_creator', 'verified_organization']::public.platform_role[])
    )
  )
  with check (
    public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    or (
      created_by = auth.uid()
      and public.has_platform_role(array['content_creator', 'verified_organization']::public.platform_role[])
    )
  );

create policy "campaigns_delete_admins"
  on public.campaigns for delete
  using (public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]));

-- Child campaign tables inherit campaign read/write authorization cleanly.
create policy "campaign_translations_select"
  on public.campaign_translations for select
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (
          c.status in ('upcoming', 'active', 'completed')
          or c.created_by = auth.uid()
          or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
        )
    )
  );

create policy "campaign_translations_write"
  on public.campaign_translations for all
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (
          c.created_by = auth.uid()
          or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
        )
    )
  )
  with check (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (
          c.created_by = auth.uid()
          or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
        )
    )
  );

create policy "campaign_resources_select"
  on public.campaign_resources for select
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (
          c.status in ('upcoming', 'active', 'completed')
          or c.created_by = auth.uid()
          or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
        )
    )
  );

create policy "campaign_resources_write"
  on public.campaign_resources for all
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (c.created_by = auth.uid() or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
    )
  )
  with check (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (c.created_by = auth.uid() or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
    )
  );

create policy "campaign_activities_select"
  on public.campaign_activities for select
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (
          c.status in ('upcoming', 'active', 'completed')
          or c.created_by = auth.uid()
          or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
        )
    )
  );

create policy "campaign_activities_write"
  on public.campaign_activities for all
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (c.created_by = auth.uid() or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
    )
  )
  with check (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (c.created_by = auth.uid() or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
    )
  );

create policy "campaign_updates_select"
  on public.campaign_updates for select
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (
          c.status in ('upcoming', 'active', 'completed')
          or c.created_by = auth.uid()
          or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
        )
    )
  );

create policy "campaign_updates_write"
  on public.campaign_updates for all
  using (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (c.created_by = auth.uid() or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
    )
  )
  with check (
    exists (
      select 1 from public.campaigns c
      where c.id = campaign_id
        and (c.created_by = auth.uid() or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]))
    )
  );

-- Personal participation rows remain private: only the participant, campaign creator/organizer, or admins may read.
create policy "campaign_participations_select_scoped"
  on public.campaign_participations for select
  using (
    user_id = auth.uid()
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    or exists (
      select 1 from public.campaigns c
      where c.id = campaign_id and c.created_by = auth.uid()
    )
  );

create policy "campaign_participations_insert_self"
  on public.campaign_participations for insert
  with check (
    user_id = auth.uid()
    and status = 'registered'
    and attendance_verified = false
  );

create policy "campaign_participations_update_self_or_admin"
  on public.campaign_participations for update
  using (
    user_id = auth.uid()
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  )
  with check (
    user_id = auth.uid()
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
  );

create policy "campaign_impact_records_select"
  on public.campaign_impact_records for select
  using (
    (
      verification_status <> 'rejected'
      and exists (
        select 1 from public.campaigns c
        where c.id = campaign_id and c.status in ('upcoming', 'active', 'completed')
      )
    )
    or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    or exists (
      select 1 from public.campaigns c
      where c.id = campaign_id and c.created_by = auth.uid()
    )
  );

create policy "campaign_impact_records_insert_authorized"
  on public.campaign_impact_records for insert
  with check (
    public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    or exists (
      select 1 from public.campaigns c
      where c.id = campaign_id and c.created_by = auth.uid()
    )
  );

create policy "impact_verifications_select_admins"
  on public.impact_verifications for select
  using (public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[]));

revoke all on function public.join_campaign(uuid, text) from public;
grant execute on function public.join_campaign(uuid, text) to authenticated;

revoke all on function public.withdraw_campaign_participation(uuid) from public;
grant execute on function public.withdraw_campaign_participation(uuid) to authenticated;

revoke all on function public.verify_campaign_impact_record(uuid, text, text) from public;
grant execute on function public.verify_campaign_impact_record(uuid, text, text) to authenticated;

revoke all on function public.verify_campaign_participant(uuid, boolean) from public;
grant execute on function public.verify_campaign_participant(uuid, boolean) to authenticated;

grant execute on function public.get_campaign_impact_summaries() to anon, authenticated;
