-- Phase 3 database schema for the Nepal Social Awareness Platform.
-- Enforces bilingual article translations, stable identifiers, publication states, and strict RLS.

create extension if not exists "pgcrypto";

-- Role enum shared by server-side row level security checks.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum (
      'citizen',
      'contributor',
      'moderator',
      'editor',
      'administrator'
    );
  end if;
end
$$;

-- Publication lifecycle enum ensuring drafts remain private from public visitors.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'publication_status') then
    create type public.publication_status as enum (
      'draft',
      'review',
      'published',
      'archived'
    );
  end if;
end
$$;

-- Supported bilingual content locales.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'content_locale') then
    create type public.content_locale as enum ('en', 'ne');
  end if;
end
$$;

-- Shared trigger maintaining updated_at timestamps consistently.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- Minimal user profile table storing application role assignments securely.
create table if not exists public.user_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 2 and 120),
  preferred_locale public.content_locale not null default 'en',
  role public.app_role not null default 'citizen',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_user_profiles_updated_at
before update on public.user_profiles
for each row execute function public.set_updated_at();

-- Helper function checking the authenticated user's role strictly on the database server.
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
      and up.role = any (allowed_roles)
  );
$$;

-- Five primary awareness categories supporting bilingual labels and ordering.
create table if not exists public.awareness_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title_en text not null,
  title_ne text not null,
  description_en text not null,
  description_ne text not null,
  sort_order smallint not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_awareness_categories_updated_at
before update on public.awareness_categories
for each row execute function public.set_updated_at();

-- Reusable content tags shared by articles and educational posters.
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  label_en text not null,
  label_ne text not null,
  created_at timestamptz not null default timezone('utc', now())
);

-- Core articles table storing publication status, authorship, and cover media metadata.
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  primary_category_id uuid not null references public.awareness_categories (id) on delete restrict,
  author_id uuid references public.user_profiles (id) on delete set null,
  author_name text not null,
  author_role_en text not null default 'Editorial Team',
  author_role_ne text not null default 'सम्पादकीय समूह',
  is_featured boolean not null default false,
  cover_image_path text,
  cover_image_alt_en text,
  cover_image_alt_ne text,
  status public.publication_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint chk_published_timestamp check (
    status <> 'published' or published_at is not null
  )
);

create trigger trg_articles_updated_at
before update on public.articles
for each row execute function public.set_updated_at();

create index if not exists idx_articles_status_published
  on public.articles (status, published_at desc);
create index if not exists idx_articles_category_status
  on public.articles (primary_category_id, status);
create index if not exists idx_articles_featured
  on public.articles (is_featured, status, published_at desc);

-- Per-language article translations holding safe structured JSONB blocks instead of raw HTML.
create table if not exists public.article_translations (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles (id) on delete cascade,
  locale public.content_locale not null,
  title text not null check (char_length(trim(title)) between 3 and 240),
  summary text not null check (char_length(trim(summary)) between 10 and 600),
  content_blocks jsonb not null default '[]'::jsonb check (jsonb_typeof(content_blocks) = 'array'),
  reading_time_minutes smallint not null default 1 check (reading_time_minutes between 1 and 120),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (article_id, locale)
);

create trigger trg_article_translations_updated_at
before update on public.article_translations
for each row execute function public.set_updated_at();

create index if not exists idx_article_translations_article_locale
  on public.article_translations (article_id, locale);

-- Many-to-many article-to-category relationships for cross-listed educational pieces.
create table if not exists public.article_categories (
  article_id uuid not null references public.articles (id) on delete cascade,
  category_id uuid not null references public.awareness_categories (id) on delete cascade,
  primary key (article_id, category_id)
);

-- Many-to-many article-to-tag relationships.
create table if not exists public.article_tags (
  article_id uuid not null references public.articles (id) on delete cascade,
  tag_id uuid not null references public.tags (id) on delete cascade,
  primary key (article_id, tag_id)
);

-- Educational poster library storing media paths, accessibility alt text, and download rights.
create table if not exists public.educational_posters (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  category_id uuid not null references public.awareness_categories (id) on delete restrict,
  title_en text not null,
  title_ne text not null,
  description_en text not null,
  description_ne text not null,
  alt_text_en text not null,
  alt_text_ne text not null,
  storage_path text not null,
  thumbnail_path text,
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'application/pdf')),
  file_size_bytes integer not null check (file_size_bytes > 0 and file_size_bytes <= 10485760),
  aspect_ratio text not null default '4:3',
  locale_code text not null default 'bilingual' check (locale_code in ('en', 'ne', 'bilingual')),
  allow_public_download boolean not null default true,
  status public.publication_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint chk_poster_published_timestamp check (
    status <> 'published' or published_at is not null
  )
);

create trigger trg_educational_posters_updated_at
before update on public.educational_posters
for each row execute function public.set_updated_at();

create index if not exists idx_posters_status_published
  on public.educational_posters (status, published_at desc);
create index if not exists idx_posters_category_status
  on public.educational_posters (category_id, status);

-- Many-to-many poster-to-tag relationships.
create table if not exists public.poster_tags (
  poster_id uuid not null references public.educational_posters (id) on delete cascade,
  tag_id uuid not null references public.tags (id) on delete cascade,
  primary key (poster_id, tag_id)
);

-- Enable strict Row Level Security on every content table.
alter table public.user_profiles enable row level security;
alter table public.awareness_categories enable row level security;
alter table public.tags enable row level security;
alter table public.articles enable row level security;
alter table public.article_translations enable row level security;
alter table public.article_categories enable row level security;
alter table public.article_tags enable row level security;
alter table public.educational_posters enable row level security;
alter table public.poster_tags enable row level security;

-- User profile policies restricting read/update to owner or administrator.
create policy "user_profiles_select_self_or_admin"
  on public.user_profiles for select
  using (auth.uid() = id or public.has_content_role(array['administrator']::public.app_role[]));

create policy "user_profiles_update_self"
  on public.user_profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.user_profiles where id = auth.uid()));

-- Categories and tags are readable publicly when active and writable only by content roles.
create policy "categories_select_active_public"
  on public.awareness_categories for select
  using (is_active = true or public.has_content_role(array['editor', 'administrator']::public.app_role[]));

create policy "categories_manage_editors"
  on public.awareness_categories for all
  using (public.has_content_role(array['editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['editor', 'administrator']::public.app_role[]));

create policy "tags_select_public"
  on public.tags for select using (true);

create policy "tags_manage_content_roles"
  on public.tags for all
  using (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]));

-- Articles: public visitors may strictly read published records only.
create policy "articles_select_published_public"
  on public.articles for select
  using (
    status = 'published'
    or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
  );

create policy "articles_insert_authorized"
  on public.articles for insert
  with check (
    public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
    and (
      status in ('draft', 'review')
      or public.has_content_role(array['editor', 'administrator']::public.app_role[])
    )
  );

create policy "articles_update_authorized"
  on public.articles for update
  using (
    public.has_content_role(array['editor', 'administrator']::public.app_role[])
    or (
      author_id = auth.uid()
      and status in ('draft', 'review')
      and public.has_content_role(array['contributor']::public.app_role[])
    )
  )
  with check (
    public.has_content_role(array['editor', 'administrator']::public.app_role[])
    or (
      author_id = auth.uid()
      and status in ('draft', 'review')
    )
  );

create policy "articles_delete_editors"
  on public.articles for delete
  using (public.has_content_role(array['editor', 'administrator']::public.app_role[]));

-- Translations and join tables expose rows only when their parent article is published.
create policy "article_translations_select_published"
  on public.article_translations for select
  using (
    exists (
      select 1 from public.articles a
      where a.id = article_id
        and (
          a.status = 'published'
          or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
        )
    )
  );

create policy "article_translations_manage_authorized"
  on public.article_translations for all
  using (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]));

create policy "article_categories_select_published"
  on public.article_categories for select
  using (
    exists (
      select 1 from public.articles a
      where a.id = article_id
        and (
          a.status = 'published'
          or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
        )
    )
  );

create policy "article_categories_manage_authorized"
  on public.article_categories for all
  using (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]));

create policy "article_tags_select_published"
  on public.article_tags for select
  using (
    exists (
      select 1 from public.articles a
      where a.id = article_id
        and (
          a.status = 'published'
          or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
        )
    )
  );

create policy "article_tags_manage_authorized"
  on public.article_tags for all
  using (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[]));

-- Educational posters: public visitors may strictly read published records only.
create policy "posters_select_published_public"
  on public.educational_posters for select
  using (
    status = 'published'
    or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
  );

create policy "posters_manage_editors"
  on public.educational_posters for all
  using (public.has_content_role(array['editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['editor', 'administrator']::public.app_role[]));

create policy "poster_tags_select_published"
  on public.poster_tags for select
  using (
    exists (
      select 1 from public.educational_posters p
      where p.id = poster_id
        and (
          p.status = 'published'
          or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
        )
    )
  );

create policy "poster_tags_manage_editors"
  on public.poster_tags for all
  using (public.has_content_role(array['editor', 'administrator']::public.app_role[]))
  with check (public.has_content_role(array['editor', 'administrator']::public.app_role[]));

-- Seed the five canonical awareness categories idempotently.
insert into public.awareness_categories (slug, title_en, title_ne, description_en, description_ne, sort_order)
values
  (
    'education-literacy',
    'Education and Literacy',
    'शिक्षा र साक्षरता',
    'Accessible learning resources, school retention awareness, and foundational digital and reading literacy for families.',
    'परिवार र विद्यार्थीहरूका लागि सरल सिकाइ स्रोत, विद्यालय निरन्तरता सचेतना तथा आधारभूत डिजिटल र पठन साक्षरता।',
    1
  ),
  (
    'womens-rights',
    'Women''s Rights and Gender Equality',
    'महिला अधिकार र लैंगिक समानता',
    'Public awareness on equal opportunity, legal protections, economic participation, and dignity in civic life.',
    'समान अवसर, कानुनी सुरक्षा, आर्थिक सहभागिता र नागरिक जीवनमा सम्मानजनक पहिचानसम्बन्धी जनचेतना।',
    2
  ),
  (
    'child-rights',
    'Child Rights and Child Protection',
    'बाल अधिकार र बाल संरक्षण',
    'Community guidance on safeguarding children, supporting healthy development, and strengthening safe family environments.',
    'बालबालिकाको सुरक्षा, स्वस्थ विकास र सुरक्षित पारिवारिक वातावरण निर्माणका लागि सामुदायिक मार्गदर्शन।',
    3
  ),
  (
    'environment-climate',
    'Environmental Protection and Climate Change',
    'वातावरण संरक्षण र जलवायु परिवर्तन',
    'Practical guidance on watershed stewardship, waste reduction, forest conservation, and climate adaptation across mountain and Terai regions.',
    'हिमाली, पहाडी र तराई क्षेत्रका लागि जलाधार संरक्षण, फोहोर व्यवस्थापन, वन संरक्षण र जलवायु अनुकूलन मार्गदर्शन।',
    4
  ),
  (
    'civic-rights',
    'Civic Responsibilities and Citizen Rights',
    'नागरिक दायित्व र नागरिक अधिकार',
    'Plain-language explainers on constitutional freedoms, local governance participation, transparency, and constructive public duty.',
    'संवैधानिक स्वतन्त्रता, स्थानीय तहको सहभागिता, पारदर्शिता र रचनात्मक सार्वजनिक कर्तव्यसम्बन्धी सरल जानकारी।',
    5
  )
on conflict (slug) do nothing;
