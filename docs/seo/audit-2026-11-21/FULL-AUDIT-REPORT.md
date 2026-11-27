# cleardisk.app — Full SEO Audit

Audit date: 2026-11-21. Tool: claude-seo. Scope: 201 URLs crawled (186 in the sitemap, 15 discovered), all returning 200.

## Executive summary

**SEO Health Score: 70/100**

Business type: Software product (paid Mac utility, one-time licence) with a large how-to content library.

The technical base is sound: clean crawl, fast pages, unique titles and descriptions. The score is held down by content-trust signals (batch-published guides with no named author), missing visuals and tables, thin markup on the money pages, and AI crawlers being blocked at Cloudflare. No issue was found that blocks Google from indexing the site.

| Category | Weight | Score |
|---|---|---|
| Technical SEO | 22% | 78 |
| Content Quality | 23% | 62 |
| On-Page SEO | 20% | 82 |
| Schema / Structured Data | 10% | 58 |
| Performance (CWV) | 10% | 94 |
| AI Search Readiness | 10% | 47 |
| Images | 5% | 50 |

### Top 5 issues

1. Latest SEO-fix commit (a9a72d7) is not deployed: no security headers, asset caching, favicon or llms.txt live
2. Cloudflare blocks PerplexityBot and other AI crawlers with 403 while robots.txt says allow-all
3. Guide library looks mass-produced: 100 articles published on one day, one template, no named author
4. 183 of 191 pages have no image and no page has a table, where ranking competitors use both
5. The name ClearDisk is shared with two other Mac cleaners; the domain is absent from the Common Crawl link graph

### Top 5 quick wins

1. Deploy main (clears security headers, asset caching, 404 page, favicon, llms.txt, press icon)
2. Allow PerplexityBot in Cloudflare and make robots.txt state the same policy
3. Retitle /best-free-mac-cleaner and /free-up-space-on-mac so the title matches the body
4. Add Offer markup to /pricing and put '$10 once' plus a Buy button in the pricing hero
5. Verify the site in Google Search Console and Bing Webmaster Tools to get real indexing and link data

### What was not measured

- **Real-user Core Web Vitals and the Lighthouse agentic score:** PageSpeed Insights was rate-limited without a Google API key. Performance numbers are single local Lighthouse runs.
- **Google indexation, clicks and rankings:** no Search Console credentials are configured. The search-intent review used a search tool that shows no positions, so 'cleardisk.app did not appear' is not proof about indexing.
- **Backlinks:** no Moz or Bing key. The only data point is that the domain is absent from the Common Crawl graph for January-March 2026.
- **Skipped analyses:** local SEO, maps and e-commerce (not applicable), Google and Matomo analytics (no credentials), drift (no baseline), and semantic topic clustering (optional and the most expensive; the cannibalisation list in Content Quality covers the main overlap).

## Technical SEO — 78/100

**What works**

- All 201 crawled URLs return 200; no redirect chains or broken internal links
- Every page has a self-referencing canonical and one H1
- http to https and www to apex are single 301 hops; trailing-slash variants 308 to the clean URL
- HTTP/2 with brotli; Googlebot receives byte-identical HTML to a browser
- Server-rendered static HTML (not an SPA); robots.txt valid with a Sitemap line

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | Latest SEO-fix commit is not deployed | Commit a9a72d7 on main (2026-11-21 16:38) adds security headers, long-lived asset caching, a proper 404 page, favicon.ico and llms.txt. The live site has none of them: /llms.txt and /favicon.ico return 404 and no security header is sent. | Deploy main. That alone clears the next four findings. |
| High | No security headers live | No HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy or Permissions-Policy on / or a blog page. public/_headers in a9a72d7 sets all five. | Deploy; then add a Content-Security-Policy in report-only mode. |
| Medium | Hashed static assets are not cached by browsers | /_next/static/* CSS returns Cache-Control: public, max-age=0, must-revalidate. Fixed in a9a72d7 (one year, immutable). | Deploy. |
| Medium | 404 page body is malformed | A made-up path returns status 404 (correct) but the body carries the homepage title, a canonical to the homepage and two conflicting robots metas. Fixed in a9a72d7. | Deploy, then re-check that the canonical is gone from the 404 body. |
| Low | /download?source=guides is indexable and linked from 177 pages | Same title, description and text as /download; canonical points to /download so the risk is small. | Link plain /download and record the source another way (e.g. a data attribute read by the click handler), or keep it and accept the duplicate crawl. |
| Low | /favicon.ico and /apple-touch-icon.png return 404 | Only /icon.svg is declared. favicon.ico is in a9a72d7; there is no apple-touch-icon. | Deploy and add a 180px apple-touch-icon. |
| Low | /privacy and /terms are indexable but not in the sitemap | Both return index, follow. | Add them or leave them out on purpose. |

Detail: [findings/technical.md](findings/technical.md)

## Content Quality — 62/100

**What works**

- No duplicated titles, descriptions or body text; the median page is 96% unique at the 5-word level
- Median 1,384 words; only /support, /terms and /blog are under 400
- macOS claims that were spot-checked are accurate and cite Apple documentation or man pages (355 links to support.apple.com)
- Comparison pages disclose that ClearDisk wrote them; /about names the company, address and contact
- Product mentions are restrained (median 2.9 per 1,000 words)

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | The guide library looks mass-produced | 100 of 168 articles share the publish date 2026-09-24, all 163 guides use the same skeleton and call-to-action, and 143 have exactly four FAQs. The wording is unique, but the pattern is what Google's scaled-content and helpful-content systems look for. This is a risk judgement, not an observed penalty. | Stop batch publishing, vary structure by topic, merge sibling pages, and add one first-hand element (screenshot, measured size, terminal output) to each guide that stays. |
| High | No named human author anywhere | All 168 articles carry the byline 'By ClearDisk' and Organization as schema author. Only 6 of 163 guides describe a hands-on test. | Add a real named author and reviewer with an author page, and a 'Tested on [Mac model], macOS 27.x' line. |
| High | Titles that the body does not deliver | /best-free-mac-cleaner is titled 'Tested on macOS Sequoia' and mentions Sequoia 22 times while the body says no side-by-side test was run. /free-up-space-on-mac is titled '12 Steps Ranked by GB Saved' and has 5 unranked steps. | Retitle both today, then rewrite the bodies to match. |
| High | Pages competing for the same query | Judged from titles and H1s, not ranking data: System Data (4 pages), storage full (/free-up-space-on-mac vs /mac-storage-full and others), Docker (9 pages), /clear-npm-cache-mac vs /clear-yarn-pnpm-cache-mac, /disk-utility-mac vs /disk-utility-first-aid-mac. | Confirm in Search Console which URL gets impressions for each query, keep one page per query, retitle or 301-merge the rest. |
| Medium | Modified dates are bulk-bumped | 69 guides show modified 2026-11-07; the commit behind it mostly changed titles and links. Sitemap lastmod matches these dates exactly. | Change modified date and lastmod only when body content changes. |
| Medium | Old app versions quoted in guides | 'ClearDisk 1.1' on 4 pages and '2.0.0' on 8, against the current 2.2.1. | Re-check those passages and add a build check for stale version strings. |
| Medium | Some guides are too cautious to answer the query | /clean-docker-disk-space-mac never gives a prune command and has no code block; /what-is-system-data-on-mac promises where it lives but gives no paths. | Lead with the answer and put the caveat beside it. |
| Medium | Fast-changing claims need re-verification | /apple-intelligence-storage-mac quotes 8/14 GB from third-party sites while search results quote Apple at 7 GB; competitor prices on /cleardisk-vs-cleanmymac are undated. | Verify against Apple and date-stamp prices. |

Detail: [findings/content.md](findings/content.md)

## On-Page SEO — 82/100

**What works**

- Unique title and meta description on every page; title median 53 characters, description median 154
- Exactly one H1 per page; guides carry a median of 16 H2s
- Every page links to /download and /pricing; click depth from the homepage is at most 2
- og:title, og:url and twitter:card are set consistently

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | No tables on any page | 0 of 191 pages contain a <table>, including /daisydisk-alternative, /cleanmymac-alternative, /omnidisksweeper-alternative and /best-free-mac-cleaner, where the ranking competitors use comparison tables. | Add a comparison table under the intro of each alternative and comparison page (price, view type, Trash-first deletion, System Data support, macOS 27 support). |
| Medium | About 12 guides have only 2-3 internal links pointing at them | /omnidisksweeper-alternative and /blog/how-should-i-clean-my-mac have 2; ten more have 3. They depend entirely on the /guides hub. | Add a 'Related guides' block of 3-4 links per cluster. |
| Medium | One og:image for the whole site | All 190 pages use /og.png. | Generate a per-page social image for guides and comparison pages. |
| Medium | A promotional block sits between the summary and step 1 on every guide | Reported by the search-intent review ('Your files deserve a second look'). | Move it below the second step. |
| Low | H1 text loses its space at line breaks | e.g. 'See what’s filling your Mac,and what’s keeping it busy.' | Add a space at the break. |
| Low | Footer and nav labels are H2s on every page | 'Learn', 'Support', 'Features', 'Product', 'Legal', 'Get ClearDisk'. | Demote them to non-heading elements. |
| Low | Outbound links to a staging host | /daisydisk-alternative links twice to omnistaging.omnigroup.com. | Point them at the public omnigroup.com page. |

Detail: [findings/onpage.md](findings/onpage.md)

## Schema / Structured Data — 58/100

**What works**

- Every JSON-LD block parses; one consistent Organization @id on all 191 pages
- BreadcrumbList valid on 177 pages
- Article headlines under 110 characters; visible dates match dateModified
- WebSite on the homepage only, without SearchAction, is correct

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | /pricing has no price markup | /pricing, /features, /faq, /support, /press and /blog carry Organization only. SoftwareApplication with Offer exists only on / and /download. | Add WebPage, BreadcrumbList and an Offer (10 USD) to /pricing; add WebPage and BreadcrumbList to the others. Ready-to-paste JSON-LD is in findings/schema.md. |
| High | Homepage FAQ answers are in the markup but not in the served HTML | All 7 questions are in the HTML; none of the 7 answers are, although FAQPage JSON-LD includes them. Marked-up content must be visible on the page. | Server-render the answers (a native <details> element works) or drop FAQPage from the homepage. |
| Medium | SoftwareApplication cannot earn a rich result | Google requires aggregateRating or review; none exist on the site, so none can be added honestly. | Leave as is until there are real, visible reviews. |
| Medium | HowTo markup on 135 pages no longer does anything | Google retired HowTo rich results; the markup adds 3-6 KB per page. | Remove it from the guide and blog templates. |
| Medium | Article markup has no Person author and rarely an image | Author is Organization on all 168 articles; image present on 7. | Add a real Person author with a profile page, and an image per article. |
| Medium | Organization is thin | sameAs lists two GitHub repos; no contactPoint. A Wikidata entry for the app was reported (Q141806146) and is not linked. | Confirm the Wikidata entry is yours, then add it and other real profiles to sameAs. |

Detail: [findings/schema.md](findings/schema.md)

## Performance (CWV) — 94/100

**What works**

- Lab Lighthouse: mobile 87-100, desktop 98-100 across four page types; CLS 0 everywhere
- LCP is text at 1.2-1.4s on mobile; no web fonts, no render-blocking images
- Brotli served; /guides is 357 KB raw but 37 KB over the wire
- Only third party is the Cloudflare Insights beacon

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| Medium | No field data | PageSpeed Insights was rate-limited without an API key and CrUX needs one, so there is no real-user LCP or INP. Scores here are single local Lighthouse runs. | Add a free Google API key to claude-seo, or read Core Web Vitals in Search Console. |
| Medium | Mobile homepage has a 490ms blocking task | One 641ms long task around 1.3s, probably hydration of the product demo. Single run. | Re-run to confirm, then lazy-load the demo component. |
| Low | About 235 KB of JavaScript ships on static text pages | Guides and pricing hydrate although they are static. | Avoid client hydration on content routes. |
| Low | /guides prefetches 179 links | RSC prefetches of 57-114 KB. | Set prefetch={false} on that list. |

Detail: [findings/performance.md](findings/performance.md)

## AI Search Readiness — 47/100

**What works**

- Googlebot, bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Perplexity-User and Applebot all get full 200 responses
- Server-rendered HTML; price and refund terms readable without JavaScript
- Every guide has question-style FAQ headings answered directly in 31-55 words
- Agent-UX heuristic 100/100 on /, /pricing and /download: every control has an accessible name

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | Cloudflare returns 403 to PerplexityBot and other AI crawlers while robots.txt allows everything | PerplexityBot, GPTBot, ClaudeBot, CCBot, Amazonbot, Bytespider and cohere-ai get a 25-byte 403 from Cloudflare. Re-tested 2026-11-21 with spoofed user agents; real bots from verified IPs are assumed to get the same. PerplexityBot builds Perplexity's search index, so this removes the site from it. | In Cloudflare's AI bot settings, allow PerplexityBot (and Amazonbot if wanted). Blocking training crawlers such as GPTBot and CCBot is a legitimate choice; state it in robots.txt so the two agree. |
| High | The name 'ClearDisk' resolves to other products | Reported from web searches by two reviewers: Nektony's App Store ClearDisk, the open-source bysiber/cleardisk on GitHub (which ranks for the Docker query) and a 'potentially unwanted program' warning for an unrelated ClearDisk. cleardisk.app did not appear for 'cleardisk mac app' in those searches. | Use a qualified name in schema (alternateName, sameAs), add a short 'Which ClearDisk?' note on /about or /faq, and list the app in directories under that qualified name. |
| High | Few specific numbers | 131 of 191 pages contain no GB/MB/% figure. | Open each answer with a definition, a typical size and the folder path. |
| Medium | Almost no off-site presence | No Hacker News, YouTube or press mentions found; MacUpdate 404; no Homebrew cask. Reddit, Product Hunt and AlternativeTo could not be checked. | See Phase 3 of the action plan. |
| Low | /llms.txt returns 404 | File exists in a9a72d7. Google ignores llms.txt; treat it as optional. | Deploy. |
| Info | Lighthouse Agentic Browsing fraction not measured | PageSpeed Insights returned 429 without an API key. | Re-run with a key. |

Detail: [findings/geo.md](findings/geo.md)

## Images — 50/100

**What works**

- All 11 <img> elements have width, height and lazy loading
- Alt text is specific and accurate

**Findings**

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | 183 of 191 pages contain no image | The homepage, /features, /pricing and /download have none (UI mock-ups are inline SVG). Only three distinct content images exist across about 170 guides. The ranking competitors show screenshots. | Add real app screenshots to the homepage and /features, and annotated macOS 27 screenshots to the top 20 guides. |
| Medium | Press icon is 676 KB for a 192px display | /press/cleardisk-app-icon.png. An 83 KB preview is in a9a72d7. | Deploy. |
| Medium | No modern formats | All images are JPEG or PNG. | Serve WebP or AVIF with srcset. |

Detail: [findings/images.md](findings/images.md)

## Supporting reviews

- **Search experience (gap score 57/100):** page types mostly match intent; the gaps are format (no tables, no command blocks, no visuals) and authority. Weakest persona is the developer. Best ranking opportunity is 'omnidisksweeper alternative', where the results are directory sites. Detail: [findings/sxo.md](findings/sxo.md)
- **Visual and mobile:** no horizontal overflow, readable 17px body text, usable mobile menu. The pricing page's first mobile screen shows no price and no Buy button; the consent banner covers about 40% of the mobile screen. Detail: [findings/visual.md](findings/visual.md), screenshots in [screenshots/](screenshots/)
- **Sitemap and architecture (84/100):** valid XML, 186 URLs, max click depth 2. Detail: [findings/sitemap.md](findings/sitemap.md)
- **Agent readiness:** controls are well labelled; no Markdown delivery, /.well-known files or WebMCP (all optional, none are ranking factors). Detail: [findings/agentic.md](findings/agentic.md)
- **Backlinks:** insufficient data; see above. Detail: [findings/backlinks.md](findings/backlinks.md)
