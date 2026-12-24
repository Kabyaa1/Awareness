-- Phase 5 private Supabase Storage bucket for anonymous incident report attachments.
-- Zero public or anonymous reads or direct browser uploads: uploads occur solely via the server service role.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'report-attachments',
  'report-attachments',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Only authorized report handlers may read report attachments (with child-protection isolation).
create policy "report_attachments_storage_select_authorized"
  on storage.objects for select
  using (
    bucket_id = 'report-attachments'
    and (
      (
        not (name like 'child_protection/%')
        and public.has_platform_role(array['administrator', 'super_admin']::public.platform_role[])
      )
      or (
        name like 'child_protection/%'
        and public.can_access_sensitive_child_reports()
      )
    )
  );
