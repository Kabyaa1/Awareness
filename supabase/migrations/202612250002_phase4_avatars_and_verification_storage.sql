-- Phase 4 Supabase Storage buckets and policies for user avatars and organization verification documents.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'user-avatars',
    'user-avatars',
    false,
    2097152,
    array['image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'org-verification-docs',
    'org-verification-docs',
    false,
    5242880,
    array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
  )
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Avatar files are scoped strictly to the owning user folder (auth.uid()/filename) or admins.
create policy "avatars_select_owner_or_admin"
  on storage.objects for select
  using (
    bucket_id = 'user-avatars'
    and (
      split_part(name, '/', 1) = auth.uid()::text
      or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    )
  );

create policy "avatars_insert_owner"
  on storage.objects for insert
  with check (
    bucket_id = 'user-avatars'
    and split_part(name, '/', 1) = auth.uid()::text
  );

create policy "avatars_update_owner"
  on storage.objects for update
  using (
    bucket_id = 'user-avatars'
    and split_part(name, '/', 1) = auth.uid()::text
  )
  with check (
    bucket_id = 'user-avatars'
    and split_part(name, '/', 1) = auth.uid()::text
  );

create policy "avatars_delete_owner"
  on storage.objects for delete
  using (
    bucket_id = 'user-avatars'
    and split_part(name, '/', 1) = auth.uid()::text
  );

-- Organization verification documents are strictly private to the submitting owner and administrators.
create policy "org_docs_select_owner_or_admin"
  on storage.objects for select
  using (
    bucket_id = 'org-verification-docs'
    and (
      split_part(name, '/', 1) = auth.uid()::text
      or public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
    )
  );

create policy "org_docs_insert_owner"
  on storage.objects for insert
  with check (
    bucket_id = 'org-verification-docs'
    and split_part(name, '/', 1) = auth.uid()::text
  );
