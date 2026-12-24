-- Phase 3 Supabase Storage buckets and access policies for educational posters and article media.

-- Create private-by-default buckets with strict file size limits and MIME type allowlists.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'awareness-posters',
    'awareness-posters',
    false,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
  ),
  (
    'article-media',
    'article-media',
    false,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp']
  )
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read access is restricted strictly to files under the published/ prefix or linked published rows.
create policy "storage_read_published_posters"
  on storage.objects for select
  using (
    bucket_id = 'awareness-posters'
    and (
      name like 'published/%'
      or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
    )
  );

create policy "storage_read_published_article_media"
  on storage.objects for select
  using (
    bucket_id = 'article-media'
    and (
      name like 'published/%'
      or public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
    )
  );

-- Upload, update, and delete permissions are restricted strictly to authorized content roles.
create policy "storage_write_content_roles"
  on storage.objects for insert
  with check (
    bucket_id in ('awareness-posters', 'article-media')
    and public.has_content_role(array['contributor', 'editor', 'administrator']::public.app_role[])
  );

create policy "storage_update_editors"
  on storage.objects for update
  using (
    bucket_id in ('awareness-posters', 'article-media')
    and public.has_content_role(array['editor', 'administrator']::public.app_role[])
  )
  with check (
    bucket_id in ('awareness-posters', 'article-media')
    and public.has_content_role(array['editor', 'administrator']::public.app_role[])
  );

create policy "storage_delete_editors"
  on storage.objects for delete
  using (
    bucket_id in ('awareness-posters', 'article-media')
    and public.has_content_role(array['editor', 'administrator']::public.app_role[])
  );
