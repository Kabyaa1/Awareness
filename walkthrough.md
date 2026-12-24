# Security Summary

During the Phase 8 production-readiness review of the Nepal Social Awareness Platform, we checked how accounts, anonymous reports, community discussions, media uploads, database policies, and deployment headers behave from top to bottom. No critical data leaks or exposed secrets were found, and we fixed a few subtle edge cases around redirect handling, file-upload decoding, rate-limiter memory bounds, and server-side discussion toggles.

## How the App Handles Your Data

- **Secrets stay off the browser:** Supabase service keys, HMAC hashing secrets, and environment configuration remain strictly on the server (`/api/*` and server environment variables). The browser only receives the public `VITE_SUPABASE_URL`, publishable key, locale default, and optional HTTPS social links.
- **Role checks happen in the database:** The six user roles (`super_admin`, `administrator`, `content_creator`, `moderator`, `verified_organization`, `registered_citizen`) are checked server-side inside PostgreSQL row-level security policies and guarded SQL functions—even if someone bypasses client routing checks.
- **Anonymous reports stay isolated:** Visitors can submit concerns without signing in, and only authorized administrators (plus Super-Admin-cleared handlers for child-protection reports) can open private reports or generate short-lived attachment download links. Public analytics return aggregate counts only and mask uncleared child-protection totals.

## Issues Found & Fixed

- **Login `?redirect=` handling & control-character rejection:** Campaign pages link to `/login?redirect=%2F...`, which `LoginPage` previously ignored. We updated `LoginPage` to honor `?redirect=` through `sanitizeRedirectPath` and tightened `sanitizeRedirectPath` to block ASCII control characters alongside external/protocol-relative URLs.
- **Atomic cleanup on partial report upload failure:** If saving an anonymous report attachment fails mid-request, `/server/reportSecurity.ts` now deletes any already-uploaded attachment objects and removes the orphaned report row cleanly.
- **Strict attachment base64 & signature validation:** Attachment decoding now rejects invalid base64 syntax or padding before decoding and verifies magic bytes (`JPEG`, `PNG`, `WebP`, `PDF`) before storage upload.
- **Bounded memory in in-process rate limiter:** `ReportAbuseGuard` now prunes expired timestamps and caps bucket size to prevent memory growth under bursty traffic.
- **Signed download URL protocol check:** `AdminReportsPage` verifies signed storage URLs begin with `https://` before opening attachments.
- **Server-side enforcement of community discussion toggles:** Added a database trigger (`enforce_discussion_platform_setting`) in Migration 10 so disabling community discussions in Super Admin settings blocks new inserts at the database layer as well as in the UI.
- **HTTP security headers & JSON-LD escaping:** Configured `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cache-Control: no-store` on API routes, and HTML-character escaping inside `serializeJsonLd`.

## Dependency & Runtime Hygiene

- Ran `bun audit` across all 269 locked packages with zero known vulnerabilities.
- Confirmed the unused `@google/genai` template dependency is excluded from the built client bundle (`dist/`).

## PoC Verification

All verification steps ran locally against the updated server security module, routing helpers, and production build without touching a live production database:

1. **Open-redirect & control-character sanitization check (`src/utils/rbac.test.ts`):** Passing `https://evil.example.org`, `//evil.example.org`, `javascript:alert(1)`, `/\evil`, and `/admin\nSet-Cookie:evil=1` to `sanitizeRedirectPath` returned the safe fallback `/dashboard`, while valid internal paths like `/impact?tab=all` were preserved.
2. **Disguised file & malformed base64 check (`server/reportSecurity.test.ts`):** Submitting shell-script bytes labeled `image/png` with a `../../evil.png` path triggered `invalidAttachmentSignature` rejection, and malformed base64 strings failed validation prior to storage upload.
3. **Anonymous report abuse & duplicate guard check (`server/reportSecurity.test.ts` + live HTTP `POST /api/reports`):** Submitting identical payloads within the cooldown window returned HTTP `409 duplicateReport`, honeypot payloads returned HTTP `400`, exceeding the per-window cap returned HTTP `429 rateLimited`, and `GET /api/reports` returned HTTP `405`.
4. **JSON-LD script breakout prevention check (`src/utils/seo.test.ts`):** Serializing a headline containing `</script><script>alert(1)</script>` escaped `<`, `>`, and `&` to Unicode sequences (`\u003c`, `\u003e`, `\u0026`), leaving zero raw HTML tags inside generated structured data.
5. **Bilingual `noindex` isolation check (`src/utils/seo.test.ts` + Chromium live verification):** Navigating to `/login`, `/admin`, `/dashboard`, and `/report/confirmation` set `<meta name="robots" content="noindex, nofollow">` and suppressed structured data scripts, while public routes set canonical URLs, `hreflang` alternates, and `index, follow`.
