# Frontend code audit

Static survey of `src/app/(frontend)/` and `src/frontend/` conducted after the initial design-port commit (`0c97fba`). Every item below was observed directly in the repository and grouped by risk and cleanup impact.

---

## 1. Structural, dead code & duplication smells

- **Unused `breadcrumbs` prop on `PageHero` (`src/frontend/components/PageHero.tsx:8-25`)**: `PageHeroProps` defines `breadcrumbs?: PageHeroBreadcrumb[]`, and templates across the frontend pass `breadcrumbs` (`AcademicCalendarTemplate`, `BrochureTemplate`, `PrivacyTemplate`, `TermsTemplate`, `TeamTemplate`, `SyllabusTemplate`, `TimetableTemplate`, `SitemapTemplate`, `SearchTemplate`, `DynamicPageView`, `SocietyIndexTemplate`, `EventIndexTemplate`, `PlacementIndexTemplate`, `VirtualTourExplorer`), yet `PageHero` never destructures or renders `breadcrumbs`.
- **Duplicate Lexical policy-node renderer (`src/frontend/templates/PrivacyTemplate.tsx:9-124` & `src/frontend/templates/TermsTemplate.tsx:9-124`)**: Both templates copy-paste ~110 lines of nearly identical AST types and traversal helpers (`PolicyNode`/`TermsNode`, `isPolicyNode`/`isTermsNode`, `toPolicyNodes`/`toTermsNodes`, `children`, `nodeText`, `rich`, `splitAtHeading`, `renderInlineParts`, and `policyBody`/`termsBody`), differing mainly by Tailwind color tokens (`blue` vs `indigo`) and card splitting on section 2. Extract a shared parameterized policy-section renderer.
- **Duplicate template & data helpers**:
  - `intakeTotal` / `currentIntake` logic is duplicated verbatim between `src/frontend/templates/ProgrammeIndexTemplate.tsx:13-25` and `src/frontend/templates/ProgrammeTemplate.tsx:19-31`.
  - `KeyFiguresStrip` (`src/frontend/components/KeyFiguresStrip.tsx`) is duplicated inline in `src/frontend/components/placements/PlacementReferenceBody.tsx:26-69`.
  - `documentHref` and enum-to-label (`label()`) formatters are repeated across `EventTemplate.tsx:8-12`, `FacilityTemplate.tsx:8-9`, `PersonTemplate.tsx:7-8`, `ProgrammeTemplate.tsx:8-12`, and `UpdateTemplate.tsx:8`.
  - `published` filter objects and `limit` + `pagination: false` boilerplate are repeated across `src/frontend/data/committees.ts`, `departments.ts`, `events.ts`, `placements.ts`, `programmes.ts`, and `societies.ts`.
- **Duplicate identity facts on society pages (`src/frontend/templates/SocietyTemplate.tsx:153-295,427-432`)**: Renders the same metadata (`Established`, `Department / Branch`, `Society Email`) in the dark hero meta box, again immediately below in the 6-column quick-stats strip, and `Founded` a third time in the sidebar. Furthermore, lines `162-218` and `233-294` render rows unconditionally even when optional fields (`departmentScope`, `email`, `phone`, `officeRoom`/`location`, `student`, `faculty`, `membership`) are absent, and line `187` emits `<a href={undefined}>` when no email is set.
- **Fragmented hero implementations**: Alongside `PageHero` and `CollectionHero` (`src/frontend/components/CollectionHero.tsx`), seven domain templates hand-roll their own `<header className="relative overflow-hidden bg-slate-950 text-white">` hero blocks (`CommitteeTemplate.tsx`, `EventTemplate.tsx`, `FacilityTemplate.tsx`, `PersonTemplate.tsx`, `PlacementTemplate.tsx`, `SocietyTemplate.tsx`, `UpdateTemplate.tsx`). Unify shared dark-hero + metric-strip patterns where layouts overlap.
- **Oversized monolithic components**: Nine files exceed 400 lines because layout, modals, filters, and data adapters are bundled together:
  - `src/frontend/templates/SocietyTemplate.tsx` (811 lines)
  - `src/frontend/components/pages/DynamicPageView.tsx` (759 lines)
  - `src/frontend/components/virtual-tour/VirtualTourExplorer.tsx` (737 lines)
  - `src/frontend/components/pages/FeePaymentPortal.tsx` (628 lines)
  - `src/frontend/components/facilities/FacilitiesExplorer.tsx` (596 lines)
  - `src/frontend/components/site/SiteHeaderView.tsx` (577 lines)
  - `src/frontend/templates/BrochureTemplate.tsx` (486 lines)
  - `src/frontend/components/home/AlumniSection.tsx` (430 lines)
  - `src/frontend/templates/ProgrammeTemplate.tsx` (421 lines)
- **Dead / unreferenced files left from the port**:
  - `src/frontend/data/team.ts` (empty stub with comment and `export {}`)
  - `src/frontend/components/facilities/FacilityDirectory.tsx` (225 lines, zero imports anywhere in `src/`)
  - `src/frontend/components/virtual-tour/VirtualTourGallery.tsx` (135 lines, zero imports anywhere in `src/`)

---

## 2. Styling, CSS & visual-portability smells

- **Unstyled semantic CSS classes missing from `src/app/(frontend)/styles.css`**: Components emit semantic class names that have no corresponding rules defined in `styles.css`:
  - `src/frontend/components/Pagination.tsx:18` (`pagination`)
  - `src/frontend/components/blocks/CalloutBlock.tsx:6` (`callout`, `callout-${block.tone}`)
  - `src/frontend/components/blocks/DocumentListBlock.tsx:16` (`document-list`)
  - `src/frontend/components/blocks/EmbedBlock.tsx:10` (`embed`, `embed-${block.provider}`)
  - `src/frontend/components/blocks/LinkListBlock.tsx:6` (`link-list`)
  - `src/frontend/components/blocks/MediaBlock.tsx:8` (`page-media`)
  - `src/frontend/components/blocks/RichTextBlock.tsx:6` (`content-section`, `rich-text-section`)
  - `src/frontend/components/blocks/TableBlock.tsx:5` (`table-container`)
- **Undefined animation utility classes**: `animate-slide-up` (`CampusGallery.tsx:197`, `VirtualTourExplorer.tsx:665`) and `animate-scale-up` (`AlumniSection.tsx:265`) are not defined in `src/app/(frontend)/styles.css` (which only defines `animate-fade-in`, `animate-scale-in`, `animate-backdrop-fade`, and `animate-ticker-up`).
- **Invalid Tailwind palette shade tokens**: `text-indigo-650` (`src/frontend/templates/SitemapTemplate.tsx:10-11`, and also in seed `src/seed/reference-data/pages/aboutData.ts:575`) and `text-slate-850` (`src/frontend/templates/SitemapTemplate.tsx:70`, `src/frontend/components/site/HeaderSearchDialog.tsx:182`) use non-standard `-650` / `-850` shades absent from Tailwind's default palette.
- **Layout-coupled sticky offsets & hardcoded inline styling**:
  - `FacilitiesExplorer.tsx:125` hardcodes `top-[68px] ... xl:top-[128px]` for sticky tabs coupled to `SiteHeaderView` height, and `SiteHeaderView.tsx:540` hardcodes `pt-32 pb-16` for the mobile drawer.
  - Inline font families (`font-[Libre_Baskerville,serif]` / `font-['Libre_Baskerville',serif]`) are repeated across `SiteHeaderView.tsx:346`, `SiteFooterView.tsx:119`, `SocietyDirectory.tsx:32,138`, `VirtualTourExplorer.tsx:241`, `PlacementReferenceBody.tsx:56`, `KeyFiguresStrip.tsx:75`, `DirectoryMetrics.tsx:81`, and `FeePaymentPortal.tsx:240` instead of a theme token/utility.
  - `AdvantageSection.tsx:91,108,181` mixes hardcoded hex palette values (`#9E7B56`, `#F2ECE1`, `#E4D9C8`) with inline `style={{ backgroundImage: 'url(' + JSON.stringify(src) + ')' }}` instead of theme tokens and `CmsImage`.
- **Raw `<img>` and font rule suppressions**:
  - Nine files suppress `@next/next/no-img-element` (`CmsImage.tsx`, `AlumniSection.tsx`, `CampusGallery.tsx`, `HomeNewsroom.tsx`, `HeaderSearchDialog.tsx`, `SiteFooterView.tsx`, `SiteHeaderView.tsx`, `SocietyDirectory.tsx`, `VirtualTourExplorer.tsx`), while `PageHero.tsx:31` and `TeamTemplate.tsx:118,172,236` render raw `<img>` tags directly instead of sharing `CmsImage` or migrating verified assets to `next/image`.
  - `src/app/(frontend)/layout.tsx:35` loads Google Fonts via `<link>` with `eslint-disable-next-line @next/next/no-page-custom-font` instead of `next/font/google`.

---

## 3. CMS boundary leaks & hardcoded prototype content

- **Mock receipt database and hardcoded fee copy (`src/frontend/components/pages/FeePaymentPortal.tsx:28-82,163-190,418-489`)**:
  - Embeds `SAMPLE_RECEIPTS` (`'00115002720'`, `'00215002720'`), `'Student Demo'`, `'accounts@msit.in'`, `'Academic session 2026-27 admission/tuition charges.'`, and subtracts a hardcoded `₹5,000` exam/library fee (`viewingReceipt.amount - 5000`) inside a production client component. Either back receipts with a real API or mark/disable the unimplemented receipt lookup truthfully per `docs/FRONTEND_DESIGN_PORT.md`.
  - Hardcodes `"Pay Annual Academic Fees Online"` heading/intro in JSX rather than sourcing from `feePortalData`.
- **Hardcoded institutional copy & media in ported templates**:
  - `src/frontend/components/virtual-tour/VirtualTourExplorer.tsx:274,289,296,299`: Hardcodes the YouTube walkthrough video URL/thumbnail (`WY6dTTsE4cY`) directly in JSX rather than reading from `VirtualTourPage` CMS fields.
  - `src/frontend/components/societies/SocietyDirectory.tsx:240-257`: Hardcodes the `"Want to start a new student club or initiative?"` callout and `/contact` link in JSX.
  - `src/frontend/templates/BrochureTemplate.tsx:105-107,346-396`: Hardcodes the Delhi Quota (85%) / Outside Delhi (15%) eligibility rules, `"CET Code 150"`, `"Official GGSIPU Affiliated Document"`, and footer advisory text in JSX instead of `brochureData`.
  - `AcademicCalendarTemplate.tsx`, `TimetableTemplate.tsx`, `SyllabusTemplate.tsx`, `PrivacyTemplate.tsx`, `TermsTemplate.tsx`, and `TeamTemplate.tsx` hardcode hero titles/accent titles, section headings/subtitles, fallback descriptions, fallback image paths (`/campus/students-coding-lab.jpg`, `/campus-hero.webp`), and footer notes in JSX rather than Payload fields.
- **Inconsistent CMS hero image lookup (`src/frontend/templates/FacilityIndexTemplate.tsx:20`)**: Reads only `page.legacyHeroImageUrl` and ignores uploaded `page.heroImage` media, unlike `src/frontend/templates/PeopleIndexTemplate.tsx:22-26`.
- **Unresolved header TODO (`src/frontend/components/SiteHeader.tsx:7-8`)**: Notes that `SiteSettings` `announcements` and `affiliationSummary` have no header slot yet.

---

## 4. Security & trust boundaries

- **Unsanitized `dangerouslySetInnerHTML`**:
  - `src/frontend/components/blocks/PageBlocks.tsx:34` injects `block.html ?? ''` (`rich-html` blocks).
  - `src/frontend/components/pages/DynamicPageView.tsx:578,648,731` injects `bulletPoints[].label` (`labelText`) and `referencePresentation.sidebarHtml` directly into the DOM.
  - Because `Pages` can be edited in the CMS, these fields lack an HTML sanitizer/allowlist at the write hook or render boundary, and `<a href>` tags inside `rich-html` / `sidebarHtml` bypass `findSafeHref`.
- **Unrestricted iframe origins (`src/frontend/components/blocks/EmbedBlock.tsx:5,12-17`)**: Accepts any `http:`/`https:` URL via `findSafeHref(block.url)` in `<iframe src={url}>` without validating hosts against `block.provider` (`youtube`/`google-maps`) or adding a `sandbox` attribute. (`CampusGallery.tsx:206` and `VirtualTourExplorer.tsx:674` also retain deprecated `frameBorder="0"` attributes.)
- **Unvalidated / empty link destinations**:
  - `src/frontend/components/CmsLink.tsx:6-29,45-50`: Constructs `pageHref` directly from `/${page.slug.replace(/^\/+/, '')}` without passing through `findSafeHref`.
  - `src/frontend/components/home/AlumniSection.tsx:179-181,192-194,338-370`: Guards on raw `t.socials?.linkedin` / `github` / `email` truthiness before calling `findSafeHref(...)` inside `href={...}`, so disallowed URLs render unlinked `<a>` elements instead of omitting them (compare `PersonTemplate.tsx:224-225` and `CommitteeTemplate.tsx:163-164`).

---

## 5. Correctness, client state & data-fetching smells

- **Literal HTML entity string rendered in UI (`src/frontend/components/home/AlumniSection.tsx:160`)**: Interpolates `` `${t.role} &bull; ` `` inside a JavaScript template literal, displaying literal `&bull;` characters rather than `•`.
- **Broken stretched card link (`src/frontend/components/facilities/FacilitiesExplorer.tsx:229-260`)**: Uses `<Link className="after:absolute after:inset-0">` inside `<article>` that omits `relative`, while its parent `<h3>` has `relative` (restricting `after:inset-0` to the heading text instead of the card) alongside a separate `"View specifications"` `<button>` on line `254`.
- **Laboratory tab count / denominator mismatch (`src/frontend/components/facilities/FacilitiesExplorer.tsx:188-192,204-208`)**: Displays `Showing {filteredFacilities.length} of {facilities.length} facilities` and `All {facilities.length}` even though the Laboratories tab filters out non-laboratory records (`facility.type !== 'laboratory'`, line `85`).
- **Mismatched social link icon (`src/frontend/components/placements/PlacementCommittee.tsx:341`)**: Renders a `<Linkedin>` icon for every `profileLinks` entry regardless of target site or label, and leaves a stray `{' '}` whitespace literal on line `307`.
- **Corrupted ellipsis character (`src/frontend/data/home-stories.ts:62`)**: `plainText.slice(0, 180).replace(/\s+\S*$/, '') + ''` contains a literal U+FFFD replacement character (``) instead of `'…'`.
- **Timezone-less date formatting & brittle date parsing**:
  - `PlacementTemplate.tsx:108`, `UpdateIndexTemplate.tsx:10`, and `UpdateTemplate.tsx:45` call `.toLocaleDateString('en-IN', ...)` without `timeZone: 'Asia/Kolkata'` (unlike `EventTemplate.tsx:16-17` and `ProgrammeTemplate.tsx:15`), risking off-by-one date shifts on UTC servers.
  - `HomeNewsroom.tsx:265,296` parses pre-formatted US date strings (`split(' ')`, `split(', ')[1]`) instead of reading ISO dates.
- **Hydration & effect lifecycle smells**:
  - `src/frontend/components/accessibility/AccessibilityProvider.tsx:217-226`: Reads `window.localStorage` during the initial `useState` initializer in a client component (SSR/client hydration mismatch risk) and calls `parseInt` without an explicit radix (`122-207`).
  - `src/frontend/components/site/BackToTop.tsx:18` and `src/frontend/components/home/Announcements.tsx:25`: Call `setState` synchronously inside `useEffect` on mount (`toggleVisibility()`, `update()`).
  - `src/frontend/components/site/SiteHeaderView.tsx:242-248`: Schedules `hoverTimeout` timeouts without clearing pending timers on unmount.
  - `src/frontend/components/placements/PlacementCommittee.tsx:45-47`: Runs `triggerRef.current?.focus()` whenever `!selected` changes, including initial mount if ref is set.
- **Client `<a>` links used for internal routes**: `CmsLink.tsx:45-50`, `Announcements.tsx:82-89` (which also sets `rel="noopener noreferrer"` unconditionally even when `target` is `undefined`), `CampusGallery.tsx`, and `PlacementReferenceBody.tsx` render `<a href>` for internal Next.js routes instead of `<Link>`.
- **Homepage newsroom draws only from section-limited `updateSections` (`src/frontend/data/site.ts:157-178`)**: `findHomepage` builds `stories` from `[...updates.values()]` (each section sliced to `itemLimit`, default 5) plus 100 events, rather than querying published `Updates` independently. Tabs, search, and `"Show N more"` in `HomeNewsroom` only see the updates selected for the section lists.
- **Over-fetching & query inconsistencies**:
  - `src/frontend/data/sitemap.ts:10-40`: Queries 10 collections with `pagination: false` and no `select`, hydrating full documents (including rich text, JSON profiles, and photo arrays) just to read `slug`, `title`/`name`, and `updatedAt`.
  - `src/frontend/data/people.ts:55-57`: `findPeopleByType` calls `findPeople()` (all published `People` at `depth: 2`, `pagination: false`) and filters in JavaScript instead of querying Payload with a `where` clause.
  - `src/app/(frontend)/placements/page.tsx:12-20`: Calls `findPeople()` (every published person at `depth: 2`) only to match committee/coordinator names in memory.
  - `src/frontend/data/site-search.ts:21-60`: `searchAnswers` loops sequentially through paginated `Pages` (`limit: 100`) on every search request; consider caching normalized FAQ pairs or narrowing the query.
  - `src/frontend/data/updates.ts:7-18` vs `34-46`: `findUpdates` filters out expired updates (`expiryDate <= now`), while `findUpdateBySlug` loads any published update regardless of `expiryDate`.
  - `committees.ts`, `departments.ts`, `facilities.ts`, `programmes.ts`, `societies.ts` use hardcoded `limit: 100` / `limit: 500` caps with `pagination: false`.
- **TypeScript & `CODE_STYLE.md` convention drifts**:
  - `docs/CODE_STYLE.md` discourages `as` casts and nested ternaries, but ported components still use `as` assertions (`FacilitiesExplorer.tsx:402`, `EventsPortal.tsx:32`, `DynamicPageView.tsx:108,218`, `SocietyTemplate.tsx:449-450`, `SiteHeaderView.tsx:465`) and nested ternaries (`DynamicPageView.tsx`, `FeePaymentPortal.tsx`).
  - Several lists use array-index React keys (`key={index}` / `key={idx}` / `key={i}`) on rendered collections (`HomeTemplate.tsx:140`, `SearchTemplate.tsx:129,153`, `SocietyTemplate.tsx:455,644,697,718,737,761,779,796`, `CommitteeTemplate.tsx:59`, `AdvantageSection.tsx:107`).

---

## 6. Accessibility & HTML semantics smells

- **Nested `<main>` landmarks**: `src/app/(frontend)/layout.tsx:45` wraps page content in `<main id="main-content">`, yet both `src/frontend/components/pages/DynamicPageView.tsx:39,184,229` and `src/frontend/templates/UpdateTemplate.tsx:56` render a second `<main>` inside it.
- **Incomplete modal / dialog accessibility**:
  - `FacilitiesExplorer.tsx:443-593` (`selectedLab` modal): Lacks `Escape` key handler, `aria-labelledby`, `document.body.style.overflow` lock, `Tab` focus trap, and focus restoration.
  - `VirtualTourExplorer.tsx:648-734` (lightbox): Handles `Escape`/arrow keys, but omits `document.body.style.overflow` lock, `Tab` focus trap, and focus restoration.
  - `TeamTemplate.tsx`, `AlumniSection.tsx:256-427`, `CampusGallery.tsx:183-239`, `HeaderSearchDialog.tsx`, and `AccessibilityProvider.tsx`: Do not trap `Tab` focus inside the dialog or restore focus to the opener on close; `SiteHeaderView.tsx:209-214`, `AlumniSection.tsx:72-82`, `CampusGallery.tsx`, and `HeaderSearchDialog.tsx` reset `document.body.style.overflow = ''` unconditionally on cleanup without restoring prior scroll lock state.
- **Non-native interactive elements**:
  - `ExploreBanner.tsx:16-28` (`<div role="button" tabIndex={0}>` instead of `<button type="button">`).
  - `DynamicPageView.tsx:616-626` (`<div role="button" tabIndex={0}>` wrapping a child `<button>`).
  - `CampusGallery.tsx:95-107` (`<div role="button" tabIndex={0}>`).
  - `AlumniSection.tsx:113-116` (clickable card `<div>` without role/keyboard handler, wrapping nested `<button>` and `<a>` links).
  - `AdvantageSection.tsx:166-176` (clickable card `<div>` without role/keyboard handler, wrapping a `<CmsLink>`).
  - `VirtualTourExplorer.tsx:287` (clickable video thumbnail `<div>` without role/keyboard handler).
  - `SiteHeaderView.tsx:36-49` (nested dropdown submenu via hover/focus `<div>` without toggle `<button>` or `aria-expanded`).
- **Buttons without `type="button"`, missing labels, and hidden interactive controls**:
  - Many non-submit `<button>` elements omit `type="button"`, risking form submission if nested in `<form>`: `SiteHeaderView.tsx:392,405,415`, `AlumniSection.tsx:169,213,227,244,270,417`, `AdvantageSection.tsx:223,236,249`, `VirtualTourExplorer.tsx:271,333,344,366,428,459,478,490,504,537,611,656,691,702`, `BackToTop.tsx:31`, `CampusGallery.tsx:189`, `HomeNewsroom.tsx:154,185,200,310`, and `AccessibilityProvider.tsx:122-207`.
  - `VirtualTourExplorer.tsx:451-465`: Photo archive search `<input>` has no `<label>` or `aria-label`, and its icon-only clear `<button>` (line `459`) lacks an accessible name (`aria-label`).
  - `BackToTop.tsx:31-38`: Stays in the tab order (`opacity-0 pointer-events-none`) when hidden without `aria-hidden={!isVisible}` / `tabIndex={isVisible ? 0 : -1}`.
  - `ProgrammeTemplate.tsx:263,280,298`: Applies `list-none` on `<summary>` elements without providing a visual disclosure chevron/indicator.
- **Disabled link styling mismatch (`src/frontend/templates/SocietyTemplate.tsx:126-135`)**: When `joinHref` is `undefined`, the `<a>` keeps full primary gradient hover/active styling while setting `aria-disabled={true}`. Render an explicit disabled control or omit the CTA when no destination exists.
- **Skipped heading hierarchy**: `PlacementCommittee.tsx:45-47,129-136` (`h3` -> `h5`), `PlacementReferenceBody.tsx` (`h2` -> `h4`), `SocietyDirectory.tsx:147,196,242` (`h1` -> `h3` -> `h4`), and `FacilitiesExplorer.tsx:243,293,367,466,528` (`h1` -> `h3` -> `h4`).

---

## 7. Routing, metadata & sitemap coverage smells

- **Missing homepage metadata (`src/app/(frontend)/page.tsx`)**: Unlike every other static route under `src/app/(frontend)/`, `HomePage` exports no `metadata` (missing explicit canonical `/` and homepage description).
- **Redundant static route (`src/app/(frontend)/placements/internship-cell/page.tsx`)**: Duplicates `findPageBySlug('placements/internship-cell')` + `<GenericPageTemplate page={page} />` even though `src/app/(frontend)/[...slug]/page.tsx` already resolves `placements/internship-cell` (with richer `referencePresentation.seoDescription` metadata).
- **Search query min-length mismatch across UI, SSR page & API**: `src/app/api/search/route.ts:7` rejects queries shorter than 2 characters, whereas `src/app/(frontend)/search/page.tsx:14-15` runs `searchSite` and `searchAnswers` even on `""` or 1-character queries, and `src/app/(frontend)/not-found.tsx:34-40` allows 1-character form submissions.
- **XML & HTML sitemaps omit static hub routes (`src/app/sitemap.ts`, `src/frontend/data/sitemap.ts`)**: `sitemap.xml` only includes `/` and published collection documents, omitting static directory/hub routes such as `/departments`, `/programmes`, `/people`, `/people/leadership`, `/people/governance`, `/people/administration`, `/placements`, `/facilities`, `/committees`, `/committees/grievance-redressal`, `/societies`, `/events`, `/updates`, `/news`, `/notices`, `/achievements`, and `/virtual-tour`.
