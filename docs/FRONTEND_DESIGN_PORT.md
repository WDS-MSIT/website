# Frontend design port

The application under `../msit-website-reference/` is the visual specification for the public website. It is not a second production frontend. Production pages live under `src/app/(frontend)/` and `src/frontend/`, and they read published Payload records through the Local API.

## Exact-copy contract

Port the reference implementation. Do not design a similar page.

Preserve these parts unless the user approves a change:

- The component and HTML hierarchy.
- Every `className`, CSS rule, breakpoint, dimension, and spacing choice.
- The section order and the number of visible items.
- The selected assets, image crops, icons, and fonts.
- Menus, tabs, filters, carousels, dialogs, transitions, hover states, focus states, loading states, and empty states.
- The initial viewport composition at desktop, tablet, and phone sizes.

The port may change these implementation boundaries:

- Replace React Router APIs with Next.js APIs.
- Fetch Payload data in a server component.
- Pass a serializable view model into an interactive client component.
- Replace hardcoded values with fields from Payload.
- Replace reference asset paths with Media or Documents URLs that serve the same files.

Do not change presentation code to make CMS integration easier. Add a small adapter that maps Payload records to the prop shape expected by the copied component.

## Page workflow

For each route:

1. Identify the reference route, component tree and responsive rules in the external source.
2. List its sections, interactive states, visible content, and assets.
3. Copy the reference component into the active frontend. Keep the markup and classes intact.
4. Replace routing and runtime-specific APIs without changing the rendered result.
5. Match every visible fact, link, image, and label to a Payload field.
6. If Payload cannot express a value, add a field, migration, seed value, source, and review state.
7. Seed the same content and ordering that the reference uses.
8. Compare markup, classes, styles, assets, breakpoints and interaction logic directly with the reference source.
9. Fix every unapproved difference before moving to the next route.

If a control has no production workflow, preserve its visual state without claiming that it works. Disable it and explain the missing workflow, or ask for a product decision. Do not remove it.

## Definition of done

A page is complete only when all of these statements are true:

- The reference and active page use the same baseline content and assets.
- The copied source preserves the reference markup, CSS and responsive breakpoints.
- Menus, tabs, filters, carousels, dialogs, transitions, and keyboard states match.
- Payload owns every visible content claim.
- The route uses Next.js and Payload without runtime imports from `../msit-website-reference/`.
- TypeScript, lint, tests, and the production build pass.
- The port document lists every intentional difference, and the user has approved each one.

TypeScript, lint, tests, the build, and HTTP 200 responses do not prove visual equivalence.

## Approved differences

There are no approved visual differences by default. Add an entry only after the user approves it. Each entry must name the route, the reference behavior, the active behavior, the reason, and the approval date.

## Status of the current phase list

### Source-port code completion, 2026-12-12

- Wired `BrochureTemplate` (`/admissions/information-brochure`), `PrivacyTemplate` (`/privacy`), `TermsTemplate` (`/terms`), and `TeamTemplate` (`/team`) in `src/app/(frontend)/[...slug]/page.tsx`, extracted `src/frontend/components/KeyFiguresStrip.tsx`, and added `seoDescription`, `layout`, `statsStrip`, `sidebarHtml`, `metrics.url`, `metrics.description`, `teamMembers`, `brochureData`, `fees`, `catalog`, and `RichHtmlBlock` (`rich-html`) to `Pages` (`src/collections/Pages.ts`, `src/blocks/pageBlocks.ts`, `src/frontend/components/blocks/PageBlocks.tsx`, `src/payload-types.ts`).
- Ported `GenericPageTemplate.tsx` (`src/frontend/components/pages/DynamicPageView.tsx` plus deterministic server-side `h3`/`h4` ID and TOC extraction via `src/frontend/data/slugify.ts`) to match `../msit-website-reference/pages/DynamicPage.tsx`, including `PageHero`, `KeyFiguresStrip`, full-width key-figures grid, sticky sidebar with `ResizeObserver`/scroll positioning and `"On this page"` scrollspy, FAQs accordion, interactive `Key Highlights`, custom `sidebarHtml`, `Questions?` CTA, and the `about/smes` redirect card.
- Ported `FeePaymentPortal` (`src/frontend/components/pages/FeePaymentPortal.tsx`) for `students/online-fee` and `NewslettersMagazines` (`src/frontend/components/pages/NewslettersMagazines.tsx`) for `publications/magazines`, both driven by Payload fields on `Page.referencePresentation`.
- Detached `src/seed/` from `../msit-website-reference/` by moving the pure reference data modules into `src/seed/reference-data/` (`types.ts`, `newsData.ts`, `pageWidgets.ts`, `pagesData.ts`, `facultyData.ts`, `societiesData.ts`, `photosData.ts`, `virtualTourData.ts`) and updating all seed scripts (`committees.ts`, `pages.ts`, `people.ts`, `reference-content.ts`, `societies.ts`, `updates.ts`, `virtual-tour-page.ts`) so zero files outside `../msit-website-reference/` import from `../msit-website-reference/`.
- Reconciled `src/seed/pages.ts` (including `/team`, `privacy`, `terms`, `admissions/information-brochure`, `students/online-fee`, `publications/magazines`, and `rich-html` blocks plus metadata for the informational pages) and added prototype path redirects in `src/seed/redirects.ts`.
- Fixed static TypeScript and React lint issues in `src/frontend/data/site-search.ts`, `FacilitiesExplorer.tsx`, `PeopleDirectory.tsx`, `HeaderSearchDialog.tsx`, `SocietyDirectory.tsx`, `VirtualTourExplorer.tsx`, and `SitemapTemplate.tsx`.
- Verified on Node 24.24.0 and PostgreSQL 17 with a frozen pnpm install. All 29 migrations applied to an empty database. The seed and isolated demo publication completed. Generated Payload types and admin imports, Next.js route type generation, strict TypeScript, zero-warning ESLint, all five tests, and the production build passed. Webpack reported a compilation warning.
- The opening animation and remaining portrait/archive assets are still pending.

### Source-port implementation, 2026-12-04

The homepage now follows the reference sequence from the newsroom through the advantage card stack, programme grid, alumni carousel and campus gallery. Placement outcomes remain available on the placements routes. Alumni profile copy, social destinations and imported reference claims belong to the Homepage global. The draft seed records their source and review state. The archive CTA links into the virtual-tour archive, and older homepage records can still open their configured video.

The header now has desktop and mobile search triggers, a keyboard shortcut and an inline search dialog backed by published Payload records. The footer, accessibility settings and back-to-top control also have source-port changes. The opening animation, reference search quick answers and remaining route templates still need reconciliation. The original portrait and campus photo paths in the seed still need their assets imported. Existing edited records retain their values. The alumni migration was generated offline and has not been applied as part of this pass. Runtime and presentation checks for these changes are pending.

### Homepage source comparison, 2026-12-02

The active hero, alert strip, newsroom and announcements sidebar now use the reference JSX. A source comparison checked the order, nesting, IDs and class expressions of 101 elements, accounting for the image and link adapters. The homepage uses the reference campus hero asset. Local browser checks against a freshly seeded PostgreSQL database exercised the hero, newsroom filters, empty state, expansion and ticker controls at 1440×900, 768×1024 and 390×844.

These checks cover those four sections. The header still has a different desktop search control and lacks the reference mobile search trigger. The sections below the newsroom and the shared footer still require source reconciliation. Newsroom content also depends on the published CMS records and homepage selection limits. The search feedback links to site search without repeating the prototype's unverified page-count claim.

The phase notes below record CMS modelling and implementation work. They do not prove that a page matches the reference. Recheck every phase against the exact-copy contract before marking the frontend port complete.

Reference claims may be imported only as CMS records with an explicit source and review state. Do not hardcode them as JSX fallbacks or silently discard them.

## Phases

### Phase 1: Homepage foundation

- Full-height institutional hero using dedicated CMS-owned image and alternative text.
- Alert strip and announcement panel using Site Settings announcements.
- News, notices, and achievements using the Updates collection.
- Redesigned header and footer using Site Settings rather than hardcoded prototype fallbacks.
- Campus tour using the existing Homepage global.

### Phase 2: Institutional story and programmes

- Institutional advantage copy, feature claims and highlight-card claims stored in the Homepage global with source provenance and an unreviewed state.
- Programme presentation from the Programmes collection, including card descriptions, establishment years, specializations and intake rows.
- Homepage programme section settings stored in the Homepage global.

### Phase 3: Placement outcomes

- Placement section copy, selection mode, item count and destination stored in the Homepage global.
- Figures, status, evidence and review metadata continue to come from Placement Years rather than being copied into the Homepage global.
- The homepage shows the latest published years by default and supports an explicitly ordered manual selection.

### Phase 4: Campus storytelling

- Campus gallery heading, introduction, category, card description, destinations, calls to action, and video remain owned by the Homepage global.
- Gallery imagery can use reviewed Media records or temporary legacy image URLs until object-storage migration is complete.
- The public gallery supports category filtering and an accessible image viewer without moving CMS reads into the browser.
- Facilities and Events continue to own their domain records. Homepage gallery cards do not duplicate those records unless an editor deliberately adds a destination to one of them.

### Phase 5: Departments and people

- Department index cards use the Departments collection for names, codes and summaries.
- Department detail pages derive their programme, people and facility counts from published related records. These figures are computed at request time rather than copied into editable claims.
- The people directory supports client-side search and filters over the published People records already delivered by the server. Names, designations, photos and department memberships remain CMS-owned.
- Person profile pages present only the roles, qualifications, biography, contact details and reviewed or legacy profile links available on each People record.
- The reference directory's faculty total, publication total, core-department count and average-experience claim are stored on the People directory global with an unreviewed status and source reference. Editors can revise or remove them without a frontend change.
- Reference research interests, course contributions, profile metrics and valid scholarly or social links are stored on People records with reference-source provenance. Broken `#` placeholder links are retained only as documented reference artifacts and are not rendered as functional links.

### Phase 6: Programmes

- The programme directory groups published programmes by their related department and derives the programme, department, intake and focus-area figures from those records.
- Programme cards use the existing degree, level, duration, intake, establishment year, focus areas and short description fields. No duplicate listing fields were added for the frontend.
- Detail pages retain the reference site's dark academic hero, key-figure strip and sticky section navigation while presenting dense outcomes through expandable sections.
- Curriculum documents, temporary legacy resources and accreditation evidence remain owned by each Programme record. The frontend does not copy or reinterpret those claims.
- No schema expansion was required in this phase because the existing Programme collection already expresses the visible reference experience.

### Phase 7: Societies

- The society directory keeps the reference hub's searchable, compact card layout while reading names, summaries, dates and ordering from published Society records.
- Reference directory figures are stored in the Reference Content global with source provenance and an unreviewed status; record-derived figures remain visible separately.
- Prototype categories are imported into explicit Society categories, and the directory supports category filtering as well as text search.
- Society records now model the full prototype profile: identity, location, detailed profile, activities, calendar, achievements, projects, resources, coordinators, core team, gallery, FAQs, recruitment and external links.
- The original profile JSON remains available as a lossless migration backstop while the normalized fields drive the public page.

### Phase 8: Events

- The events route combines the paginated Event archive with the reference prototype's three festival profiles. Festival claims are CMS-owned, source-attributed and unreviewed rather than silently removed.
- Event cards render the stored status, date, delivery mode, venue, summary, relationships and available imagery. Archive totals come from Payload pagination; page-specific date and report figures are labelled as such.
- Detail pages use the reference site's dark event identity treatment and compact schedule facts while retaining only sections supported by each Event record: report content, organisers, registration URL, reports and gallery.
- Department and society organisers link back to their corresponding public records instead of being flattened into display text.
- Festival dates, venues, programme items, external conference link and sports-registration field configuration live in the Reference Content global. The registration UI is not allowed to claim a successful submission until a storage workflow exists.

### Phase 9: Placements

- The placements route combines the published Placement Year archive with CMS-owned prototype material: headline figures, recruiter identities and logos, training programmes, policies, committee members, faculty coordinators and contact details.
- The archive retains the reference site's prominent outcome strip and card-based records, while each year page uses the same dark domain identity, concise figures and official-record presentation.
- Prototype claims are stored with source provenance and an unreviewed status in the Reference Content global. They are editable without changing the frontend and are not JSX fallbacks.
- Older years without summary statistics remain visible when an official report is available; the interface does not invent figures to fill empty cards.
- Placement Years continue to own official year-wise documents and outcomes; the page global owns only cross-year presentation and reference content.

### Phase 10: Facilities

- The facilities directory presents published laboratories and institute facilities in one searchable, filterable interface. Search includes record names, locations, departments, subject names and codes, and software names.
- Directory figures are derived from Facility records: laboratory count, campus-facility count, represented departments and structured subject entries.
- Facility detail pages retain the reference site's dense specification experience while rendering only CMS-owned descriptions, equipment, laboratory descriptions, subjects, software, gallery media and links.
- The reference prototype's campus claims, library totals, hostel capacity, amenities, facility identities and MOU table are stored in the Facilities Page global with source provenance and an unreviewed status. They remain editable and removable without a frontend change.
- Facility collection records continue to own individual laboratory and campus-facility specifications. Page-level reference material is not hardcoded into the public template.
- The page global deliberately preserves the reference content even where it still needs editorial confirmation; nothing is silently omitted because the earlier schema lacked a field.

### Phase 11: Committees and statutory cells

- Committee records retain their scrape-backed names, members, roles, contacts and official links while gaining the complete reference-page presentation model.
- Anti-ragging, disaster-management, discipline and student-grievance reference pages contribute their hero copy, metrics, policy sections, links and form definitions to matching Committee records.
- Imported reference claims are marked unreviewed and the complete original page object is retained as a lossless migration backstop.
- Public committee pages render the reference guidance alongside the authoritative scraped membership table. Form definitions are visible, but submission is not falsely enabled until a secure case-management workflow exists.
- Committees without a matching reference prototype remain fully usable from their scrape-backed member and resource fields.

### Phase 12: Newsroom and updates

- News, notice and achievement listings retain the scrape-backed Update records while adopting the reference newsroom's visual hierarchy.
- All twenty complete reference newsroom articles are imported into Updates or used to enrich matching records. Their dates, labels, summaries, imagery, article sections, list items, attachments and related links are CMS-owned.
- The complete source article object is retained for lossless reconciliation. Broken placeholder downloads such as `#` remain in that source record but are not presented as working files.
- Reference labels such as event, story, academics, admissions and research remain editable presentation labels without fragmenting the initial Update workflow into additional collections.

### Phase 13: Generic editorial pages

- Generic Pages continue to retain normalized content, tables, links, documents, images and embeds extracted from the legacy HTML snapshots.
- Matching redesigned pages add a separate `referencePresentation` group containing hero content, `seoDescription`, `layout` (`sidebar` / `full`), `statsStrip`, `sidebarHtml`, metrics (with optional `url` and `description`), highlights, FAQs, `RichHtmlBlock` sections preserving prototype cards and `h3` TOC headings, and dedicated structures for `/team`, `admissions/information-brochure`, `students/online-fee`, and `publications/magazines`.
- Prototype-only editorial pages for alumni, IIC, mandatory disclosures, scholarships, SMES, and team are seeded as Page records rather than silently omitted; `[...slug]/page.tsx` routes `admissions/information-brochure`, `privacy`, `terms`, and `team` to their dedicated templates and routes remaining editorial pages through `GenericPageTemplate` (`DynamicPageView`).
- Pages already owned by Departments, People, Societies, Events, Placements, Facilities or Committees are not duplicated in Pages; their prototype content remains the responsibility of the owning domain model.

### Phase 14: Utility experiences

- Site search queries published CMS records across pages, people, departments, programmes, societies, updates, events and facilities. The header and 404 page use the same server-backed search route.
- The human-readable sitemap and the XML sitemap are generated from published CMS records rather than a static reference list.
- The virtual tour is owned by a dedicated global containing the reference metrics, categories, guided locations and all 252 campus archive photographs. Legacy image paths remain editable until Media migration.
- Privacy and terms content are seeded as ordinary Page records, so legal copy is not trapped in frontend components.
- The reference 404 terminal was treated as an interaction reference, not a source of institutional facts. The production 404 retains its two-panel visual idea and useful search/directories without copying fake terminal operations. The 500 state receives a matching production error boundary.

### Phase 15: Shared accessibility and header behavior

- The public layout provides the reference accessibility settings for keyboard focus rings, high contrast, reduced motion and text scaling. Preferences are applied to the document and persisted in local storage; no account or CMS field is required for a visitor preference.
- The settings dialog is opened from the footer, closes with Escape or its backdrop, locks background scrolling while open and exposes real button states to assistive technology.
- The homepage header overlays the hero with the reference transparent treatment, then becomes the standard solid navigation after scrolling or opening the mobile menu. Interior pages retain the sticky solid header.
- Production builds explicitly use Next's webpack builder. Next 16.3.3 Turbopack panics while evaluating the shared stylesheet with the locally installed Node 24.12.0, while the webpack build completes all application routes successfully.

### December 9 source port

- The human-readable sitemap uses the reference PageHero, filter bar, responsive link grid, and empty state. Groups and destinations come from the existing published-record sitemap query.
- The header and full search page share the Page FAQ lookup. The full search page uses the reference answer, faculty, navigation, and update cards. Person records and update types are grouped at the presentation boundary, preserving published entity URLs.
- The society index uses the reference hero and directory with animated CMS metrics, category filters, and search. The current collection supplies logo text or symbols, category, and sort order. Featured placement and logo media still need a content model.
- The virtual tour uses the reference walkthrough banner, hotspot and archive tabs, category filters, photo cards, pagination, and keyboard-operated media viewer. The global supplies the tour records and archive metadata. Both archive query aliases and the homepage archive fragment are supported.
- Three alumni portraits and the two avatar fallbacks were copied from the repository's seed media to their original public paths. Four alumni portraits and the homepage archive photo paths still need the original files.
- The opening animation and session lifecycle are staged under `docs/drafts/intro-port`. Production integration still requires `gsap` and `@gsap/react` in the project dependencies and lockfile.
- This pass covers source changes only. Runtime behavior and rendered parity remain unverified.

### Subsequent pages

Run the full seeded application for visual and route reconciliation, then audit legacy-path redirect coverage before treating the port as complete. See [`docs/FRONTEND_CODE_AUDIT.md`](FRONTEND_CODE_AUDIT.md) for the static code-smell and technical-debt inventory identified across `src/app/(frontend)/` and `src/frontend/`.

## Known reference inconsistencies

- The reference app uses React Router and browser-side fetching; production uses the Next.js App Router and server-side Payload Local API.
- Reference homepage claims may be uncertain. They are retained as unreviewed CMS content with source metadata, so editors can confirm, revise, reject, or remove them without changing frontend code.
- Reference transitions and client-only galleries have been reimplemented inside the active frontend where they represent real behavior. They still require browser and reduced-motion review against seeded content.
- Reference images are candidates, not automatically approved Media records. Legacy public URLs remain temporary until the storage migration is performed.
- The Reference Content global retains the original placement, event and society data objects as a lossless backlog in addition to normalized fields. This is deliberate: normalization can proceed without losing a prototype claim that has not yet received a dedicated field.
