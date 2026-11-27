# SXO (Search Experience) findings: cleardisk.app

Date: 2026-11-21. Scope: SERP-backwards intent and page-type fit for 8 commercial queries, plus 3 personas.

## Method and limits (read first)

- SERPs came from the WebSearch tool (US). It returns a ranked-ish list of result URLs plus a synthesized answer. It is **not** a live Google SERP: there are no exact positions, no ads, and no way to see the AI Overview, featured snippet, People Also Ask, video carousel or Discussions & Forums modules. Where I name SERP features below, they are **inferred** from the result mix (for example, many Apple Community, Microsoft Tech Community and Reddit-style threads suggest a forums module). All "who wins" and "realism" statements are estimates.
- cleardisk.app pages were read from the finished crawl (`crawl/pages.json` plus raw HTML). They were not re-fetched or rendered, so above-the-fold judgments are based on DOM order.
- `site:cleardisk.app` returned **zero** cleardisk.app URLs in this tool. That does not prove the site is unindexed. It does mean I could not confirm any ranking. I did not have GSC, rank-tracker or Ahrefs/Semrush data.

## Per-query SERP analysis

| # | Query | Dominant intent / page type | Who appears (top results, in tool order) | cleardisk.app page | Fit verdict | Realism for a young domain |
|---|---|---|---|---|---|---|
| 1 | what is system data on mac | Informational / explainer blog post | Macworld, Eclectic Light, MacPaw how-to, EaseUS, Apple Community, Asurion, Setapp, MakeUseOf, JumpCloud, Mole blog (mole.tw93.fun) | /what-is-system-data-on-mac | ALIGNED type. Strong first screen (definition in the first sentence). Gap: no screenshot of Storage settings, "3 min read" is thinner than Eclectic Light or Macworld | Low to medium. Mole, a young indie cleaner, does appear, so this is possible with links |
| 2 | how to clear system data on mac | How-to / step list | JumpCloud, Apple Community user tip (DOC), MS Tech Community threads (x5), Macworld, Trend Micro Cleaner One, Apple Community threads, MacPaw, BGR, SlashGear, Asurion, EaseUS | /clear-system-data-on-mac | ALIGNED. The first screen gives a one-line answer and then numbered steps. Gap: 0 screenshots on a visual task that winners illustrate, and no Time Machine snapshot command shown as a code block | Low. Publishers and forums dominate (forums module is likely) |
| 3 | mac storage full | Help / troubleshooting, Apple-led | Apple Support 102624 (several locales), MS Tech Community, Avast, Macworld, Asurion, MacPaw x2, CleanMyMac, Six Colors, EaseUS | /mac-storage-full | ALIGNED type, but Apple owns the head term | Very low for the head term. Target long-tail variants instead ("after deleting files", "after macOS update") |
| 4 | best mac cleaner app | Commercial comparison listicle | MacPaw, Macworld (tested and compared), Setapp, EaseUS, AVG, Avast, Mac App Store listing (CleanMyMac), TheSweetBits, CleverFiles | /best-free-mac-cleaner (closest). Homepage title "Mac Cleaner: ..." | MEDIUM mismatch. The only listicle is "free"-scoped. Title says "Tested on macOS Sequoia" (22 Sequoia mentions) while the site elsewhere covers macOS 27, so it reads stale. No comparison table | Very low. Owned by vendors and affiliates with high authority |
| 5 | daisydisk alternative | Comparison listicle | AlternativeTo, MacPaw review, CleanMyMac blog, MacKeeper, Apple Community, Dr.Buho, openalternative, Digital Trends, Mole blog, App Store | /daisydisk-alternative | Type ALIGNED, format HIGH gap: "Key takeaways & quick comparison" has **no `<table>`**. Taxonomy: "Blog Post without structured comparison = HIGH". Has 1 screenshot, which is good | Medium. Vendor blogs (MacPaw, MacKeeper, Dr.Buho, Mole) win with exactly this page type |
| 6 | omnidisksweeper alternative | Comparison / directory | AlternativeTo x2, Slashdot, Wikipedia, alternative.me, SourceForge, sugggest, topbestalternatives, omnigroup.com, Homebrew | /omnidisksweeper-alternative | ALIGNED. Weakest SERP of the eight: mostly directories, and the tool itself notes results are "aimed at DaisyDisk users". No table | **Best opportunity.** Few dedicated Mac editorial pages compete |
| 7 | clean docker disk space mac | Developer how-to with copy-paste commands | MacPaw x2, dev.to x3, CleanMyMac blog x2, Medium, GitHub gists x5, Docker forums, Mole blog, **bysiber.github.io/cleardisk** (a different "ClearDisk") | /clean-docker-disk-space-mac | MEDIUM-HIGH format mismatch. 0 `<pre>`/`<code>` blocks. Commands are buried in prose, and the actual prune commands (`docker system prune`, `docker builder prune`) are never given as runnable steps. Winners are command-first | Medium. Gists and dev.to rank on usefulness rather than authority |
| 8 | how much storage does apple intelligence take on mac (trending) | News / explainer | MacRumors x3, Tom's Guide, Gadget Hacks x2, heise, Apple Community x4, Apple Support, Ubergizmo, digg | /apple-intelligence-storage-mac | ALIGNED as an evergreen explainer. The first sentence gives the numbers. News sites own the freshness window. Verify the cited Apple figure: the tool's summary quotes Apple at "7GB", the page says "up to 8 GB / 14 GB" | Low to medium. The window closes fast, so it needs original measurements (a table of Macs, builds and GB) to earn citations |

SERP consensus: 6 of 8 queries want blog/how-to or comparison content, which matches the site's guide architecture. Overall page-type fit is good. The gaps are **format and authority**, not type.

## Findings

### F1. Brand-name collision (Critical)
- Evidence: Searching "cleardisk mac app" returns Nektony's **Clear Disk Space: ClearDisk** (Mac App Store id527032399, $8.99), bysiber's ClearDisk (GitHub/Homebrew), Softpedia, SourceForge and FileHippo listings, and a SensorsTechForum "potentially unwanted" removal page for "ClearDisk". cleardisk.app is not shown, and only a betterlaunch.co listing describes this product. bysiber's ClearDisk also ranks for the Docker query.
- Impact: Branded and navigational demand leaks to other products. Buyers who vet the brand meet a PUA warning. Brand signals that would help E-E-A-T are split.
- Fix: Use a disambiguating entity everywhere ("ClearDisk by <publisher>" in the Organization/SoftwareApplication schema `name`/`alternateName`, title tag on / and /about, and the press kit). Add `sameAs` links to the real profiles. Get listed on AlternativeTo, MacUpdate and Product Hunt under the distinct name. Publish a short "Which ClearDisk is this?" FAQ. Consider an ownable product name long-term.

### F2. No ranking visibility for any of the 8 target queries (High, estimated)
- Evidence: cleardisk.app appeared in none of the 8 result lists, and `site:` returned nothing in this tool.
- Fix: Confirm in GSC (Performance, filtered by query). Concentrate links on 3 money pages (/omnidisksweeper-alternative, /daisydisk-alternative, /clean-docker-disk-space-mac) rather than spreading them across 170 guides.

### F3. Comparison pages have no comparison table (High)
- Evidence: /daisydisk-alternative, /omnidisksweeper-alternative, /cleanmymac-alternative and /best-free-mac-cleaner all have `table: 0`. "Key takeaways & quick comparison" is a list.
- Fix: Add an HTML `<table>` directly under the intro with columns Tool, Price, View (treemap/list/sunburst), Deletes to Trash?, System Data breakdown, Last update, macOS 27 support. Tables are the most-extracted format for snippets and AI answers.

### F4. Developer guides are not command-first (High)
- Evidence: /clean-docker-disk-space-mac has 0 code blocks. `docker system df -v` appears only inline in `<p>`. The "Understand prune before using it" step never shows a prune command. The winners (gists, dev.to, MacPaw) lead with copyable blocks.
- Fix: Add `<pre><code>` blocks with a copy button, in this order: `docker system df -v`, then `docker builder prune`, then `docker image prune -a`, then `docker system prune` (and `--volumes`, with a warning). Add a Docker Desktop "Resources > Disk image size" screenshot. Apply the same pattern to the npm, pip, Xcode, Homebrew and Cargo guides.

### F5. Visual tasks with no visuals (High)
- Evidence: 183 of 191 pages have no images. The System Data, storage-full and clear-cache guides describe System Settings > General > Storage screens with zero screenshots. Winners (Macworld, MacPaw, EaseUS) are screenshot-heavy, and image and video results are typical for these queries.
- Fix: Add 2 to 3 annotated macOS 27 screenshots per top-20 guide (Storage pane, the (i) panel, Finder Go to Folder ~/Library/Caches). Add one 60-90 second screen recording on /clear-system-data-on-mac with VideoObject schema.

### F6. Promo block sits between the answer and step 1 on every guide (Medium)
- Evidence: Every guide's DOM order is H1, summary, byline, TOC, then "Your files deserve a second look. Identify first. Review before removing." with a CTA, and only then step 1. On mobile this pushes the first step below the fold for a panicking user.
- Fix: Move the promo after step 2 or into a sidebar. Keep the one-sentence answer and step 1 in the first viewport.

### F7. Stale version signal on the main commercial listicle (Medium)
- Evidence: The /best-free-mac-cleaner title is "7 Best Free Mac Cleaners in 2026 (Tested on macOS Sequoia)" and the page has 22 "Sequoia" mentions, while macOS 27 is current and other guides reference it.
- Fix: Retest on macOS 27, update the title ("Tested on macOS 27") and add a dated "What we tested" table. Consider a separate non-free "best Mac cleaner app" page with pricing columns, because the head SERP is not free-scoped.

### F8. Trust signals thin on the decision pages (Medium)
- Evidence: Neither the homepage nor /pricing contains ratings, reviews, testimonials, user counts or notarization wording. Pricing mentions refund and Stripe. Competitor SERPs show App Store star ratings.
- Fix: On /pricing, add "Notarized by Apple", developer name, a refund window in plain words, a 3-year cost row vs CleanMyMac and DaisyDisk (data already exists on /cleanmymac-alternative), and 2 to 3 real quotes once available.

### F9. Head terms are unwinnable short-term (Low, strategy)
- Evidence: Apple Support owns "mac storage full". MacPaw, Macworld and Setapp own "best mac cleaner".
- Fix: Treat these as long-tail hubs. Prioritize /omnidisksweeper-alternative (weak SERP) and the developer-cache guides, where the indie site Mole already proves a young domain can appear.

## User stories (from SERP signals)

1. **Panicking disk-full user** (awareness). Signal: forums dominate queries 2 and 3, and Apple Support ranks #1. "As a non-technical Mac owner who just saw 'Your disk is almost full', I want to know what is safe to delete right now, so I can finish my update without breaking anything."
2. **Developer reclaiming cache** (consideration). Signal: gists, dev.to and command-first answers for query 7. "As a developer with a 60 GB Docker.raw, I want the exact commands in a safe order, so I can reclaim space without losing database volumes."
3. **Buyer comparing cleaners** (decision). Signal: listicles, AlternativeTo and App Store listings for queries 4 to 6. "As someone tired of a CleanMyMac subscription, I want a side-by-side of price, safety and features, so I can pick a one-time tool I trust."

## Persona scores (Relevance / Clarity / Trust / Action, 25 each)

| Page | Disk-full user | Developer | Buyer |
|---|---|---|---|
| / (homepage) | 18/17/12/20 = **67** | 13/15/12/18 = **58** (Docker not mentioned) | 15/17/10/20 = **62** |
| /pricing | 12/18/13/20 = **63** | 10/17/13/20 = **60** | 16/20/12/21 = **69** |
| Guide | /mac-storage-full 20/17/14/15 = **66** | /clean-docker-disk-space-mac 20/12/16/12 = **60** | /daisydisk-alternative 20/14/13/17 = **64** |

The weakest persona is the **Developer** (average 59). Fixes: F4 command blocks, a "Developer caches" strip on the homepage naming Docker, Xcode, node_modules and Homebrew with GB examples, and a developer line on /pricing ("one license, 3 Macs, covers dev caches").

## SXO Gap Score (site-level, separate from SEO Health Score): 57/100

Page Type 12/15 · Content Depth 11/15 · UX Signals 8/15 (promo before step 1, no tables) · Schema 13/15 (FAQPage/HowTo/ItemList present; no VideoObject, no review/rating) · Media 3/15 · Authority 3/15 (brand collision, no visible rankings) · Freshness 7/10 (Sept to Nov 2026 dates, but the Sequoia-era listicle is stale).

## Structured findings (audit-data.json, category "Search Experience")

```json
[
 {"id":"SXO-1","severity":"Critical","title":"Brand-name collision with Nektony ClearDisk, bysiber ClearDisk and a PUA warning page","url":"https://cleardisk.app/"},
 {"id":"SXO-2","severity":"High","title":"No visible ranking for any of 8 target queries (estimated, unverified)","url":"https://cleardisk.app/"},
 {"id":"SXO-3","severity":"High","title":"Comparison pages lack an HTML comparison table","url":"https://cleardisk.app/daisydisk-alternative"},
 {"id":"SXO-4","severity":"High","title":"Developer guides not command-first (0 code blocks)","url":"https://cleardisk.app/clean-docker-disk-space-mac"},
 {"id":"SXO-5","severity":"High","title":"Visual how-to guides have no screenshots or video","url":"https://cleardisk.app/clear-system-data-on-mac"},
 {"id":"SXO-6","severity":"Medium","title":"Promo block between answer summary and step 1","url":"https://cleardisk.app/mac-storage-full"},
 {"id":"SXO-7","severity":"Medium","title":"Best-free-cleaner listicle tested on Sequoia, stale vs macOS 27","url":"https://cleardisk.app/best-free-mac-cleaner"},
 {"id":"SXO-8","severity":"Medium","title":"No ratings, reviews or notarization trust signals on home and pricing","url":"https://cleardisk.app/pricing"},
 {"id":"SXO-9","severity":"Low","title":"Head terms owned by Apple and MacPaw; prioritize long-tail and OmniDiskSweeper","url":"https://cleardisk.app/omnidisksweeper-alternative"}
]
```

Cross-skill: run `/seo content` for E-E-A-T and authorship, and `/seo schema` for VideoObject/SoftwareApplication `aggregateRating` once real reviews exist. A PDF report is available via `/seo google report`.
