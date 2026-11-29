# cleardisk.app — SEO Action Plan

From the audit of 2026-11-21 (health score 70/100). Full findings: [FULL-AUDIT-REPORT.md](FULL-AUDIT-REPORT.md)

## Phase 1: Critical Fixes (Week 1)

- [ ] Deploy main (commit a9a72d7) and re-check headers, /llms.txt, /favicon.ico and the 404 page
- [ ] Cloudflare: allow PerplexityBot; decide the training-crawler policy and mirror it in robots.txt
- [ ] Retitle /best-free-mac-cleaner (drop 'Tested on macOS Sequoia') and /free-up-space-on-mac (drop '12 Steps Ranked by GB Saved')
- [ ] Server-render the homepage FAQ answers or remove FAQPage from the homepage
- [ ] Fix the two omnistaging.omnigroup.com links on /daisydisk-alternative
- [ ] Verify Google Search Console and Bing Webmaster Tools; submit the sitemap

## Phase 2: High-Impact Improvements (Weeks 2-3)

- [ ] Pricing page: show '$10 once' and a Buy button in the first mobile screen; add Buy to the mobile header
- [ ] Shrink the consent banner on mobile to a slim bar
- [ ] Add Offer, WebPage and BreadcrumbList markup to /pricing; WebPage and BreadcrumbList to /features, /faq, /support, /press, /blog
- [ ] Add comparison tables to the four alternative and comparison pages
- [ ] Add copyable command blocks to /clean-docker-disk-space-mac and the other developer-cache guides that lack them
- [x] Add real screenshots to the homepage, /features and the top 20 guides
- [ ] Add a 'Related guides' block so no guide has fewer than 5 inlinks
- [ ] Remove HowTo markup from the guide and blog templates

## Phase 3: Content & Authority (Month 2)

- [x] Add a named author and reviewer, an author page, and a 'Tested on' line to every guide
- [ ] Use Search Console data to resolve competing pages (System Data, storage full, Docker, npm/yarn caches): one page per query, 301 the rest
- [x] Retest /best-free-mac-cleaner on macOS 27 and update the stale ClearDisk 1.1 / 2.0.0 passages
- [ ] Disambiguate the brand: qualified name in schema, Wikidata link, a 'Which ClearDisk?' note, directory listings
- [ ] Launch /icloud-doctor on Show HN, Product Hunt and Mac forums; pitch the alternative-list editors; offer developer-cache guides to newsletters
- [ ] Publish one original dataset (e.g. what fills System Data) for Mac press to cite

## Phase 4: Monitoring & Iteration (Ongoing)

- [x] Set lastmod and modified dates only on real body changes
- [ ] Add a free Google API key to claude-seo for field Core Web Vitals and the Lighthouse agentic score, then re-run this audit
- [x] Capture a drift baseline (claude-seo drift baseline) after the Phase 1 deploy
- [x] Publish in small batches with a first-hand element per guide

## All findings by priority

### High

- **Latest SEO-fix commit is not deployed** (Technical SEO): Deploy main. That alone clears the next four findings.
- **No security headers live** (Technical SEO): Deploy; then add a Content-Security-Policy in report-only mode.
- **The guide library looks mass-produced** (Content Quality): Stop batch publishing, vary structure by topic, merge sibling pages, and add one first-hand element (screenshot, measured size, terminal output) to each guide that stays.
- **No named human author anywhere** (Content Quality): Add a real named author and reviewer with an author page, and a 'Tested on [Mac model], macOS 27.x' line.
- **Titles that the body does not deliver** (Content Quality): Retitle both today, then rewrite the bodies to match.
- **Pages competing for the same query** (Content Quality): Confirm in Search Console which URL gets impressions for each query, keep one page per query, retitle or 301-merge the rest.
- **No tables on any page** (On-Page SEO): Add a comparison table under the intro of each alternative and comparison page (price, view type, Trash-first deletion, System Data support, macOS 27 support).
- **/pricing has no price markup** (Schema / Structured Data): Add WebPage, BreadcrumbList and an Offer (10 USD) to /pricing; add WebPage and BreadcrumbList to the others. Ready-to-paste JSON-LD is in findings/schema.md.
- **Homepage FAQ answers are in the markup but not in the served HTML** (Schema / Structured Data): Server-render the answers (a native <details> element works) or drop FAQPage from the homepage.
- **Cloudflare returns 403 to PerplexityBot and other AI crawlers while robots.txt allows everything** (AI Search Readiness): In Cloudflare's AI bot settings, allow PerplexityBot (and Amazonbot if wanted). Blocking training crawlers such as GPTBot and CCBot is a legitimate choice; state it in robots.txt so the two agree.
- **The name 'ClearDisk' resolves to other products** (AI Search Readiness): Use a qualified name in schema (alternateName, sameAs), add a short 'Which ClearDisk?' note on /about or /faq, and list the app in directories under that qualified name.
- **Few specific numbers** (AI Search Readiness): Open each answer with a definition, a typical size and the folder path.
- **183 of 191 pages contain no image** (Images): Add real app screenshots to the homepage and /features, and annotated macOS 27 screenshots to the top 20 guides.

### Medium

- **Hashed static assets are not cached by browsers** (Technical SEO): Deploy.
- **404 page body is malformed** (Technical SEO): Deploy, then re-check that the canonical is gone from the 404 body.
- **Modified dates are bulk-bumped** (Content Quality): Change modified date and lastmod only when body content changes.
- **Old app versions quoted in guides** (Content Quality): Re-check those passages and add a build check for stale version strings.
- **Some guides are too cautious to answer the query** (Content Quality): Lead with the answer and put the caveat beside it.
- **Fast-changing claims need re-verification** (Content Quality): Verify against Apple and date-stamp prices.
- **About 12 guides have only 2-3 internal links pointing at them** (On-Page SEO): Add a 'Related guides' block of 3-4 links per cluster.
- **One og:image for the whole site** (On-Page SEO): Generate a per-page social image for guides and comparison pages.
- **A promotional block sits between the summary and step 1 on every guide** (On-Page SEO): Move it below the second step.
- **SoftwareApplication cannot earn a rich result** (Schema / Structured Data): Leave as is until there are real, visible reviews.
- **HowTo markup on 135 pages no longer does anything** (Schema / Structured Data): Remove it from the guide and blog templates.
- **Article markup has no Person author and rarely an image** (Schema / Structured Data): Add a real Person author with a profile page, and an image per article.
- **Organization is thin** (Schema / Structured Data): Confirm the Wikidata entry is yours, then add it and other real profiles to sameAs.
- **No field data** (Performance (CWV)): Add a free Google API key to claude-seo, or read Core Web Vitals in Search Console.
- **Mobile homepage has a 490ms blocking task** (Performance (CWV)): Re-run to confirm, then lazy-load the demo component.
- **Almost no off-site presence** (AI Search Readiness): See Phase 3 of the action plan.
- **Press icon is 676 KB for a 192px display** (Images): Deploy.
- **No modern formats** (Images): Serve WebP or AVIF with srcset.

### Low

- **/download?source=guides is indexable and linked from 177 pages** (Technical SEO): Link plain /download and record the source another way (e.g. a data attribute read by the click handler), or keep it and accept the duplicate crawl.
- **/favicon.ico and /apple-touch-icon.png return 404** (Technical SEO): Deploy and add a 180px apple-touch-icon.
- **/privacy and /terms are indexable but not in the sitemap** (Technical SEO): Add them or leave them out on purpose.
- **H1 text loses its space at line breaks** (On-Page SEO): Add a space at the break.
- **Footer and nav labels are H2s on every page** (On-Page SEO): Demote them to non-heading elements.
- **Outbound links to a staging host** (On-Page SEO): Point them at the public omnigroup.com page.
- **About 235 KB of JavaScript ships on static text pages** (Performance (CWV)): Avoid client hydration on content routes.
- **/guides prefetches 179 links** (Performance (CWV)): Set prefetch={false} on that list.
- **/llms.txt returns 404** (AI Search Readiness): Deploy.

## Follow-up, 2026-11-27

- **Deploy of a9a72d7:** already live when re-checked (security headers, asset caching, 404 page, favicon.ico, llms.txt).
- **Fixed:** `/free-up-space-on-mac` retitled "How to Free Up Space on Mac: 5 Steps in a Safe Order" with a matching description; `/best-free-mac-cleaner` retitled "7 Best Free Mac Cleaners in 2026, Compared by Job".
- **Fixed:** `/pricing` now shows a "Buy ClearDisk · $10 once" button and a download link in the first screen, and carries SoftwareApplication + Offer markup.
- **Fixed:** homepage FAQ answers are in the served HTML (closed accordion panels use `hidden="until-found"`), so the FAQPage markup matches the page.
- **Not a defect:** the two `omnistaging.omnigroup.com/omnidisksweeper` links on `/daisydisk-alternative` are where The Omni Group hosts OmniDiskSweeper builds. Left unchanged.
- **Fixed:** Cloudflare Security > Settings > AI Crawler and Agent access policies: Training changed from "Disallow" to "Allow (do not block)" (owner's choice: allow all AI crawlers). PerplexityBot, GPTBot, ClaudeBot, CCBot, Amazonbot, Bytespider and cohere-ai user agents now get 200. Search was already "Allow"; Agents stays "Block on pages with ads" (the site has none). robots.txt already allows everything, so it is unchanged.

## Phase 2 follow-up, 2026-11-27

- **Done:** comparison tables on `/daisydisk-alternative`, `/omnidisksweeper-alternative`, `/cleanmymac-alternative` and `/best-free-mac-cleaner`, built only from facts already on each page. The first column stays visible while the table scrolls sideways on phones.
- **Done:** copyable command blocks on `/clean-docker-disk-space-mac` (inspection commands plus the three scoped prune commands), `/remove-unused-ios-simulators` and `/find-node-modules-folders-mac`. Checked against the local `docker` and `xcrun simctl` help output.
- **Done:** HowTo markup removed from guides and blog posts; tests now assert it is absent.
- **Done:** WebPage and BreadcrumbList markup on `/features`, `/pricing`, `/faq`, `/support`, `/press` and `/blog`.
- **Done:** every guide and blog post now links to the next four pages in its cluster ("Related guides"). Lowest inlink count went from 2 to 5.
- **Done:** a short "Buy" link in the mobile header (44px tap target) and a more compact consent banner on phones (about 176px tall at 375px wide). The three consent choices and their wording are unchanged.
- **Screenshots, 2026-11-29:** seven real captures added under `public/guides/`: five ClearDisk 2.2.1 views (Treemap, Large Files, Dev Junk, Browse, removal review) of a generated 4 GB sample folder, the macOS 27.0.1 Storage pane cropped to exclude the account sidebar, and Finder Get Info on the sample folder. Placed on the homepage, `/features` (three) and 19 guides (17 that had no image, plus second figures on `/find-large-files-on-mac` and a second on `/developer-storage-on-mac`). The Storage pane is reused on ten guides. Still open: annotations on the captures, per-guide before/after measurements, and Terminal-output images.

## Agency drafts, 2026-11-29

Of the nine ClearDisk drafts from the agency chat that looked unpublished (no. 8 and 10 to 17), four were already live: `/reindex-spotlight-mac`, `/windowserver-high-cpu-mac`, `/mac-processes-explained`, and no. 14, which is a rewrite of the existing `/find-what-is-filling-disk-mac` and was not merged. The other five are in `lib/guides-scheduled.ts` and are released one per week by build date: `/clean-mac-before-selling` (Nov 30), `/merge-chrome-windows-mac` (Dec 7), `/free-up-ram-on-mac` (Dec 14), `/is-cleanmymac-safe` (Dec 21), `/mac-menu-bar-system-monitor` (Dec 28). A guide appears only in a deploy made on or after its date; the Monday scheduled task `cleardisk-weekly-guide-release` does that deploy. Third-party claims were checked against their sources on Nov 29; an Apple Community thread and a MacPaw page that could not be read were dropped, and the Setapp, Window Merger shortcut and Tab Reunion permission claims were corrected.

## Phase 3, 2026-11-29

- **Author (done, no reviewer):** guides and blog posts carry "By Anil Gautam", linked to a new author section on `/about`, and Article schema uses a Person author. No reviewer is named because there is none. Guides with screenshots show the Mac, macOS and ClearDisk version the captures came from; guides without a first-hand element have no "tested on" line.
- **Competing pages (checked, nothing merged):** Search Console, last 28 days to November 27: 87 impressions and 2 clicks for the whole site, and the only queries reported are "cleardisk" (45) and "clear disk" (1). No System Data, storage full, Docker or npm/yarn query has impressions, so there is no evidence for which URL to keep. Recheck when impressions return; do not 301 on guesswork.
- **/best-free-mac-cleaner (partly done):** ClearDisk was rescanned on November 29 with 2.2.1 and the result added; the 2.0.0 delete-confirmation passages on three guides now say 2.2.1 after checking the app source. The other tools on the page were not retested.
- **Brand (on-site done):** `disambiguatingDescription` in SoftwareApplication schema, the Wikidata item in Organization `sameAs`, and a "Which ClearDisk is this?" section on `/about`. Directory listings and Wikidata edits need Anil's accounts; text is in `docs/seo/outreach/2026-11-29-phase3-launch-kit.md`.
- **Launch and outreach (drafted, not posted):** Show HN, Product Hunt, forum post, listing text and two pitch emails are in the same file.
- **Dataset (open):** ClearDisk collects no scan data, so there is nothing real to publish yet.

## Phase 4, 2026-11-29

- **Dates (done):** `test/guide-dates.test.ts` pairs each guide's `updated` date with a hash of its body in `test/guide-dates.json`. A body change without a new date fails, and so does a new date without a body change. After a real edit, bump `updated` and run `UPDATE_GUIDE_DATES=1 npm test`. Core page dates in the sitemap were corrected to the days `/`, `/features`, `/about` and `/pricing` last changed.
- **Drift baseline (done):** claude-seo baselines 1 to 13 captured for `/`, `/pricing`, `/features`, `/download`, `/guides`, `/icloud-doctor`, `/about`, the three System Data and storage-full pillars, `/free-up-space-on-mac`, `/best-free-mac-cleaner` and `/find-what-is-filling-disk-mac`, against Worker 446ccb1b. Stored on this Mac in `~/.cache/claude-seo/drift/baselines.db`, without Core Web Vitals. Compare with `claude-seo run drift_compare.py <url> --skip-cwv`.
- **Small batches (done, first-hand element not):** five agency drafts release one per week through December 28 (see above). They carry no first-hand measurement; add a screenshot or measured result to each when it is next edited.
- **Google API key (open):** needs a key created in the owner's Google Cloud account. The keyless PageSpeed endpoint returned 429 (shared daily quota exhausted) on November 29, so no field or lab numbers were collected and the audit was not re-run. With 87 search impressions in 28 days, Chrome field data for the site is unlikely to exist yet.
