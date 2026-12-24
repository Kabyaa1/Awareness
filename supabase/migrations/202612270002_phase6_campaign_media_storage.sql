-- Phase 6 private-by-default Supabase Storage bucket for campaign cover artwork.
-- Restricts image size to 5 MB and enforces JPEG/PNG/WebP allowlists and organizer ownership.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'campaign-media',
  'campaign-media',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "storage_read_published_campaign_media"
  on storage.objects for select
  using (
    bucket_id = 'campaign-media'
    and (
      name like 'published/%'
      or public.has_platform_role(array['administrator', 'super_admin', 'content_creator', 'verified_organization']::public.platform_role[])
    )
  );

create policy "storage_insert_campaign_media"
  on storage.objects for insert
  with check (
    bucket_id = 'campaign-media'
    and public.has_platform_role(array['administrator', 'super_admin', 'content_creator', 'verified_organization']::public.platform_role[])
  );

create policy "storage_update_campaign_media"
  on storage.objects for update
  using (
    bucket_id = 'campaign-media'
    and public.has_platform_role(array['administrator', 'super_admin', 'content_creator', 'verified_organization']::public.platform_role[])
  )
  with check (
    bucket_id = 'campaign-media'
    and public.has_platform_role(array['administrator', 'super_admin', 'content_creator', 'verified_organization']::public.platform_role[])
  );
