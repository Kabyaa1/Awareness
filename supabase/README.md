# Supabase Database & Storage Setup (Phases 3–8)

Apply the migrations in order against your Supabase PostgreSQL project using the Supabase CLI or SQL Editor:

1. `supabase/migrations/202612240001_phase3_content_schema.sql`
   Creates base enums, `user_profiles`, `awareness_categories`, `tags`, `articles`, `article_translations`, `article_categories`, `article_tags`, `educational_posters`, `poster_tags`, indexes, `updated_at` triggers, and strict Row Level Security policies.
2. `supabase/migrations/202612240002_phase3_storage_policies.sql`
   Configures private-by-default `awareness-posters` (10 MB max, JPEG/PNG/WebP/PDF) and `article-media` (5 MB max, JPEG/PNG/WebP) buckets with role-restricted write access.
3. `supabase/migrations/202612250001_phase4_auth_rbac_orgs.sql`
   Adds the six platform roles (`super_admin`, `administrator`, `content_creator`, `moderator`, `verified_organization`, `registered_citizen`), `role_assignments`, `organization_profiles`, `organization_verification_requests`, `role_audit_log`, privileged-field protection triggers, `handle_new_auth_user()` trigger, and guarded RPCs (`assign_user_role`, `review_organization_verification`).
4. `supabase/migrations/202612250002_phase4_avatars_and_verification_storage.sql`
   Configures private-by-default `user-avatars` (2 MB max, JPEG/PNG/WebP) and `org-verification-docs` (5 MB max, PDF/JPEG/PNG/WebP) buckets scoped by `auth.uid()`.
5. `supabase/migrations/202612260001_phase5_community_and_reporting.sql`
   Adds `discussions`, `discussion_comments`, `discussion_reports`, `moderation_actions`, `report_categories`, `anonymous_reports`, `report_attachments`, `report_internal_notes`, `report_assignment_history`, specialized `can_handle_child_protection` access checks, and guarded RPCs (`apply_discussion_moderation`, `manage_anonymous_report`).
6. `supabase/migrations/202612260002_phase5_report_attachments_storage.sql`
   Configures the strictly private `report-attachments` bucket (5 MB max, JPEG/PNG/WebP/PDF) with zero public or browser uploads.
7. `supabase/migrations/202612270001_phase6_campaigns_and_impact.sql`
   Adds `campaigns`, `campaign_translations`, `campaign_resources`, `campaign_activities`, `campaign_updates`, `campaign_participations`, `campaign_impact_records`, `impact_verifications`, and guarded RPCs (`join_campaign`, `withdraw_campaign_participation`, `verify_campaign_impact_record`, `verify_campaign_participant`, `get_campaign_impact_summaries`).
8. `supabase/migrations/202612270002_phase6_campaign_media_storage.sql`
   Configures the `campaign-media` bucket (5 MB max, JPEG/PNG/WebP) with public reads restricted to published assets and writes limited to authorized creators, verified organizations, and administrators.
9. `supabase/migrations/202612280001_phase7_admin_cms_audit.sql`
   Adds CMS scheduled publishing (`scheduled_publish_at`), suspended organization governance, Super-Admin `platform_settings`, unified immutable `admin_audit_logs` (with secret/narrative stripping), and guarded RPCs (`admin_update_user_governance`, `admin_manage_organization`, `admin_update_platform_setting`, `admin_get_overview_metrics`).
10. `supabase/migrations/202612290001_phase8_analytics_and_hardening.sql`
    Finalizes privacy-preserving aggregate analytics across users, content, discussions, anonymous reports, campaigns, participations, verified organizations, and per-category engagement (`admin_get_overview_metrics`), plus DB-level enforcement of `allow_community_discussions`.
11. `supabase/migrations/202612300001_phase8_sample_articles.sql`
    Adds `articles.is_initial_sample` and idempotently seeds 8 taxonomy tags plus 10 initial published bilingual awareness articles (2 per primary category) with `ON CONFLICT DO NOTHING` so repeated runs never duplicate or overwrite administrator edits.
12. `supabase/migrations/202612310001_phase3_update_50_sample_articles.sql`
    Expands the idempotent bilingual sample catalog to 50 published articles (10 per primary category), strips any lingering `'Preview Editorial Desk'` author placeholder on initial sample rows, and creates `match_published_article_ids(text)` for database-side paginated search.

## Bootstrapping the First Super Admin & Child-Protection Handlers

The `super_admin` role and `can_handle_child_protection` flag can **never** be granted from registration or client profile forms. After confirming the designated account:

```sql
update public.role_assignments
set role = 'super_admin', reason = 'Initial platform bootstrap'
where user_id = '<AUTH_USER_UUID>';

update public.user_profiles
set can_handle_child_protection = true
where id = '<AUTH_USER_UUID>';
```

## Required Environment Variables

- **Client (`VITE_*`)**: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_APP_URL`.
- **Server-only (never `VITE_*`)**: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (required by `POST /api/reports` in production to store anonymous submissions securely without opening browser inserts).

## Security Notes

- Public visitors (`anon`) can never read or write `anonymous_reports`, `report_attachments`, `report_internal_notes`, or `report_assignment_history`.
- Anonymous reports are submitted exclusively through `POST /api/reports` with server-side validation, spam/honeypot checks, rate limiting, duplicate suppression, attachment magic-byte verification, and high-entropy non-sequential reference identifiers (`NSAP-XXXXXX-XXXX`).
- Ordinary moderators can review community discussion reports, while child-protection incident reports require explicit `can_handle_child_protection = true` or `super_admin` authorization.
- `campaign_participations` rows are readable strictly by the participant, campaign organizer/creator, or administrators; public dashboards consume server-derived aggregate metrics via `get_campaign_impact_summaries()`.
- Independent verification of campaign impact metrics (`verify_campaign_impact_record`) is strictly restricted to `administrator` and `super_admin`, and `estimated_reach` cannot be elevated to `independently_verified`.
- `admin_audit_logs` is append-only via server `SECURITY DEFINER` triggers/RPCs with `UPDATE`/`DELETE` blocked at trigger level, and strips sensitive fields (`password`, `token`, `secret`, `narrative`, `optional_contact`) before persistence.
