# Sitemap and architecture audit: cleardisk.app (score 84/100)

## Protocol
- Valid XML, UTF-8, sitemaps.org 0.9 namespace, 186 unique <loc>, each with only loc + lastmod. No priority/changefreq, no extensions. 19 KB (limits 50k URLs / 50 MB). No trailing-slash or http variants. PASS.
- Split/index: not worthwhile at 186 URLs. Optional only for reporting per section in Search Console.
- Image/video extensions: not worth it. Only 11 images across sitemap pages; Google no longer needs image sitemaps for discovery. Video: none.

## lastmod
- 168 pages carry article:modified_time; lastmod equals it on all 168 (0 mismatches). The 18 others (home, hubs, FAQ, product pages) have no on-page date, so those are unverifiable.
- Pattern: 69 pages published 2026-09 (mostly 09-06, 09-24) have lastmod and modified_time 2026-11-07. Another ~71 pages have modified != published; 69 of those are exactly 11-07. Only 2 of 74 September-published guides in the non-11-07 set show other dates. A single-day edit of 69-76 pages is consistent with a site-wide template/nav/footer rebuild (the pricing/nav change), not 76 substantive edits. Google tends to discount lastmod when it doesn't track real content changes.
- /guides lastmod is 2026-11-21 (today) and the page has no article date; fine if the hub changed, but confirm it isn't set to build time.
- No future dates, all valid W3C dates.

## Click depth (BFS from / over crawled internal links)
- Depth 0: 1; depth 1: 21; depth 2: 164; deeper: 0. Max depth 2. Excellent.
- Caveat: depth 2 relies on the /guides hub (179 links). Without it most guides would be orphans, so the hub is a single point of dependency.

## Weakest-linked (inlinks from distinct pages)
/omnidisksweeper-alternative 2, /blog/how-should-i-clean-my-mac 2, then 3 each: clear-cocoapods-cache-mac, clear-cargo-cache-mac, other-storage-on-mac, sleepimage-file-mac, remove-language-files-mac, find-duplicate-files-mac, photos-optimize-storage-not-working, purge-command-mac-memory, disk-almost-full-notification-mac, clear-outlook-cache-mac. (Next tier at 4: ollama-models-location-mac, clear-yarn-pnpm-cache-mac, lightroom, spotify, slack, steam etc.)
Nav/footer targets have ~190.
Fix: add 2-3 contextual links to each from topically adjacent guides (cocoapods/cargo/yarn/ollama from a "developer caches" cluster; sleepimage/purge/log files from a "System Data" cluster; other-storage-on-mac and disk-almost-full from /faq/system-data and /faq/mac-storage-full; the alternative page from /features or other "alternative" pages). Add "Related guides" blocks of 3-4 links per guide. Do not add new thin pages.

## Flat root vs /guides/
174/186 at root, plus /faq/* (7) and /blog/* (5). Folder move gives no ranking gain (Google doesn't use URL folders as a hierarchy signal), costs 174 redirects and link churn. Recommend keeping URLs. Only cheap gain: breadcrumb markup/visible breadcrumbs (Home > Guides > page) and topical hub sub-sections on /guides to convey structure.

## Inventory issues
- Missing: /privacy and /terms are indexable and 200 but absent. Low impact; either add them or set noindex (legal pages are usually fine to leave out).
- /download?source=guides is indexable (canonical -> /download, identical title/description/text). Not in sitemap (correct) but it is linked internally. Fix: link to /download plain, or use noindex/parameter-free link; keep canonical.
- Correctly absent: /buy-now, /recover (noindex), files (dmg, zip, jpg, txt).
- Nothing in the sitemap is non-200, redirected, noindex, or non-self-canonical. Home canonical is https://cleardisk.app (no slash) vs sitemap https://cleardisk.app/: equivalent, harmless.

## Findings
1. Medium: lastmod bulk-bumped on 2026-11-07 (69-76 pages) - set lastmod only on substantive edits; keep per-page date from content commit, not build time.
2. Medium: ~12 guides at 2-3 inlinks - add contextual/related links.
3. Low: 18 pages have no on-page modified date; unverifiable lastmod.
4. Low: /download?source=guides indexable duplicate - link to clean URL.
5. Low: /privacy, /terms omitted.
6. Info: no change needed to flat URLs, index, or image/video sitemaps.
