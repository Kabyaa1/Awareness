# Supabase Database & Storage Setup (Phases 3 & 4)

Apply the migrations in order against your Supabase PostgreSQL project using the Supabase CLI or SQL Editor:

1. `supabase/migrations/202612240001_phase3_content_schema.sql`
   Creates base enums, `user_profiles`, `awareness_categories`, `tags`, `articles`, `article_translations`, `article_categories`, `article_tags`, `educational_posters`, `poster_tags`, indexes, `updated_at` triggers, and strict Row Level Security policies.
2. `supabase/migrations/202612240002_phase3_storage_policies.sql`
   Configures private-by-default `awareness-posters` (10 MB max, JPEG/PNG/WebP/PDF) and `article-media` (5 MB max, JPEG/PNG/WebP) buckets with role-restricted write access.
3. `supabase/migrations/202612250001_phase4_auth_rbac_orgs.sql`
   Adds the six platform roles (`super_admin`, `administrator`, `content_creator`, `moderator`, `verified_organization`, `registered_citizen`), `role_assignments`, `organization_profiles`, `organization_verification_requests`, `role_audit_log`, privileged-field protection triggers, `handle_new_auth_user()` trigger, and guarded RPCs (`assign_user_role`, `review_organization_verification`).
4. `supabase/migrations/202612250002_phase4_avatars_and_verification_storage.sql`
   Configures private-by-default `user-avatars` (2 MB max, JPEG/PNG/WebP) and `org-verification-docs` (5 MB max, PDF/JPEG/PNG/WebP) buckets scoped by `auth.uid()`.

## Bootstrapping the First Super Admin

The `super_admin` role can **never** be assigned from registration forms or standard client requests. After registering the designated account through Supabase Auth and confirming its email, promote it directly in the Supabase SQL Editor (service-role context):

```sql
update public.role_assignments
set role = 'super_admin', reason = 'Initial platform bootstrap'
where user_id = '<AUTH_USER_UUID>';
```

## Required Environment Variables

- `VITE_SUPABASE_URL` — HTTPS project URL from Supabase Settings → API.
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Public anon/publishable key (never use `service_role`).
- `VITE_APP_URL` — Canonical deployment URL used for email verification and password reset redirects.

## Security Notes

- Public visitors (`anon`) can only read rows where `status = 'published'`.
- All new signups start strictly as `registered_citizen`, including organization applicants, until an administrator approves verification via `review_organization_verification`.
- Users cannot modify their own `role`, `account_status`, or `email_verified` fields.
- Passwords are managed exclusively by Supabase Authentication and are never stored in application tables.
