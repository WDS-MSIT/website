# Backend, CMS & seed code audit

Static survey of `src/collections/`, `src/globals/`, `src/blocks/`, `src/fields/`, `src/auth/`, `src/access/`, `src/app/` (non-frontend), `src/seed/`, `src/scripts/`, and `src/migrations/` conducted after `0c97fba`. Companion to `docs/FRONTEND_CODE_AUDIT.md`.

---

## 1. CMS schema & database bloat

- **Kitchen-sink `Pages.referencePresentation` group (`src/collections/Pages.ts:55-329`)**: Bundles 15+ unrelated page-specific groups, arrays, and raw HTML fields (`metrics`, `bulletPoints`, `faqs`, `teamMembers`, `brochureData`, `fees`, `catalog`, `sidebarHtml`, `sourceProfile`, plus a duplicate second `content: blocks` field) onto every `Page` document instead of using dedicated blocks or collections. This bloats relational table generation and migration snapshots (`43,339` lines in `src/migrations/20261212_052346_editorial_page_presentation.json`).
- **Unused raw JSON dumps stored & hydrated on reads**:
  - `src/collections/Committees.ts:76-83` (`referenceProfile: json`)
  - `src/collections/Societies.ts:160-167` (`referenceProfile: json`)
  - `src/collections/Updates.ts:75-82` (`referenceProfile: json`)
  - `src/collections/Pages.ts:327` (`referencePresentation.sourceProfile: json`)
  - `src/globals/ReferenceContent.ts:171-193` (`placements: json`, `events: json`, `societies: json`)
  - Neither `src/frontend/` nor `src/app/(frontend)/` ever reads `referenceProfile` or `sourceProfile`, yet collection queries without `select` (`sitemap.ts`, `findSocieties`, `findCommittees`) transfer these JSON blobs alongside structured fields.
- **Parallel legacy + normalized fields across collections**: Almost every schema keeps both normalized fields/relations and transitional `legacy*` URL/link arrays (`documents`/`legacyDocuments`, `reports`/`legacyReports`, `evidenceDocuments`/`legacyEvidence`, `gallery`/`legacyImages`, `photo`/`legacyPhotoUrl`, `detailedProfile`/`legacyProfileUrl`, `logo`/`legacyLogoUrl`, `attachments`/`legacyAttachments`), `SiteSettings.ts:191-198` keeps hidden `footerLinks` alongside `footerColumns`, and `Societies.ts:32,57` duplicates categorization (`category` select + `directoryCategory` text).
- **Repeated schema boilerplate**: `reviewStatus`, provenance fields (`sourceUrl`, `sourceSnapshotFile`, `legacyPath`, `sourceReferences`), `versions: { drafts: true, maxPerDoc: 20 }`, and `access` blocks are copy-pasted across collections and globals instead of composed via shared field factories (`src/fields/`). `src/globals/Homepage.ts:6-20` also defines two identical helper functions (`isManualSection` and `isManualProgrammeSection`).
- **Accumulated pre-launch migration snapshots (`src/migrations/`)**: `59` tracked files under `src/migrations/`, with `.json` schema snapshots totaling `611,591` lines across incremental feature/reconciliation migrations.

---

## 2. Access control, auth & configuration gaps

- **Draft globals allow unauthenticated reads (`read: () => true` + `versions: { drafts: true }`)**: All six globals — `SiteSettings.ts:10-13,262-265`, `Homepage.ts:26-29,550`, `FacilitiesPage.ts:9,85`, `PeopleDirectoryPage.ts:10-12,95-97`, `VirtualTourPage.ts:9,102`, and `ReferenceContent.ts:9,212` — enable version drafts while setting `access.read` to `() => true` (unlike collections, which use `publishedOrSuperadmin` in `src/access/content.ts`), allowing Payload REST callers to query `?draft=true` on globals.
- **`Media` writes left to Payload defaults (`src/collections/Media.ts:3-16`)**: Unlike every other collection (which enforce `superadminOnly` for `create`/`update`/`delete`), `Media` only defines `read: () => true`, permitting any authenticated admin-capable user role to upload, overwrite, or delete media assets.
- **Five unused RBAC roles (`src/auth/roles.ts:1-16`)**: Defines `site-manager`, `department-manager`, `placement-manager`, `society-manager`, and `contributor`, while `src/access/content.ts` only implements `publishedOrSuperadmin` and every collection/global hardcodes `superadminOnly` for mutations (`create`, `update`, `delete`).
- **Starter route & config smells**:
  - `src/app/my-route/route.ts:1-5`: Default Payload starter example route (`{ message: 'This is an example of a custom route.' }`) remains exposed at `/my-route`.
  - `src/payload.config.ts:144`: Falls back `secret: process.env.PAYLOAD_SECRET || ''` silently to an empty string instead of failing fast when unset. Lines `156-190` also register two separate `s3Storage(...)` plugin instances differing only by `clientUploads: true` on `documents`.
  - `src/app/(payload)/custom.scss`: Empty placeholder stylesheet (`0` lines).

---

## 3. Seed architecture & reference-data bloat

- **Heavy duplicate utility code across `src/seed/*.ts`**:
  - `normalizeText` is copy-pasted across **11** seed modules (`committees.ts:53`, `events.ts:129`, `facilities.ts:66`, `homepage.ts:109`, `pages.ts:184`, `people.ts:119`, `placement-years.ts:28`, `programmes.ts:156`, `site-settings.ts:47`, `societies.ts:153`, `updates.ts:77`).
  - `slugify` is copy-pasted across **5** seed modules (`committees.ts:59`, `events.ts:144`, `facilities.ts:92`, `people.ts:125`, `updates.ts:83`) alongside `src/frontend/data/slugify.ts:4`.
  - `decodeCloudflareEmail` is copy-pasted in **4** seed modules (`committees.ts:89`, `people.ts:153`, `site-settings.ts:97`, `societies.ts:159`).
  - `pagesDirectory` path resolution is repeated in **7** seed modules (`committees.ts:34`, `homepage.ts:107`, `pages.ts:35`, `people.ts:92`, `programmes.ts:80`, `site-settings.ts:45`, `updates.ts:60`).
  - Identical `RichTextNode` types and `toRichText` builders are duplicated across **5** modules (`facilities.ts:8,100`, `lab-content.ts:1`, `programmes.ts:7,164`, `societies.ts:23,385`, `updates.ts:10,119`), plus a custom AST builder in `privacy-page.ts:101-125`.
- **Multi-pass create-then-enrich seeders**:
  - `src/seed/societies.ts` (**1,550 lines**): Creates societies from legacy HTML snapshots, then re-queries all societies (`limit: 0, pagination: false`) and performs a second update loop merging `reference-data/societiesData.ts` plus writing the raw `referenceProfile` JSON dump (`lines 1336-1548`).
  - `src/seed/pages.ts` (**726 lines**): Creates pages from HTML snapshots, re-queries all pages (`limit: 0, pagination: false`), runs a second update loop merging `academicResourceSeeds`, a third pass merging `pagesData` + `pageWidgets`, and a fourth pass for `teamPageSeed` (`lines 514-725`) using version/source sentinels inside `sourceProfile`.
- **~15,700+ lines of raw prototype `src/seed/reference-data/`**:
  - Splits prototype constants across 14 files (`facultyData.ts`: 4,821 lines; `photosData.ts`: 3,488 lines; `societiesData.ts`: 1,070 lines; `aboutData.ts`: 974 lines; `quickLinksData.ts`: 960 lines; `academicData.ts`: 898 lines; `campusLifeData.ts`: 784 lines; `admissionData.ts`: 676 lines; `pageWidgets.ts`: 664 lines; `newsData.ts`: 509 lines; `virtualTourData.ts`: 236 lines; `placementData.ts`: 209 lines; `types.ts`: 143 lines; `pagesData.ts`: 19 lines).
  - Contains legacy HTML/UI artifacts baked into CMS seed payloads: an interactive HTML `<input type="email" ... placeholder="rohan@example.com">` inside `src/seed/reference-data/pages/campusLifeData.ts:773`, invalid Tailwind token `bg-indigo-650` in `src/seed/reference-data/pages/aboutData.ts:575`, placeholder URL `https://pawan-singh-portfolio.example.com` in `src/seed/reference-data/pageWidgets.ts:83`, and duplicated festival data (`const events` at `src/seed/reference-content.ts:6-36` alongside `eventsPage.festivals` at `lines 48-135`).
- **Runtime dependence on legacy HTML snapshots (`docs/references/snapshot/pages/`, 46 files)**: Seeders parse static HTML snapshots with `cheerio` on every seed run rather than reading consolidated structured seed data.
- **Transitional draft-era publishing scripts (`src/scripts/publish-demo.ts`, `src/seed/publish-seed-drafts.ts`)**: All seeders now write `_status: 'published'` directly on insert/update alongside `publishSeedDrafts(...)`, leaving `src/scripts/publish-demo.ts` (148 lines, using a hardcoded `limit: 10_000` update batch) redundant for clean seeds. Also note an `as` cast in `src/seed/pages.ts:679` (`sourceProfile as Record<string, unknown>`).
