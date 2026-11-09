# Haniis Creations — Production Sitemap & Canonical SEO Fix Report

**Target Production Origin:** `https://www.bookthecelebrations.com`  
**Apex Redirection:** `https://bookthecelebrations.com` → `https://www.bookthecelebrations.com`  
**Search Console Property:** `bookthecelebrations.com`  
**Review Status:** Pre-Deployment Verification Completed — Awaiting Deployment Approval  
**Audit Timestamp:** 2026-11-10T00:29:00+05:30  

---

## 1. Executive Summary & Root Cause Analysis

### Identified Defect
The XML sitemap at `/sitemap.xml` originally generated 28 URLs pointing to the legacy domain `https://haniiscreations.com`. Furthermore, relative canonical tags risked inheriting legacy fallbacks or local development URLs (`http://localhost:3000`).

### Root Causes
1. **Hardcoded Sitemap Fallback:** In `src/app/sitemap.ts`, the site URL fallback was hardcoded to `https://haniiscreations.com`.
2. **MetadataBase Fallback in Root Layout:** In `src/app/layout.tsx`, `metadataBase` was initialized with `process.env.NEXT_PUBLIC_SITE_URL || 'https://haniiscreations.com'`, causing Next.js to resolve all child page relative canonicals against the old domain (or localhost when running with `.env.local`).
3. **Hardcoded Fallbacks in Robots, Schema, and Quotations:** `src/app/robots.ts`, `src/components/ui/breadcrumb.tsx`, and `src/app/(admin)/quotations/[id]/page.tsx` contained hardcoded `haniiscreations.com` strings.
4. **Artificial LastModified Dates:** Build-time `new Date()` calls injected fake modification timestamps into the XML sitemap, violating Google Search crawling guidelines.

---

## 2. Remediation Implemented

1. **Centralized Domain Configuration (`src/lib/config/site.ts`):**
   - Established `CANONICAL_ORIGIN = 'https://www.bookthecelebrations.com'`.
   - Built `getSiteUrl()`, which sanitizes runtime environment variables. If `NEXT_PUBLIC_SITE_URL` contains `localhost`, `127.0.0.1`, or `haniiscreations.com`, it automatically and strictly defaults to `CANONICAL_ORIGIN`.
   - Built `absoluteUrl(path)` to guarantee clean canonical formatting without duplicate slashes.
2. **MetadataBase Harmonization (`src/app/layout.tsx`):**
   - Configured `metadataBase: new URL(getSiteUrl())`.
   - Removed any blanket `alternates.canonical` from the root layout to prevent child pages from accidentally inheriting the homepage canonical.
   - Updated `LocalBusiness` JSON-LD structured data with canonical `url: 'https://www.bookthecelebrations.com'`, `@id: 'https://www.bookthecelebrations.com/#localbusiness'`, and `image: 'https://www.bookthecelebrations.com/logo.png'`.
3. **Production Sitemap (`src/app/sitemap.ts`):**
   - Emits exactly the 28 verified public routes, all strictly prepended with `https://www.bookthecelebrations.com`.
   - Omitted artificial `lastModified`, `priority`, and `changeFrequency` tags per Google Search Central guidance.
4. **Robots.txt Architecture (`src/app/robots.ts`):**
   - Directs crawlers to `https://www.bookthecelebrations.com/sitemap.xml`.
   - Disallows private administrative (`/admin`, `/admin/`, `/dashboard`, `/leads`, `/events`, `/quotations`, `/activity`), private quotation (`/quote/`), authentication (`/login`), and internal API (`/api/`) endpoints.
5. **Noindex & Authentication Protection:**
   - Added `robots: { index: false, follow: false }` to `src/app/(admin)/layout.tsx` and `src/app/login/layout.tsx`.
   - Private routes are protected at three layers: (1) Edge middleware 307 redirect, (2) Server-side `supabase.auth.getUser()` check in layout, and (3) Database-level Supabase Row Level Security (RLS).
6. **Duplicate Content Suppression:**
   - Explicitly suppressed duplicate route `src/app/plan-your-celebration/page.tsx` by setting `alternates: { canonical: '/plan' }` and `robots: { index: false, follow: true }`.
7. **Complete Purge of Old Domain:**
   - Replaced internal fallback placeholder emails in `src/app/(admin)/layout.tsx` and `src/app/login/page.tsx` with `@bookthecelebrations.com`.
   - Verified that `git grep -i "haniiscreations.com" src/` returns zero matches.

---

## 3. Comprehensive Verification of All 28 Sitemap URLs

All 28 URLs were queried against an actual production server build. Every page returned **HTTP 200 OK**, **zero old domain leaks**, and verified **self-referencing canonical URLs**:

| # | Route URL | Page Type | Status | Actual Rendered Canonical URL | Inherited Homepage Canonical? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `https://www.bookthecelebrations.com` | Core Static | 200 OK | `https://www.bookthecelebrations.com` | Self-referencing (Homepage) |
| 2 | `https://www.bookthecelebrations.com/celebrations` | Core Static | 200 OK | `https://www.bookthecelebrations.com/celebrations` | **No** (Self-referencing) |
| 3 | `https://www.bookthecelebrations.com/services` | Core Static | 200 OK | `https://www.bookthecelebrations.com/services` | **No** (Self-referencing) |
| 4 | `https://www.bookthecelebrations.com/packages` | Core Static | 200 OK | `https://www.bookthecelebrations.com/packages` | **No** (Self-referencing) |
| 5 | `https://www.bookthecelebrations.com/gallery` | Core Static | 200 OK | `https://www.bookthecelebrations.com/gallery` | **No** (Self-referencing) |
| 6 | `https://www.bookthecelebrations.com/plan` | Core Static | 200 OK | `https://www.bookthecelebrations.com/plan` | **No** (Self-referencing) |
| 7 | `https://www.bookthecelebrations.com/contact` | Core Static | 200 OK | `https://www.bookthecelebrations.com/contact` | **No** (Self-referencing) |
| 8 | `https://www.bookthecelebrations.com/about` | Core Static | 200 OK | `https://www.bookthecelebrations.com/about` | **No** (Self-referencing) |
| 9 | `https://www.bookthecelebrations.com/celebrations/wedding` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/wedding` | **No** (Self-referencing) |
| 10 | `https://www.bookthecelebrations.com/celebrations/engagement` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/engagement` | **No** (Self-referencing) |
| 11 | `https://www.bookthecelebrations.com/celebrations/reception` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/reception` | **No** (Self-referencing) |
| 12 | `https://www.bookthecelebrations.com/celebrations/birthday` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/birthday` | **No** (Self-referencing) |
| 13 | `https://www.bookthecelebrations.com/celebrations/baby-shower` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/baby-shower` | **No** (Self-referencing) |
| 14 | `https://www.bookthecelebrations.com/celebrations/housewarming` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/housewarming` | **No** (Self-referencing) |
| 15 | `https://www.bookthecelebrations.com/celebrations/anniversary` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/anniversary` | **No** (Self-referencing) |
| 16 | `https://www.bookthecelebrations.com/celebrations/corporate-event` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/corporate-event` | **No** (Self-referencing) |
| 17 | `https://www.bookthecelebrations.com/celebrations/school-college-event` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/school-college-event` | **No** (Self-referencing) |
| 18 | `https://www.bookthecelebrations.com/celebrations/festival` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/festival` | **No** (Self-referencing) |
| 19 | `https://www.bookthecelebrations.com/celebrations/religious-event` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/religious-event` | **No** (Self-referencing) |
| 20 | `https://www.bookthecelebrations.com/celebrations/private-party` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/private-party` | **No** (Self-referencing) |
| 21 | `https://www.bookthecelebrations.com/celebrations/custom-celebration` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/celebrations/custom-celebration` | **No** (Self-referencing) |
| 22 | `https://www.bookthecelebrations.com/services/event-management` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/event-management` | **No** (Self-referencing) |
| 23 | `https://www.bookthecelebrations.com/services/decoration` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/decoration` | **No** (Self-referencing) |
| 24 | `https://www.bookthecelebrations.com/services/entertainment` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/entertainment` | **No** (Self-referencing) |
| 25 | `https://www.bookthecelebrations.com/services/designer-studio` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/designer-studio` | **No** (Self-referencing) |
| 26 | `https://www.bookthecelebrations.com/services/makeup-beauty` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/makeup-beauty` | **No** (Self-referencing) |
| 27 | `https://www.bookthecelebrations.com/services/photography` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/photography` | **No** (Self-referencing) |
| 28 | `https://www.bookthecelebrations.com/services/other-services` | Dynamic SSG | 200 OK | `https://www.bookthecelebrations.com/services/other-services` | **No** (Self-referencing) |

---

## 4. Metadata Uniqueness & Duplicate Audit

- **Title Uniqueness:** Checked all 28 pages for title duplication. Result: **0 duplicates** found across the entire sitemap set.
- **Canonical Inheritance:** Checked for App Router accidental inheritance. Result: **0 errors**. Each page explicitly generates its own canonical tag.
- **Old Domain Ingestion:** Checked HTML output of all 28 pages for `haniiscreations.com`. Result: **0 occurrences**.

---

## 5. Non-Sitemap & Protected Route Policy

| Route | Function | HTTP Behavior | Robots Tag | In Sitemap? | Policy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/plan-your-celebration` | Duplicate alias of `/plan` | 200 OK | `noindex, follow` (Canonical: `/plan`) | **Excluded** | Suppresses ranking cannibalization; passes link equity to `/plan`. |
| `/login` | Staff auth screen | 200 OK | `noindex, nofollow` | **Excluded** | Disallowed in `robots.txt` + `noindex` layout. |
| `/dashboard` | Admin portal hub | Authenticated / 307 | `noindex, nofollow` | **Excluded** | Disallowed in `robots.txt` + server auth redirect + `noindex` layout. |
| `/leads`, `/events`, `/quotations`, `/activity` | Admin operational sub-routes | Authenticated / 307 | `noindex, nofollow` | **Excluded** | Disallowed in `robots.txt` + server auth redirect + `noindex` layout. |
| `/quote/[id]` | Private customer proposals | 200 OK | `noindex, nofollow` | **Excluded** | Disallowed in `robots.txt` + private proposal layout. |
| `/api/**` | Internal API handlers | 404 / 405 | N/A | **Excluded** | Data endpoints. |

---

## 6. Automated Quality Assurance Results

1. **Automated Unit & SEO Tests (`npm test`):**
   - **51 / 51 tests passing** across 7 suites (`tests/seo/sitemap-and-canonical.test.ts` verified 9/9 SEO assertions).
   - Exit code: `0`.
2. **TypeScript Compilation Check (`npm run typecheck`):**
   - `tsc --noEmit` executed with zero errors.
   - Exit code: `0`.
3. **Production Build Validation (`npm run build`):**
   - Compiled in `17.9s`.
   - Prerendered **50 static and SSG routes** cleanly.
   - Generated valid `/robots.txt` and `/sitemap.xml`.
   - Exit code: `0`.

---

## 7. Changed Files Summary

- `src/lib/config/site.ts` (created)
- `src/lib/config/index.ts` (modified)
- `src/app/sitemap.ts` (modified)
- `src/app/robots.ts` (modified)
- `src/app/layout.tsx` (modified)
- `src/app/login/layout.tsx` (created)
- `src/app/login/page.tsx` (modified)
- `src/app/(admin)/layout.tsx` (modified)
- `src/app/(admin)/quotations/[id]/page.tsx` (modified)
- `src/app/plan-your-celebration/page.tsx` (modified)
- `src/components/ui/breadcrumb.tsx` (modified)
- `docs/DEPLOYMENT.md` (modified)
- `tests/seo/sitemap-and-canonical.test.ts` (created)
- `docs/seo-audit/sitemap-fix-report.md` (updated)

---

## 8. Pre-Deployment Sign-Off

- **No Unresolved Defects:** All 28 canonical URLs, sitemap, robots, JSON-LD, and metadata inheritance issues are resolved and verified.
- **Business Brand Preservation:** The name **Haniis Creations** (`Haniis Creations Pvt. Ltd.`) is preserved intact.
- **Zero Production Mutations:** No code has been deployed to production. Deployment remains held pending user instruction.
