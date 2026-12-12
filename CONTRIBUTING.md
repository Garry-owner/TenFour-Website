# TenFour website contributor instructions

Read [Website architecture and development standard](#architecture) before changing this repository. It applies to people and coding assistants. Check the current TenFour Master Archive for business decisions and outstanding work. If unavailable, identify any decisions you cannot verify. Never put private archive contents into public code.

1. Identify affected routes, existing work and the exact starting commit. Preserve unrelated edits. Back up and verify recovery before changing existing assets.
2. Work on an isolated branch. Keep the English and Spanish experiences and both themes in sync. Reuse existing views, translations and design tokens.
3. Use synthetic data and mocked integrations. Never use a real lead, send a message, trigger a live scenario or use production credentials to test a preview.
4. Use the [review checklist](#review-checklist). Record failures and skipped checks explicitly. Stop for conflicting work or failed backup verification.
5. Share a reviewable preview for visual changes. Obtain the owner's explicit approval before production deployment, spending, changing permissions, contacting others or destructive work. Preserve backups. Record verified outcomes and rollback references in the Master Archive.

<a id="architecture"></a>

# TenFour Systems website architecture and development standard

Draft 1 · 12 December 2026 · Baseline 9ad4f0a

**Decision for the redesign.** Keep the existing Next.js App Router, React, TypeScript, Tailwind CSS, pnpm and Netlify deployment. The standalone HTML file is a visual prototype. Implement its behavior in the existing application. Preserve live URLs, contact delivery, customer access and administration.

This is a review draft. Rules below describe intended practice. They do not establish that GitHub checks, branch protection, backup schedules or Netlify settings are enabled.

## Where changes belong

| Concern | Existing location | Rule |
|---|---|---|
| English and Spanish routes | app/ and app/es/ | Keep route files thin. Each pair supplies the locale to one shared view. |
| Layout and navigation | app/layout.tsx, components/site-header.tsx, components/site-footer.tsx | Reuse the site shell, skip link, language switch, theme toggle and footer. |
| Marketing pages | components/views/ and components/home/ | Keep page composition in views. Extract repeated patterns into shared components. |
| Content | lib/copy/en.ts, lib/copy/es.ts, lib/copy/index.ts | Get both locales through getCopy. Match keys, links, placeholders and meaning. |
| Appearance | app/globals.css, components/ui/, components/brand-logo.tsx, public/ | Change semantic tokens and shared components before adding local styles. |
| Local search | app/service-areas/data.ts, lib/seo.ts, components/structured-data.tsx | Generate paired localized pages and metadata from verified facts. |
| Lead intake | components/demo-form.tsx, app/api/contact/route.ts, lib/contact-guard.ts | Keep validation and provider calls server-side. Preserve the request and response contract. |
| Restricted data | app/admin/, app/portal/, app/api/admin/, app/api/portal/, lib/admin/ | Keep authorization on each server operation. Keep customer records out of public rendering, caches and analytics. |
| Persistence | db/, netlify/database/migrations/ | Review schema changes separately. Never apply a production migration as a preview test. |

## A repeatable way to add products

Keep one application until a separate deployment solves a measured problem. Add a second service via a stable product identifier with paired localized copy, shared pricing data and a shared page view. Keep Roger-specific copy in the Roger experience. Preserve existing paths and add redirects for any intentionally retired URL. Document a change in ownership, operating cost and recovery method before splitting out any new service or subdomain.

**Pricing example.** Prices currently appear inside localized copy. Before changing the offer, introduce one typed catalog at lib/products.ts with stable plan IDs, currency, monthly cents, setup cents and offer eligibility. Keep labels and explanations in each language. Format dollars with Intl.NumberFormat. Render pricing cards, comparisons, calculators that use prices and any structured offers from the same data. Test that both languages show identical amounts and eligibility, including the founding offer. Do not turn proposed prices or limits into promises without approval.

## Interface and brand

- Use the repository T4 lockups and Roger avatar. Keep the mark readable in both themes. The current primary color is #C94A08 in light mode and #FF6B1A in dark mode. Reference the primary and foreground tokens together and test contrast. Historical vehicle concepts are separate from the website palette.
- Use the existing condensed display face for short headings, sans serif for reading, and monospaced text sparingly for labels. Use sentence case for instructions, visible form labels, short paragraphs and descriptive buttons. Keep one obvious primary action per section.
- Build mobile first. At 320 CSS pixels and 200% text zoom, keep essential actions reachable without clipping. Prefer 44-pixel touch targets. Avoid sticky content covering errors, focused controls or the final call to action.
- Target WCAG 2.2 AA. Provide keyboard access, visible focus, semantic headings, sufficient contrast, reduced motion and text alternatives. Keep screenshots supplemental. Provide one-click copying and accessible success feedback for text intended for reuse.
- Set the document language, preserve the equivalent route on a language change, and keep theme choice across navigation. Keep entered form data where practical without persisting personal details in browser storage.

## Leads, privacy and failure handling

Roger follows up by text where permitted. Do not imply voice answering, confirmed appointments or guaranteed revenue. Label illustrations and explain calculator assumptions. Keep the preview form isolated from production, including analytics and notification side effects. Spending and Twilio activity are paused until the owner explicitly resumes them.

Validate, normalize and rate-limit submissions on the server. Keep contact, marketing and SMS permissions distinct. Keep secrets in scoped server configuration. Never commit environment files, webhook addresses containing secrets, credentials or raw customer payloads. Use a request ID for diagnostics. Log outcome, time and provider status without message bodies or personal details.

Keep Make and Zoho behind a server-side boundary. Document the field mapping and responsibility for retries before altering it. Use one submission identifier across retries and deduplicate before creating another record. A failed handoff must show a truthful, recoverable state. Test invalid input, duplicate submission, timeout, retry and confirmed success with mocks. Preview links must never trigger production side effects.

## Performance and search

Prefer server rendering for public content and small client components for the demo, form and calculator. Reserve media dimensions and load below-the-fold assets lazily. The baseline disables Next image optimization. Measure image sizes and host cost before changing that setting. Target mobile LCP at most 2.5 s, INP at most 200 ms and CLS at most 0.1 at the 75th percentile when field data exists. Label lab results separately.

Give each public page a local title, description, canonical URL and reciprocal language alternates. Keep public routes in the sitemap. Keep previews, portal and admin out of search. Index controls never replace authentication. Publish accurate structured data that matches visible content. Create service-area pages only when there is useful local information. Verify claims, statistics and links before release.

## Change and release procedure

1. Read the latest Master Archive and check open branches and pull requests. Record the base SHA. Back up affected assets separately, timestamp them and verify by restoring to an isolated location and comparing contents. Stop if the original changed or verification fails. Follow the owner's Google Drive backup policy for business documents. Never delete older copies.
2. Use a short-lived branch. Keep unrelated refactoring, database work and design changes separate. Reuse the lockfile. Avoid new paid dependencies. Test with non-production data.
3. Run the checks in [the review checklist](#review-checklist). Record the exact commit and results. Require review of the same commit that will ship. If the commit changes, repeat affected tests and preview review.
4. For visual changes, give the owner a phone-friendly preview and screenshots for both languages and themes. Identify what is simulated. Verify preview environment isolation before enabling provider connections. Keep the previous production deploy ID and URL. Design approval alone does not authorize production.
5. After explicit launch approval, release the reviewed commit. Check both homepages, pricing, navigation and access restrictions. Check handoff health without sending real leads. If a critical path breaks, restore the known-good Netlify deploy and verify it. Revert the offending code through review. A site rollback does not restore database records, external scenarios or messages. Use the separately tested recovery plan for those.
6. Record the change, evidence, backup reference, rollback target and unresolved issues in a dated Master Archive entry. Preserve prior entries. Keep technical instructions here and business decisions in the archive.

## First engineering work after review

**Start with a type-check baseline.** The existing tsconfig is strict, but next.config.mjs allows builds to ignore type errors. package.json has no dedicated type-check, lint or test scripts. Run the independent checks first, document existing failures and correct them in a separate branch. Remove the bypass only after a clean check and build. Confirm required checks actually block a failing change before treating the gate as enforced.

Next, centralize plan data and add parity tests. Then port the homepage demo and calculator into the shared views, followed by the preview-only intake flow. Keep working production intake intact until contract tests pass. Review dependencies and failed checks monthly, and repeat restore tests after material infrastructure changes. Revisit this document when a new product, provider or deployment boundary changes the design.

<a id="review-checklist"></a>

# Website review checklist

Copy into the review for each website change. Mark every item passed, failed, skipped with reason, or not applicable. Link evidence without credentials or customer information.

**Change and owner**

**Base and proposed commit**

**Affected routes and integrations**

**Backup location, time and restore evidence**

**Preview link and known limitations**

**Previous production deploy and rollback owner**

## Build checks

Run in a clean, isolated checkout with approved non-production configuration. Stop if a build would contact a live provider. Do not run database migration commands.

```sh
pnpm install --frozen-lockfile
pnpm exec next typegen
pnpm exec tsc --noEmit
pnpm run build
```

A successful build alone cannot establish type safety at the current baseline. Record exit codes separately. List any lint, unit and browser checks actually run. Do not claim that missing tests passed.

## User experience

| Language and theme | Phone 390 px | Desktop 1440 px | Evidence |
|---|---|---|---|
| English light | | | |
| English dark | | | |
| Spanish light | | | |
| Spanish dark | | | |

- [ ] Check 320 px, 768 px and 200% zoom. Verify reading order, focus, skip link, contrast, labels, tap targets and reduced motion.
- [ ] Open home, How It Works, pricing, About, Roger, FAQ, contact, all service areas, privacy and terms in both languages. Switch languages on a deep link and keep the equivalent page.
- [ ] Compare prices, setup fees, founding terms, links, availability and demo disclosures across languages. Change trade and verify matching simulated details. Test calculator zero, default and maximum values.
- [ ] Validate form errors, duplicate clicks, provider failures and success using synthetic data and mocks. Verify zero live messages, CRM writes and Make executions.
- [ ] Check admin and portal isolation, server-side access denial and cross-client separation using isolated test identities. Check no private data reaches the public page.
- [ ] Review canonical URLs, language alternatives, sitemap, structured data, image weight, layout shift and console errors. Record performance measurements and environment.

## Release decision

- [ ] No unresolved critical failures. Document accepted exceptions, owner and follow-up date.
- [ ] Backups verified and previous deploy retrievable. Database and integration rollback covered separately if affected.
- [ ] Owner approved production for this exact revision. Record the decision and date.
- [ ] After release, record observed results and rollback status in the Master Archive.
