# Production Deployment Guide — Nepal Social Awareness Platform

This guide walks the platform owner through deploying the application to **Vercel** and connecting a live **Supabase** project (PostgreSQL, Authentication, Storage, and Row-Level Security).

---

## 1. Prerequisites

- A Git repository hosting this codebase (GitHub, GitLab, or Bitbucket).
- A **Supabase** project (PostgreSQL 15+ with Auth and Storage enabled).
- A **Vercel** account connected to the repository.
- Node.js 22+ installed locally if applying migrations via CLI.

---

## 2. Supabase Database & Storage Setup

### A. Apply SQL Migrations in Exact Order
Execute all SQL files in `supabase/migrations/` in chronological timestamp order using either the Supabase SQL Editor or `supabase db push`:

1. `202612230001_phase1_foundation.sql` — Extensions, roles (`app_role`), categories, tags, base profiles.
2. `202612230002_phase3_content_system.sql` — Articles, bilingual translations, educational posters, storage buckets (`article-media`, `awareness-posters`), and published-only RLS.
3. `202612240001_phase4_auth_rbac_profiles.sql` — Auth triggers, organization verification profiles, role assignment RPCs, audit helpers.
4. `202612250001_phase5_community_and_reporting.sql` — Community discussions, comments, user flags, moderation actions, `anonymous_reports`, private attachments bucket (`report-attachments`), and child-protection isolation policies.
5. `202612260001_phase6_campaigns_and_impact.sql` — Awareness campaigns, translations, activities, updates, citizen participations, and three-tier impact metrics (`campaigns`, `campaign-media`).
6. `202612270001_phase7_admin_governance.sql` — Unified CMS governance, organization suspension/reinstatement RPCs, immutable `admin_audit_logs`, `platform_settings`, and `admin_get_overview_metrics()`.
7. `202612280001_phase7_campaign_schema_fix.sql` — Phase 7 schema alignment fixes.
8. `202612280002_phase7_storage_and_verification_fixes.sql` — Storage MIME/bucket policy refinements.
9. `202612280003_phase7_security_and_cms_hardening.sql` — Additional security hardening for CMS & admin actions.
10. `202612290001_phase8_analytics_and_hardening.sql` — Full Phase 8 privacy-safe overview analytics (category engagement & masked report aggregates) plus server-side `allow_community_discussions` enforcement trigger.
11. `202612300001_phase8_sample_articles.sql` — Adds `is_initial_sample` flag and idempotently seeds 10 realistic published bilingual awareness articles (2 per primary category) and taxonomy tags without duplicating on re-run.
12. `202612310001_phase3_update_50_sample_articles.sql` — Idempotently expands the bilingual sample catalog to 50 published articles (10 per primary category), cleans legacy `'Preview Editorial Desk'` author labels on initial sample rows, and creates `match_published_article_ids(text)` for DB-side paginated search.

### B. Verify Storage Buckets
Confirm these storage buckets exist with exact access rules created by the migrations:
- `article-media` (public read for published assets, staff-only upload)
- `awareness-posters` (public read for published assets, staff-only upload)
- `campaign-media` (public read for campaign assets, authorized organizer/admin upload)
- `report-attachments` (**strictly private**; no public URLs; service-role server upload via `/api/reports` and signed time-limited downloads for cleared administrators only)

### C. Configure Supabase Authentication URLs
In **Supabase Dashboard -> Authentication -> URL Configuration**:
- **Site URL:** `https://your-production-domain.vercel.app` (or custom domain)
- **Additional Redirect URLs:**
  - `https://your-production-domain.vercel.app/verify-email`
  - `https://your-production-domain.vercel.app/reset-password`
  - `http://localhost:3000/verify-email` (for local testing)
  - `http://localhost:3000/reset-password` (for local testing)
- Enable **Confirm email** under Auth Email provider settings so new registrants cannot gain full citizen access before verifying their email.

### D. Bootstrap First Super Admin Account
1. Register a regular account via `/register` and confirm its email.
2. Promote that single bootstrap user inside the Supabase SQL Editor (replace `<USER_UUID>`):
   ```sql
   insert into public.role_assignments (user_id, role, assigned_by, notes)
   values ('<USER_UUID>', 'super_admin', '<USER_UUID>', 'Initial Super Admin bootstrap')
   on conflict (user_id) do update
   set role = 'super_admin', updated_at = timezone('utc', now());
   ```
3. All subsequent administrator, moderator, content creator, and verified organization role assignments can then be managed inside the `/admin` governance UI.

---

## 3. Environment Variables (Vercel & Local)

### Public Client Variables (`VITE_*`)
Exposed to the browser bundle cleanly via Vite:
- `VITE_SUPABASE_URL` — `https://<project-ref>.supabase.co`
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable (`sb_publishable_...`) or anon key (**never** the `service_role` secret key)
- `VITE_APP_URL` — Canonical deployment HTTPS URL (e.g., `https://nepal-awareness.org.np`)
- `VITE_DEFAULT_LOCALE` — `en` or `ne` (defaults to `en`)
- `VITE_CONTACT_EMAIL` *(optional)* — Public civic contact email shown on `/contact`
- `VITE_SOCIAL_FACEBOOK_URL`, `VITE_SOCIAL_X_URL`, `VITE_SOCIAL_YOUTUBE_URL` *(optional)* — Valid HTTPS links only

### Server-Only Variables (Vercel Project Settings -> Environment Variables, Never `VITE_*`)
- `SUPABASE_URL` — Same Supabase project HTTPS URL (used by `/api/reports.ts`)
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase secret service-role key (required for `/api/reports` anonymous report submission & private attachment uploads)
- `REPORT_HMAC_SECRET` — Strong random string (at least 32 chars) used to salt anonymized IP/duplicate hashes in `/api/reports` (falls back to process secret if omitted, so setting a dedicated value across serverless instances is strongly recommended)

---

## 4. Vercel Deployment Steps

1. Import the repository into **Vercel**.
2. Keep the build settings matching `package.json` and `vercel.json`:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Serverless Function:** `/api/reports.ts` automatically mounts at `/api/reports`
3. Add all environment variables listed in Section 3 for **Production** (and **Preview** if testing preview branches).
4. Trigger **Deploy**.
5. Optional: Update `<loc>` and `<xhtml:link>` base URLs inside `public/sitemap.xml` if deploying on a custom `.org.np` domain instead of `nepal-social-awareness.vercel.app`.

---

## 5. Post-Deployment Verification Checklist

1. **Health & Security Headers:**
   - Check `GET /robots.txt` returns `200 text/plain` with `/admin` and `/login` disallowed.
   - Check `GET /sitemap.xml` returns `200 application/xml` with bilingual `hreflang` entries.
   - Inspect response headers on `/` and `/api/reports` confirming `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `X-Robots-Tag: noindex, nofollow` on `/api/*`.
2. **Anonymous Reporting End-to-End:**
   - Submit a test non-emergency report on `/report` (no login). Verify confirmation receipt displays an unpredictable `NSAP-...` code, then inspect it inside `/admin/reports` as a signed-in Administrator.
3. **Child-Protection Isolation:**
   - Verify a standard `administrator` without `can_handle_child_protection` clearance cannot view `child_protection` reports, while a `super_admin` can grant/revoke clearance in `/admin/users`.
4. **Bilingual & Accessibility Smoke Test:**
   - Toggle English / Nepali (`नेपाली`) in the header, verify Devanagari fonts load cleanly, and check mobile (`375px`) & desktop (`1440px`) viewports.
