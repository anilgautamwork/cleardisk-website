## Current website verification — 2 December 2026

Production remains Worker **1fc7918e-813c-4555-b2f3-053256d88fc2**, application source **9a13295**, after the separate December 1 consolidation. Sitemap has **134 URLs**. The backup-first `/clean-mac-before-selling` guide is live; 16 merged guides redirect, 11 held guides return 404 and 26 removed guides return 410. The [December 1 list](seo/2026-12-01-keep-merge-remove-list.md) records approval for that completed batch; it does not authorize more removals. December 1 verification passed **139 live HTML SEO routes and 37 retired-route status checks**. Six December 2 samples confirm the two priority guides, sitemap, download HEAD and anonymous analytics protection. Publication is verified; Google indexing/recovery is not.

Eight earlier guide corrections remain in four dirty source files in the original checkout, alongside unrelated audit/.impeccable changes. Reconcile individual edits with current main and merged sections before testing or deployment; do not deploy the old checkout wholesale. Full current tests, lint, typecheck, production build, HTTP checks and desktop/narrow review are still required for that combined source. The prior local-preview approval limitation remains unresolved. The weekly Search Console comparison is incomplete after browser interruptions/timeouts; last verified equal windows were read November 23. See [recovery review](seo/recovery-review.md#december-2--quiet-delivery-verification) for evidence dates, metrics and limits. Older current-state headings below are historical.

## Current website verification — 22 November 2026

Production is Worker **9d445af6-b26e-4bf7-8ccd-7f3c055d00d2** from separate November 21 work, source **a9a72d7**, with 186 sitemap URLs. Fresh checks against that committed registry passed all 191 live HTML routes on November 22. This release includes technical SEO changes and the preceding processes/WindowServer guide work. Anonymous /analytics and /api/analytics access remains protected. This pass confirms delivery, not editorial review or Google indexing; it did not test the public stats interface.

Six corrections remain local in guides-maintenance.ts, guides-storage.ts and guides-qa-files.ts: free space, cache cleanup, Photos storage, USB hidden files, iPhone backups and macOS installers. Desktop/narrow visual review remains outstanding under the recorded local-origin denial. Preserve these drafts and unrelated changes. Their November 17 validation predates the new guides; run the full current suite and rebuild before release. The [recovery review](seo/recovery-review.md#november-19--homebrew-inventory-follow-up-and-release-reconciliation) also records a proposed Homebrew summary correction that has not been applied. This review made no app, payment, license or analytics changes. Earlier current-state headings below are historical.

## Current website verification — 9 November 2026

Production is Worker **269254dd-26fe-438f-b14e-9fe209b6698b** from the November 7 release, with source registry fa7f555 and 173 sitemap URLs. Rosetta corrections are live; old pending-publication notes below are historical. Fresh 178-route live HTTP checks pass. Two new accuracy corrections to cache/free-space guide introductions are tested locally but await desktop/narrow visual review; no browser connection is available. See [Monday review](seo/2026-11-09-monday-search-review.md) for exact validation and next steps. Do not deploy or add another content batch without accounting for those pending changes. Released app and payment/license behavior remain unchanged.

## Latest website publication — 4 November 2026

Reviewed cache-cleanup and slow-Mac guides plus About disclosures are live from source **14add60**; Worker **cd40ddb6-e724-42f4-8bab-956f59269148**. 58 unit tests, lint/typecheck, 177-pair production build, owner visual review, 180 local and 180 live HTTP SEO checks completed. Guide sitemap dates are November 4. ClearDisk 2.2.1 (14), download checksum, updater, payment/license behavior and anonymous analytics protection are preserved. Publication is verified, not Google indexing or recovery. Details and next actions: [SEO progress](seo/progress.md) and [recovery queue](seo/recovery-review.md). Pending guide publication and GitHub-push blocker notes below are historical and resolved for this batch.

## Current release — ClearDisk 2.2.1 (14), 26 October 2026

Published app tag `v2.2.1` at `9ba9a67`; website release source `990303b`; Worker `4be98f82-8ae6-46c2-921e-f591547ce568`. Adds pinned Why Slow, Disk scan and Permissions, a horizontal status bar, and menu-bar app/storage review. Existing license and Stripe mode unchanged. Universal signed/notarized archive is `/updates/ClearDisk-2.2.1-14.dmg`, 8,529,684 bytes, SHA-256 `ebe7cc41c8fa9f293cc84f54d2e22835861541d75bbb516a7e40907dd15ed0eb`. GitHub workflow 40308485265 succeeded. See seo/progress.md for web validation. This supersedes current-release claims below; historical guide evidence remains unchanged.

## Current release — ClearDisk 2.2.0 (13), 24 October 2026

Published on cleardisk.app and the signed update feed; GitHub release v2.2.0 verified. Integrates WhySlow performance tools using existing ClearDisk licensing, with no payment-mode changes. Owner's installed app updated from 2.1.0 through Sparkle and retained its license. Website source 028ea9a; app tag source b95cdf2; Worker c8e02a7e-4007-4cde-ac8f-cedff1fbf2d3. 200 app tests, 58 web tests, 179 live HTTP checks passed. See [release evidence and validation limits](releases-2.2.0.md). This supersedes current-release claims in the historical entries below.

Two source-checked additions: /blog/kernel-task-high-cpu-mac and /blog/networkquality-mac-internet-test. Sitemap now 174 URLs. Publication is verified; no claim of Google indexing or recovery. Continue the existing recovery queue and refresh complete Search Console windows before choosing more additions.

## October 18 — public page delivery

Public HTML and RSC are generated by `npm run build:cloudflare` into dist/client/__public_pages and served through the Worker asset binding. Use that complete build command before deploying dist/server/wrangler.json; plain vinext build omits snapshots. This addresses verified intermittent Cloudflare 1102 resource-limit responses. Keep transactional/private routes dynamic, and review snapshot eligibility if adding request-specific server content to a public page. See docs/seo/2026-10-18-mac-log-review.md for evidence, validation and deployment status.

## Current release — ClearDisk 2.1.0 (12), 4 October 2026

Published on cleardisk.app, the signed Sparkle feed and [GitHub Releases](https://github.com/anilgautamwork/cleardisk-app/releases/tag/v2.1.0). Supersedes historical 2.0.0 references below. Adds read-only Apple Intelligence storage inventory and Intel-app checks. Protected model locations remain explicitly partial; no 30 GB recovery promise. See [release evidence](releases-2.1.0.md). App source 17bcf1d; website source 36a1ea1; Worker 1d5e854b-ca59-4a38-97fd-80cef4d2146b. DMG 6,287,199 bytes; SHA256 b4ba1ad14058d3be8e221d35566af8d6fad3926fc92c67a33869384d4b2abd99. Signed, notarized and stapled. Live artifacts verified and the installed 2.0.0 app successfully updated to 2.1.0 with its developer license preserved. 76 Swift tests, 55 web tests and 176 live SEO checks pass. Current Stripe mode, $10 pricing, analytics protection and Talivia pause unchanged.

## Keyword coverage review — 26 September 2026

All 19 owner-supplied search-volume keywords are assigned to six existing articles. Four were strengthened and deployed: the cleanup blog, best-free-Mac-cleaner, uninstall-apps and free-up-space guides. No new duplicate articles. See [the coverage report](seo/2026-09-26-keyword-coverage.md) and [row-level CSV](seo/2026-09-26-keyword-coverage.csv). Source 3847f76; current Worker c8efe62f-b259-4bb5-b0a8-e7d352c4d596. All 175 live SEO checks and 51 unit tests pass; sitemap remains 170 URLs. IndexNow accepted six changed URLs, with no fresh Google indexing claim. App download/checksum, updater, analytics protection and payment/license behavior unchanged. Full sources and validation in seo/progress.md.

## September 27 — SEO and Google setup

See docs/seo/2026-09-27-live-site-audit.md and docs/ANALYTICS.md for the current audit, remediation and GA4 IDs. Search Console is verified under the work Google account and linked to the new ClearDisk Analytics property. Cloudflare now enforces HTTPS and redirects www with the path/query preserved. Preserve the new consent-based measurement and the current app/payment/license behavior. Publication evidence is recorded in docs/seo/progress.md; historical access-blocked entries below are not current setup instructions. Support email routing is enabled as of September 27: hello@cleardisk.app forwards to the verified anilgautamwork@gmail.com destination. The exact-address rule is Active, catch-all remains disabled, and public MX/SPF/DKIM records resolve. No end-to-end test message was sent; outgoing license email is a separate setup.

## Search title correction — 26 September 2026

Updated the About, Download and System Data explainer titles at the owner's request; Download metadata now names release 2.0.0. Source e820ec5; current Worker 57724943-4119-4e76-8eac-e0de8c757e94. Live titles and release description verified, app checksum unchanged, analytics private. Existing schema, canonical and sitemap behavior preserved. The audit screenshot omitted its issue name; short titles were the likely issue and still need a third-party recrawl. Details in seo/progress.md.

## Guides hub correction — 26 September 2026

The /guides low-word-count report was addressed with a short orientation section and semantic article cards: the 152 descriptions are now ordinary body paragraphs outside links. Design and whole-card navigation remain. Source c0bca60; current Worker d2c27d76-44af-478f-926c-ca074803f4cb. All 175 live HTML SEO checks, 51 unit tests, typecheck/lint/build and desktop/mobile review pass. Sitemap remains 170 URLs. The third-party audit still needs a recrawl; no new indexing claim. App binary, payment/license behavior and analytics protection are preserved. See seo/progress.md for the measured evidence and audit limitation.

## AppCleaner blog article — 26 September 2026

Published https://cleardisk.app/blog/appcleaner-os-x in the established Blog format. It covers AppCleaner compatibility, removal review and remaining storage, and explicitly distinguishes ClearDisk's macOS 15+ requirement. Registry: 152 guides, 2 blog posts, 170 sitemap URLs. Source 109d088; current Worker 7fcc8d03-f447-4ea8-84dd-e7300534a3db. Existing app artifact, payment/license behavior and analytics protection preserved. 51 tests and all 175 live HTML SEO checks pass. Source checks and Humanize assessment are in the newest seo/progress.md entry.

## Blog publication — 26 September 2026

The owner-requested Blog is live at https://cleardisk.app/blog, with the first article at https://cleardisk.app/blog/how-should-i-clean-my-mac. Learn and footer navigation include Blog. Registry:152guides plus1blogpost; sitemap169URLs. Cloudflare authentication is restored; source c703cc4 deployed as21ff4b60-6263-4ae5-982e-9c205a453c3c. The September25Terminal-guide correction is also now live. All174liveHTMLSEOchecks pass;51unit tests, typecheck/lint/build and desktop/390px review passed. App2.0.0DMG and updater unchanged; analytics remains private. IndexNow accepted169URLs, with no new Google indexing claim. See seo/2026-09-26-blog-launch.md and the newest entries in seo/progress.md and seo/marketing-progress.md for sources, metrics and validation.

## Campaign verification — 24 September 2026

The day11 Cloudflare authentication blocker is resolved. Current deployment is 11b9bf05-d0c8-41e1-89ce-aa11c35fa6c7 (16:22 UTC), verified through Wrangler. The three 2.0.0 cleanup-guide corrections are live. Other sessions expanded the registry to 152 guides / 167 sitemap URLs and added the owner funnel described in ANALYTICS.md. All 172 live HTML SEO checks passed; this does not establish editorial quality or indexing for every new guide. DMG hash remains the 2.0.0 build11 value below, and both analytics endpoints remain protected. See seo/marketing-progress.md day12 for metrics and limits. No redundant deployment from this campaign run.

## Current release — ClearDisk 2.0.0 (11), 22 September 2026

Supersedes the 1.1.1 records below. Production DMG: 6,048,127 bytes; SHA256 375d29ab6f6586aff751389acdfbd165bf88e2f15594e0aaec81b45029be1903. App source e5c123b; deployed Worker 7714de32-4b91-471d-b065-cf6a5fdef577. See [release details](releases-2.0.0.md).

The removal dialog requires lowercase `delete` instead of the filename. ClearDisk menu → Check for Updates now uses Sparkle with a signed HTTPS feed and verified archives. Updates install only with the user's choice. Users on1.1.1 or earlier need one manual download. Existing paid licenses and the owner-authorized developer key continue to work. The branded DMG shows the app, a down arrow and a real Applications folder link.

Release scripts stage public/updates/appcast.xml and immutable versioned DMGs together. Keep previously published archives, the pinned verification key and the feed URL stable. Updater archive requests bypass new-download metrics. Both analytics routes remain private. Current payment mode, $10 pricing, Google verification and Talivia pause are unchanged. No new indexing claim.

## Earlier release — 22 September 2026

The production website serves ClearDisk 1.1.1 build 9. See [the release record](releases-1.1.1.md) for signing, notarization, the owner-approved developer-license behavior and validation. Paid licenses retain the existing $10 pricing and three-Mac limit. Preserve the current payment configuration.

Latest release verification (supersedes the 10:03 UTC build8 check): /download reports 1.1.1; public DMG is 4,052,016 bytes and SHA256 37eed6bab6bf809a1c568043015db6ec5cafdd062c587b8f8fc3979658b18d75. GitHub's latest published release is still v1.1.0, so do not describe GitHub assets as 1.1.1. The canonical website download is current. Sitemap contains 67 URLs; both private analytics routes reject anonymous access with 401. No fresh Search Console indexing evidence was obtained today.

## Full product navigation — 9 September 2026

Added /features, /pricing and /support with dedicated metadata and sitemap coverage. Header uses Features/Learn menus, direct Pricing/Support destinations and a mobile menu. Footer groups Product, Learn, Support and Legal. Existing guide and topic FAQ pages remain canonical; no duplicate FAQ content was created. AGENTS.md records the owner’s preference for full page navigation rather than /#pricing links. Desktop and 390px menu QA passed, as did 43 tests, typecheck/lint/build and 72-route production HTTP SEO checks. Sitemap now contains 67 URLs. App artifact, payment configuration and Google verification tag unchanged.

## iCloud Doctor 1.1.0 — 9 September 2026 (historical release)

ClearDisk 1.1.0 build 7 integrates the repository-local SyncDoctorCore and an independent iCloud Doctor section. Metadata scans, history, search/filter/folder totals, raw inspection, explicit downloads, licensed local-copy removal and verified document archives are implemented. Sources and partial archives are retained; executable/semantic-metadata files are refused. Cloud originals are never deleted by this section. See ../Sources/SyncDoctorCore/ORIGIN.md and docs/superpowers/specs/2026-09-09-icloud-doctor-integration.md for limits.

The universal arm64/x86_64 app and DMG are Developer ID signed, Apple-notarized and stapled. Release: https://github.com/anilgautamwork/cleardisk-app/releases/tag/v1.1.0 . Public download: https://cleardisk.app/download . DMG bytes 4080467; SHA256 46d891de92a2790cef567d223916c65b2ab8c0ccb73b572f56994344aa55a233. Exact source/artifact binding is releases/v1.1.0.json. Original dist backup is /tmp/cleardisk-before-icloud-release/dist.

Validation: 63 Swift tests pass; independent review corrected unknown-locality and history labels; native pre-scan entry and a read-only metadata scan passed. No live cloud mutations were exercised. Website: 42 tests, typecheck/lint/build, desktop/390px checks, 69 live HTML SEO checks, public DMG hash and private analytics 401 checks passed.

Website now has 52 guides, eight new iCloud articles and /icloud-doctor; sitemap has 64 URLs. Google Search Console HTTPS URL-prefix property is verified under anilgautamwork@gmail.com using the homepage HTML tag; sitemap processed successfully with 64 discovered pages on 9 September. Discovery is not indexing. Domain-wide DNS property remains unverified; it is not required for the canonical HTTPS property. Preserve the public Google verification tag. No Cloudflare DNS records were changed.

Current checkout/license configuration is preserved. Older test-only/preview statements below are historical, not instructions to revert payment settings. Talivia remains paused. The September 13 10:00 IST 30-day marketing schedule is unchanged; its prompt now uses current release/payment state and the current guide registry. Separate website research: docs/research/2026-09-09-icloud-content.md. No keyword volumes were invented, and no external social messages or paid ads were sent.

## Autonomous SEO loop — 6 September 2026

The owner asked for continuous SEO work overnight. The loop researches (Chrome SERPs, Ahrefs free keyword generator, competitor sitemaps), publishes source-checked guides, verifies, commits, deploys and appends to [docs/seo/progress.md](seo/progress.md). Iteration 1 added `/not-enough-space-to-update-macos`, `/mail-taking-up-space-on-mac` and `/clean-homebrew-cache-mac` (24 guides, 28 sitemap URLs) and recorded the first real keyword volumes in [docs/seo/ahrefs-free-2026-09-06.csv](seo/ahrefs-free-2026-09-06.csv). Rules unchanged: Apple or vendor sources on every guide, no doorway pages, no competitor feature claims without hands-on testing, no external posting without the owner.

## SEO plan follow-through — 6 September 2026

Closed the two remaining P2 content gaps from [the Ads and SEO research](seo/2026-09-05-google-ads-and-seo-research.md): `/time-machine-snapshots` (storage group; Apple's local-snapshot, Time Machine and Disk Utility pages as sources, no deletion command) and `/disk-space-analyzer-mac` (maintenance group; commercial intent, describes ClearDisk as the maker's own description, no competitor ranking because none were tested). Library is 21 guides, sitemap 25 URLs. Related links added from purgeable-space, storage-not-updating, find-large-files and free-up-space; the download page links the analyzer guide.

Schema and metadata: BreadcrumbList now carries the current guide as item 3 and the visible breadcrumb shows it; guide pages emit `article:published_time` / `article:modified_time` (pageMetadata takes an optional `{ published, updated }` instead of a type string); Organization carries legalName, foundingDate, Mohali address and the GitHub sameAs, all matching the About page; home adds a WebSite node so Google can pick the site name. The apple-shaped icon left the home hero and trust strip (Apple trademark rule from the Ads plan). Home feature cards now deep-link to system-data-too-large, find-large-files and clear-xcode-derived-data; the hub description was lengthened to a full snippet; the mini-map labels run at full opacity so Lighthouse accessibility clears the 4.5:1 contrast check (home scored SEO 100, best practices 100, LCP 323 ms, CLS 0 on mobile). `/compare` stays evidence-gated. Validation: lint, typecheck, 40 unit tests, production build, and `test:seo:http` against the compiled Worker (30 routes). Note: a stale workerd from an earlier session may hold port 3001; use `--port 3002` with `SITE_CHECK_ORIGIN`.

Still owner-only: Search Console verification and sitemap submission, Bing import, Keyword Planner export, directory listings (AlternativeTo, MacUpdate, Product Hunt).

## ClearDisk 1.0.0 release with license activation — 5 September 2026

The website Worker now issues and activates licenses. Paid Checkout Sessions (`metadata.product = cleardisk`) derive a key `CLDK-XXXX-XXXX-XXXX-XXXX` as HMAC-SHA256(`KEY_SECRET`, `cleardisk:v1:<session id>`), so `/api/key` (thanks page) and `/api/stripe/webhook` issue the same key idempotently; the webhook skips sessions the thanks page already issued. Records live in KV namespace `LICENSES` (id `c73aeb1e1928447780447d9ce14652dd`) under `key:`, `email:`, `pi:` and `session:` entries. `/api/activate` allows three machines per key and returns an Ed25519 receipt signed with `LICENSE_SIGNING_KEY`; the app embeds the matching public key and verifies offline on launch, rechecking weekly. `/api/recover` re-sends the key by email and always answers the same message. Refunds (`charge.refunded` with `refunded=true`) and disputes revoke through the `pi:` index. Logic: `lib/license.ts`, `lib/stripe-webhook.ts`, `lib/license-env.ts`; routes under `app/api/`; tests in `test/`.

Checkout runs as Stripe **embedded** Checkout when `STRIPE_PUBLISHABLE_KEY` (same mode as the secret key) is set: `/api/checkout` returns `{ clientSecret, publishableKey }` and `components/checkout-button.tsx` mounts Stripe.js on the buy page, returning to `/thanks` afterwards. Without that key, or if its mode mismatches, the same route falls back to the hosted redirect. Prices on the pages are localised from the `cf-ipcountry` request header through `lib/pricing.ts`, whose table must mirror the Stripe price's currency options (USD 10, INR 599, EUR 8, GBP 8, AED 36.7275); change both together. Ad attribution: `components/click-attribution.tsx` stores gclid/gbraid/wbraid/utm_*/source from the landing URL in localStorage for 90 days; the embedded checkout posts it to `/api/checkout`, which whitelists and validates it (`lib/attribution.ts`) and copies it into the session and PaymentIntent metadata. To import conversions into Google Ads: Stripe Dashboard → Payments → Export with metadata columns, keep rows with `metadata.gclid`, upload as offline conversions (action type Conversions offline). Secrets on the Worker: `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `KEY_SECRET`, `LICENSE_SIGNING_KEY`; `STRIPE_WEBHOOK_SECRET` must be added after creating the Stripe endpoint `https://cleardisk.app/api/stripe/webhook` (events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`, `charge.dispute.created`). Deploy order: set the correct `STRIPE_SECRET_KEY` → deploy → create the Stripe endpoint → `wrangler secret put STRIPE_WEBHOOK_SECRET` → create a Cloudflare WAF rate-limiting rule of 20 requests/minute/IP on `/api/*` in the dashboard → owner test purchase, activation, refund. Email uses the `EMAIL` send_email binding from `hello@cleardisk.app`; until the domain is onboarded to Cloudflare Email Sending the key is still shown on the thanks page and sends are logged as skipped. A repeat purchase with the same email replaces the `email:` index (last key wins). Free an activation slot with `npx wrangler kv key get --namespace-id c73aeb1e1928447780447d9ce14652dd key:<KEY>`, edit the `activations` array, and `kv key put` it back; revoke by setting `status` to `revoked`.

App 1.0.0 (build 6): `Sources/Core/License.swift` (key normalization, receipt verification), `Sources/ClearDiskApp/License.swift` (store, client, machine id, license file at `~/Library/Application Support/ClearDisk/license.json`), `UnlockSheet.swift`, gate inside `RemovalConfirmationSheet`, License… menu, `cleardisk://activate?key=` URL scheme. DMG sha256 `39932616d95db1621c7b5911b748daf7a9c91a4c881dcf72ed88e20f2a90220b`, 3,062,248 bytes, served with `public/SHA256SUMS.txt`. The GitHub release v1.0.0 must be published by the owner (`gh` in this environment only has read access to anilgautamwork/cleardisk-app). Follow-ups: onboard `cleardisk.app` to Email Sending; consider embedded Checkout only after measuring created-vs-completed sessions.

## Live pre-order checkout — 5 September 2026

Owner decision: `/buy-now` now sells the ClearDisk 1.0 license as a **live pre-order** through Stripe hosted Checkout, superseding the earlier "test only until fulfillment" rule below. There is still no key-issuing backend; buyers see on the buy page, the confirmation page and the terms that the key is emailed when 1.0 ships, with a refund available any time before delivery and for 30 days after. The seller of record is TechMarbles Web Solutions Pvt. Ltd. (India), whose existing Stripe account is shared with the Odoo Connector product.

`lib/checkout.ts` accepts `sk_`/`rk_` test or live keys and verifies every session against the key's mode. Sessions use the Dashboard price `STRIPE_PRICE_ID` (live: `price_1UC1KFSH0Xh3U2LGcghSdBPK`, USD 10 with EUR, GBP, AED and INR ₹599 options; Stripe localises the currency), `billing_address_collection=required`, `customer_creation=always`, a description and the statement suffix `CLEARDISK` (Indian export rules), and `metadata.product=cleardisk` on both the session and the PaymentIntent. Without a price id or a usable key the API answers 503, so a deploy before the secrets are set is safe.

Secrets: `npx wrangler secret put STRIPE_PRICE_ID` and `STRIPE_SECRET_KEY` (a restricted live key is preferred) with `--config dist/server/wrangler.json`. No publishable key is needed for hosted Checkout. Dashboard prerequisites the owner controls: shortened statement descriptor (10 chars, e.g. `TECHMARBLE`) so statements read `TECHMARBLE* CLEARDISK`; export information enabled with a purpose code; customer receipt emails on; the Odoo Connector webhook must ignore sessions whose `metadata.product` is `cleardisk`.

Fulfillment later: the license Worker (plan 01) can backfill keys for every paid Checkout Session with `metadata.product=cleardisk` because keys derive from the session id, then email them to `customer_details.email`.

## Download analytics and article expansion — latest, 5 September 2026

Deployed to https://cleardisk.app as Worker version `2d83a170-2791-4a82-89c9-242ae0c3650d`. Twelve new source-checked guides bring the library to 17; grouped hub, contextual related links, reading times, canonicals, Article/Breadcrumb schema and sitemap are integrated. Sitemap contains 20 URLs. Public checks passed all 24 HTML pages, real 404, robots and sitemap; DMG hash is unchanged. Typecheck, lint and 16 tests pass. Source and final integration review found no blocker.

Private download graph: https://cleardisk.app/analytics; user `owner`, random password in local ignored `.env.analytics-owner` and Cloudflare secret `ANALYTICS_PASSWORD`. See [analytics operations](ANALYTICS.md). Counts are full successful requests, not installs or unique users. Website history begins at deployment; the first public read showed 0 website requests and 1 GitHub download. QA requests were excluded. SQLite Durable Objects are sharded by UTC day with aggregate counters and 366-day expiry. Default Sites build is unchanged; personal Cloudflare build exports the counter class and intercepts the DMG route. Do not remove the migration/binding when changing deployment config.

Read [research and marketing plan](seo/2026-09-05-growth-research.md) and [45-keyword map](seo/growth-keywords.csv). All monthly search volumes are honestly marked unverified: no authenticated volume provider or Search Console access was available. Search Console verification/submission remains an owner-access step, not a claimed completed task. Test Stripe and Talivia pause remain unchanged. No outreach, social posting or paid ads were launched.

## Public Worker deployment and 0.1.4 preview — 5 September 2026 (latest status)

The owner confirmed **cleardisk.app** (not diskclear.app), personal Cloudflare account `anil personal` (`449c51af2c638c0c3c88493d6175228b`). The site is deployed as Worker `cleardisk-website` on its custom domain. Initial deployment version: `4e26c98a-ed7b-4f0b-89ba-cab7a8dfd0ca`; the Stripe test secret was subsequently added through Wrangler encrypted secrets. Never commit `.dev.vars` or credentials.

Repositories supplied by the owner and pushed to `main` using the configured `github-agw` SSH identity:
- App: https://github.com/anilgautamwork/cleardisk-app
- Website (separate repository): https://github.com/anilgautamwork/cleardisk-website
- Signed/notarized preview release: https://github.com/anilgautamwork/cleardisk-app/releases/tag/v0.1.4
- Direct download: https://cleardisk.app/ClearDisk.dmg

ClearDisk **0.1.4, build 5**, macOS 15+, universal arm64/x86_64. DMG: **3,010,640 bytes**; SHA-256 `019b5f104a4ccb3c33c1840033299b90fea7338dcd5bdbc60b3655654cef9ac6`. Both app and DMG are Developer ID signed, Apple-notarized and stapled; Gatekeeper accepts the DMG. Downloaded GitHub and Cloudflare assets match this exact hash.

Every removal entry point now uses a shared choice sheet: Cancel, Move to Trash, red Remove Permanently. Permanent deletion requires exact typed confirmation; Trash remains available in that stage. Batch work runs off the main thread, applies only successful removals, preserves container roots, deduplicates paths and checks protections. App-cache selection excludes unchecked browser caches. Undo only restores successful paths and retains retryable failures. Core coverage: 42 tests pass; debug and universal release builds pass; final independent source review found no blocker. Sidebar Buy for $10 link and test-mode disclosure verified in native accessibility state. No user files were removed during UI verification.

**TEST checkout is explicitly authorized for this launch.** https://cleardisk.app/buy-now is linked in the website header/hero and native sidebar. The deployed API returned HTTP 200 and a verified Stripe `cs_test_` checkout URL. No real charge or license is issued. Native activation and production license fulfillment remain unfinished; do not replace the test secret with a live key to bypass this. Existing checkout deliberately rejects live keys. Talivia remains paused.

Production build uses `npm run build:cloudflare` (`DEPLOY_TARGET=cloudflare SITE_INDEXABLE=true`) then `npx wrangler deploy --config dist/server/wrangler.json`. `npm run deploy:cloudflare` combines these. The default Sites build retains its separate plugin and noindex behavior. Cloudflare compatibility date is `2026-05-22`, the newest accepted by this website's installed workerd binary (the Claude Worker scaffold uses a separate toolchain). Production origin, canonicals and sitemap use cleardisk.app. Worker preview URLs and workers.dev are disabled.

Validation: website typecheck, lint, 12 unit tests; compiled and public HTTPS checks for 12 HTML routes, five complete guide pages, unique metadata/H1s, Article/Breadcrumb schema, internal links, real 404, robots, sitemap and DMG. Public DNS resolvers resolve the new domain; this Mac initially cached NXDOMAIN, so public HTTP verification used the DNS-returned Cloudflare IP with normal HTTPS hostname/certificate validation. No TLS verification was disabled. Search Console verification/submission and ranking performance remain unverified.

GitHub tag workflow `.github/workflows/publish-dmg.yml` downloads the exact website commit's binary, verifies recorded size/SHA-256, and publishes the preview release with checksum using the repository-scoped Actions token. Run `33925460240` succeeded. Release manifest and notes are in `releases/`. Build/sign/notarize locally with `./Scripts/release-direct.sh`; the workflow never receives Apple signing credentials.

Future full licensing work must address issues found in the original plans: strip the CLDK prefix before character normalization; validate the paid ClearDisk product/price before fulfillment; use atomic activation/revocation storage; retry failed license-email delivery; recheck licensing when resuming a pending removal. Claude's isolated `web/` scaffold remains separate and unmodified by this release.


# Website handoff

The marketing website is isolated in `website/`, with its own Sites source repository. Native Swift sources and Claude's planned `web/` license service are unchanged.

## Run and verify

Node 22.13+, `npm install`, `npm run dev`. `npm test`, `npm run typecheck`, `npm run build`. Local secrets belong in ignored `.dev.vars` (600 permissions); production values belong in Sites environment settings. Never use NEXT_PUBLIC_ for a Stripe secret.

## What works

Responsive landing page, ThreeUI Emerald Horizon shader, interactive storage demonstration, accessible checkbox/tabs/confirmation/FAQ controls, verified 0.1.3 preview DMG download, hosted Stripe test checkout and server-verified return page. No real cards or real charges. The payment API fixes $10 USD on the server and rejects live keys until fulfillment exists.

## Before accepting live purchases

Integrate Claude's `web/` license worker from the approved production spec. It owns Stripe webhook verification, idempotent license issuance, signed activation receipts, email delivery and refunds/revocation. Replace this website's test-only checkout and thanks handlers with that production flow; keep `/buy-now`, `/thanks`, `/download`, `/privacy`, `/terms` stable. Connect `/recover` only after the backend is available. Do not just switch to a live secret: existing code intentionally fails closed for live keys.

Replace public/ClearDisk.dmg with the signed and notarized 1.0 binary and update version/size/release wording. Current download is the notarized 0.1.3 preview, build 4, universal binary (2,999,122 bytes). Confirm support inbox delivery, real refund terms, final domain, and purchase → license → activation → refund end to end. The app is still being built separately.

## Visual attribution

`components/threeui/horizon-shaders.ts` is copied from MengTo/threeui at commit 68802d5428071ada5c20db8094b1649e6bb770ed. The adjacent native WebGL adapter adds visibility lifecycle, reduced motion and bounded pixel resolution. Shader smoothstep calls are normalized in the adapter to avoid undefined reversed-edge behavior. MIT license retained in components/threeui/LICENSE. No Pro components or assets used.

## References and optional additions

Reviewed StarBoard home, Web Frameworks & UI Libraries, and SEO, Marketing & Growth. Impeccable (https://github.com/pbakaus/impeccable) is useful for repeated design audits. Remotion (https://github.com/remotion-dev/remotion) is useful for launch demo videos; check its commercial license before use. Neither is installed by this task. ThreeUI plus installed Shadcn primitives suffice for this site.

## Product truth

Free scans; planned cleanup license $10 once, 3 personally owned Macs, all 1.x updates, 30-day refund at launch. File analysis is local; license activation is online and separate. Trash does not free physical space until emptied. Example data is always labeled; no testimonials or user counts are fabricated. Browser QA was not requested. Type checking, production compilation, checkout unit tests and HTTP route smoke checks are the verification scope.

## Dependency review

Updated React and RSC packages to 19.2.8, Vinext to beta.9, its required RSC plugin to 0.5.34, and Vite to 8.2.2 to address runtime/build advisories. Remaining audit findings are in the pinned local tooling graph (Miniflare/Wrangler's undici 7.24.8 and esbuild 0.27.3, also shared through Shadcn's CLI dependencies); these modules are not present in the deployed server bundle. Upgrade that toolchain in a coordinated follow-up. No force or legacy peer resolution was used.

## SEO foundation — 5 September 2026

Organic acquisition is now the website priority. The shared ChatGPT research was read, reconciled with the approved ClearDisk name/product, and rechecked against current web sources. See docs/seo/2026-09-05-research.md and keyword-map.csv (91 candidates, unknown volumes left empty; the one Ahrefs value is historical July 2025).

Page source stays here; production /api/* belongs solely to the sibling web/ license Worker. The private preview retains test-only checkout. Its licensed production replacement, embedded checkout, recovery, static export and one-Worker deployment are separate integration work. Do not copy dist/server into web/public and assume it is a static export.

Added /guides and five articles: /clear-system-data-on-mac, /what-is-system-data-on-mac, /system-data-too-large, /system-data-keeps-growing, /mac-storage-full. Home now leads with Clear System Data on Mac. Guide records power routing, links and sitemap. Articles render as initial HTML with Article/BreadcrumbList data. Editorial publication/update dates are separate fields, and the visible date uses the registry.

SITE_INDEXABLE is a BUILD-TIME switch defined by Vite. Default false, including deployed preview: noindex and empty sitemap. Only build with SITE_INDEXABLE=true for the reviewed cleardisk.app production release; runtime env changes alone do not enable indexing. Canonicals consistently target cleardisk.app. Checkout/return pages remain noindex in both modes. Public launch requires Search Console verification and sitemap submission; no ranking guarantees.

Validation: npm test (12 tests), typecheck, lint and build. Start compiled site on port 3001; npm run test:seo:http checks 12 HTML routes, one H1 and distinct titles, canonicals, index policy, schema, related links, 404, robots/sitemap and DMG availability. Use SITE_CHECK_ORIGIN for another origin; SITE_CHECK_INDEXABLE=true asserts production mode. Restart the compiled Worker after rebuilding before testing a changed indexability flag. Both preview and production indexing behavior were checked locally; only noindex preview is published.

Independent review found no blockers. Fixed two minor observations: date rendered from data, and snapshot copy now says the app reports a count, not a measured size. Browser interaction/visual QA was not performed. The parent handover contains the remaining ordered native and licensing plans; none is implied complete by this website milestone.

## Brand consistency and preview 0.1.1 — 5 September 2026

Header and hero now share the lavender Download ClearDisk component, icon and label. Favicon and native app use the same violet C/sparkle identity; see BRANDING.md. Native light-mode controls use the accessible violet accent. The app sidebar now describes the planned $10 license and explicitly states this preview has no activation.

public/ClearDisk.dmg is the freshly built 0.1.1 (build 2) universal macOS 15+ preview, 2,787,215 bytes. App and DMG are Developer ID signed, notarized and stapled; Gatekeeper accepts the DMG. SHA-256: c018a7284dca81640d84d3c9af5809d166968a39009e133acaad956ec24c6396. This is a branding release, not the completed 1.0 product. Worker licensing, final removal workflow, dark mode, two-pass scan and live checkout remain pending.


## Experience, reading and access refresh — 5 September 2026

Current website direction supersedes the earlier dark landing page: Apple-inspired pale reading surfaces, native system typography, centered headline, larger guide text and consistent violet download pills. Dark example storage surfaces remain. Read DESIGN.md and BRANDING.md. The user-supplied plugin87/ux-ui-agent-skills Apple reference and typography guidance were used; Raycast and UI UX Pro Max informed the preceding native/product refresh. No MyFonts tool was callable, so no paid font was downloaded. System fonts replace Geist downloads. Background shader is no longer mounted; source/license retained. Labelled scan illustration, one-time entrance animations and reduced-motion behavior remain.

public/ClearDisk.dmg is 0.1.3 (build 4), universal arm64/x86_64, macOS15+, 2,999,122 bytes; SHA-256 bf00af0bb97d883be8f4cd9968e5c0634ac2b91176384734853fb866afc4b875. App and DMG signed with Developer ID, notarized, stapled and Gatekeeper accepted. Native code through edf4f0a plus Scripts/Info.plist version bump. New native graphite interface, honest scan stages and treemap loading/cancellation are included. Main CTA Scan my disk routes to inline Full Disk Access setup before root scanning; no automatic scan on settings return. Conservative permission detection cannot guarantee all macOS/iCloud prompts disappear. Installation instructions match this flow.

Native25 tests pass and debug/universal builds pass; isolated native UI checked welcome, unconfirmed access, Check access and Back without altering OS permissions. Earlier experience QA completed a real home scan and treemap drill/back. Static website review found no blocker and fixed mobile CTA typography specificity. Root handover records final web build/HTTP and deployment evidence. Browser UI QA was not requested.

Talivia explicitly paused until after launch; no tracker/service added. Design plugins Product Design, Frontend Design Premium and Figma installed and enabled; Figma account access not exercised. UI UX Pro Max and Frontend Design local skills also installed.

Private site remains owner-only and noindex. All five SEO guides and test-only checkout retained. Full1.0 licensing, final removal flow, two-pass scan, appearance preferences and public/live launch remain separate handover work.
