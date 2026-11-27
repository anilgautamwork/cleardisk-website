# Content Quality / E-E-A-T: cleardisk.app

Audit date: 2026-11-21. Source: the existing crawl (191 HTML pages, 186 in the sitemap). Nothing was re-crawled. Scripts are in `scratchpad/cq/` (txt.py, ana.py, sh.py, pat.py, m2.py). Body text is the `<main>` element from the H1 down to "References". The CTA block and the related-guides block are excluded.

## Scores

| Metric | Score |
|---|---|
| **Content Quality (overall)** | **62 / 100** |
| E-E-A-T composite (skill-internal weights) | 59 / 100 |
| - Experience (20%) | 45 |
| - Expertise (25%) | 68 |
| - Authoritativeness (25%) | 45 |
| - Trustworthiness (30%) | 72 |
| AI citation readiness (content side only) | 70 / 100 |
| Templated metadata (metadata_template.py, 188 indexable pages) | site_risk **low**, templated_ratio 0.0, no shared CTA phrases |

The overall score is my judgement. It weighs a reasonably accurate, careful corpus that is unique at the text level against scaled-content patterns, an anonymous byline, inflated freshness dates and stale product claims.

## Sample I read in full or in large part

- Core pages: /, /about, /features, /pricing.
- Guides (11): /what-is-system-data-on-mac, /clear-system-data-on-mac, /sleepimage-file-mac, /purge-command-mac-memory, /apple-intelligence-storage-mac, /uninstall-rosetta-2-mac, /clean-docker-disk-space-mac, /remove-language-files-mac, /archive-icloud-drive-to-mac, /best-free-mac-cleaner, /cleardisk-vs-cleanmymac.
- Blog: /blog/how-should-i-clean-my-mac, /blog/kernel-task-high-cpu-mac.
- Competitor pages: /omnidisksweeper-alternative and /cleardisk-vs-cleanmymac.
- FAQ: /faq/system-data, /faq/cleardisk.

## What works

- **Technical accuracy is good in the sample.** I judged these claims correct against my own knowledge of macOS:
  - pmset hibernatemode defaults, and that the hibernation file must stay on the root volume (/sleepimage-file-mac).
  - purge targets the disk buffer cache and excludes anonymous memory (/purge-command-mac-memory).
  - Removing .lproj folders breaks code signatures (/remove-language-files-mac).
  - Rosetta is supported through macOS 27 and is limited from macOS 28 (/uninstall-rosetta-2-mac).
- **The guides cite primary sources.** They point to man pages, Apple Support and vendor docs (355 support.apple.com links). Read-only commands are kept separate from destructive ones.
- **Comparison pages disclose the conflict of interest.** For example, "We make ClearDisk and have not run a side-by-side performance test" (/best-free-mac-cleaner) and the disclosure paragraph on /cleardisk-vs-cleanmymac.
- **/about names the company, city, founding year and support email, and has a "Using our guides" editorial note.** /about, /privacy, /terms, /support and /press are each linked from all 191 pages (measured).
- **Product promotion in guide bodies is moderate (measured).** The median is 2.9 "ClearDisk" mentions per 1,000 words. The outliers are /cleardisk-vs-cleanmymac (35.9), /archive-icloud-drive-to-mac (14.1), /daisydisk-alternative (9.9) and /best-free-mac-cleaner (9.8). Guides consistently say the built-in macOS route works without buying anything. I judge the push acceptable. Every guide carries the same two CTA blocks, but they sit outside the main copy.
- **Metadata is not templated (measured).** Duplicate body text is negligible: the median page has 96% unique 5-word shingles, and the minimum is 85% (/delete-files-on-mac, /uninstall-apps-on-mac).

## Findings

### 1. High: scaled-production footprint (structural templating, single-day publishing)
**Measured:**
- 100 of the 168 dated articles carry `article:published_time` 2026-09-24. A further 25 are dated 2026-09-06 and 17 are dated 2026-09-05. In total, 168 articles were published in about 11 weeks.
- All 163 guides share the same skeleton: breadcrumb, an "A LITTLE MORE CLARITY" kicker, a "By ClearDisk" byline, an "ON THIS PAGE" table of contents, the same CTA line ("Your files deserve a second look", 168 pages), and an H2 "Common questions".
- 138 of 163 guides use numbered "1." step H2s. 143 of 163 have exactly 4 FAQ questions.
- Text-level overlap is low (median 4.3% of sentences shared, at most 9.4%). The copy is not copy-pasted.

**Judged:** the pages are not spun duplicates. Each one does contain topic-specific substance. The risk comes from the pattern: one day of bulk publishing, an identical skeleton and voice, many narrow sibling pages, and an anonymous byline. Together these match how the Sept 2025 QRG describes "scaled content" closely enough to be at risk in a core update. The risk is helpful-content dampening across the whole site rather than a manual action.

**Fix:**
- Give the hub pages a different, hand-built structure from the leaf pages.
- Vary the FAQ count to fit the real question set.
- Consolidate thin siblings (see finding 3).
- Stop launching guides in large single-day batches.
- Add a first-hand element to each guide before publishing more.

### 2. High: no named author or reviewer; the experience signals are thin
**Measured:**
- All 168 Article and BlogPosting records use `author: Organization "ClearDisk"`.
- The visible byline is "By ClearDisk" on every guide.
- No page carries "reviewed by", "fact-checked" or a methodology page (grep: 0 hits).
- Only 6 of 163 guides contain first-hand test language: /com-apple-bird-taking-space, /private-var-folders-mac, /whatsapp-taking-up-space-on-mac, /steam-games-storage-mac, /best-free-mac-cleaner, and /purge-command-mac-memory (which says "we checked the installed manual").
- Only 29 of 163 guides quote any concrete GB, MB or TB figure.
- Several pages explicitly disclaim testing, for example /purge-command-mac-memory: "we did not run purge or measure a before-and-after speed improvement".
- The homepage and /what-is-system-data-on-mac use "illustrative" numbers.
- /about mentions the founder only in passing ("[name] also makes WhySlow"). The name is never introduced before that sentence and is not linked to any author entity.

**Fix:**
- Create /about/authors (or one person page) with a real author or editor, their Mac and development credentials, and links to GitHub or LinkedIn.
- Switch the schema `author` to Person and show "Written by X · Reviewed by Y · Tested on [Mac model], macOS 27.x" on each guide.
- Add one real measurement per guide: a before/after screenshot or `du` output from a named test Mac.

### 3. High: keyword cannibalisation among guides, FAQ hubs and the blog
I judged intent from titles and H1s. The bodies do not copy each other (5-gram containment ≤ 3.8% in every pair checked), but the pages compete for the same queries:

| Cluster / query | Competing URLs |
|---|---|
| "System Data mac" | /what-is-system-data-on-mac, /clear-system-data-on-mac, /other-storage-on-mac, /faq/system-data (whose FAQ includes "Where does System Data actually live?"), /macos-storage-category-size, /mac-storage-glossary |
| "mac storage full / free up space" | /free-up-space-on-mac, /mac-storage-full, /find-what-is-filling-disk-mac, /faq/mac-storage-full, /faq/disk-cleanup, /blog/how-should-i-clean-my-mac, /free-up-space-without-deleting-files |
| "check storage on mac" | /how-to-check-storage-on-mac, /check-disk-space-mac-terminal, /find-what-is-filling-disk-mac, /find-large-files-on-mac, /show-folder-sizes-finder-mac |
| "clear cache mac" | /clear-cache-on-mac, /library-caches-folder-mac, /faq/clear-cache, /clear-browser-cache-mac |
| Docker disk space (9 pages) | /clean-docker-disk-space-mac and /docker-raw-file-mac (both target Docker.raw), /delete-docker-images-mac and /docker-dangling-vs-unused-images (both target prune -a), /remove-docker-containers-mac, /remove-docker-volumes-mac, /clear-docker-build-cache-mac, /docker-overlay2-on-mac, /docker-image-in-use-conflict |
| JS/Python caches | /clear-npm-cache-mac (title: "plus pnpm, Yarn and pip") vs /clear-yarn-pnpm-cache-mac vs /clear-pip-cache-mac vs /pip-no-cache-dir |
| Disk Utility | /disk-utility-mac (title includes "First Aid") vs /disk-utility-first-aid-mac |
| macOS update space | /not-enough-space-to-update-macos vs /mac-storage-full-after-macos-update vs /delete-macos-installer-mac |
| Mac cleaner comparisons | /best-free-mac-cleaner vs /cleanmymac-alternative vs /disk-space-analyzer-mac, and /daisydisk-alternative vs /omnidisksweeper-alternative |
| Uninstall apps | /uninstall-apps-on-mac vs /faq/uninstall-apps |

**Fix:**
- Choose one owner per query, using GSC query-to-page data to confirm.
- Change the /clear-npm-cache-mac title to npm only.
- Drop "First Aid" from the /disk-utility-mac title.
- Merge /docker-dangling-vs-unused-images into /delete-docker-images-mac, and /docker-raw-file-mac into /clean-docker-disk-space-mac (or the reverse), with 301 redirects.
- Keep /faq/* pages as short-answer hubs and remove questions that restate a guide's H1, such as "Where does System Data actually live?".
- Make /mac-storage-full the urgent-triage page and /free-up-space-on-mac the comprehensive page, and cross-link them.

### 4. High: misleading "Tested" title claim on /best-free-mac-cleaner
**Measured:** the title is "7 Best Free Mac Cleaners in 2026 (Tested on macOS Sequoia)". The body says "We make ClearDisk and have not run a side-by-side performance test". The only test described was ClearDisk 2.0.0 on **macOS 27.0.1**. The list also counts CleanMyMac ("Limited trial") and ClearDisk (paid cleanup) as "free".

**Judged:** this is a trust and QRG "deceptive" problem that sits on a money page.

**Fix:** retitle to something like "Free Mac Cleaners Compared (2026): What Each Actually Does Free". Alternatively, run and document a real multi-app test before claiming "Tested".

### 5. Medium: freshness dates bumped mainly for metadata and link edits
**Measured:** 69 guides show `article:modified_time` 2026-11-07. In the repo, commit d1bd586 on 2026-11-07 changed `updated:` on 69 guides. Its diff in lib/guides*.ts is dominated by title (118 removed and 107 added lines), internal-link label/href (52 each), cluster and pillar fields, and 15 descriptions. It touches only about 10 `paragraphs` fields plus about 362 added string lines in total, roughly 5 per page. 87 of 168 pages have modified equal to published.

**Judged:** many of the 11-07 "updates" are not substantive. Google states that date changes without meaningful edits should be avoided.

**Fix:** bump `updated` only when body guidance changes, and add a visible "What changed" note when you do.

### 6. Medium: stale product versions in body copy
**Measured:** the current version is 2.2.1, but the body copy cites:
- ClearDisk **1.1** on /archive-icloud-drive-to-mac, /icloud-drive-stuck-uploading-mac, /icloud-drive-taking-up-space-on-mac and /icloud-remove-download-missing-mac.
- **2.0.0** on /best-free-mac-cleaner, /clear-system-data-on-mac, /delete-files-on-mac, /find-large-files-on-mac, /mac-storage-not-updating-after-deleting-files, /blog/appcleaner-os-x and /blog/how-should-i-clean-my-mac.
- **2.1.0** on /keep-icloud-files-downloaded-mac and /mac-log-files.
- **2.2.0** on all 3 of the other /blog posts.

Several of the pages citing 2.0.0 also carry an 11-07 "modified" date.

**Fix:** keep version-specific test notes but label them clearly ("tested in 2.0.0; behaviour unchanged in 2.2.1"), or re-verify them. Add a check-seo test that flags product version strings older than the current release.

### 7. Medium: accuracy risk on fast-moving claims
**Judged; I could not verify these past my knowledge.** /apple-intelligence-storage-mac and 5 other pages rely on:
- the "macOS 27 Golden Gate" name,
- "MacBook Neo",
- "macOS 27 removed the master Apple Intelligence off switch",
- specific readings of 20.67, 22.42, 24.35 and 30.16 GB.

The sources are MacRumors, Tom's Guide, hometechops.com and the CleanMyMac blog. That is weaker sourcing than the Apple and man-page citations used elsewhere. /cleardisk-vs-cleanmymac makes price claims ("one-time from $119.95", "roughly $120 … 3-year") that need periodic re-checking.

**Fix:**
- Re-verify the macOS 27 naming and the toggle claim against Apple's own documentation.
- Drop the hometechops and CleanMyMac blog citations.
- Give each competitor-price block a visible "Prices checked YYYY-MM-DD" stamp and recheck it monthly.

### 8. Medium: heavy hedging reduces helpfulness on some how-to pages
**Judged.**
- /clean-docker-disk-space-mac "deliberately" omits a prune command. The query "clean docker disk space mac" expects `docker system prune` with clear caveats.
- /what-is-system-data-on-mac has the title "…Where It Lives", but the body says "There is no single folder" and lists no example paths beyond the lede.
- 23 guides use "does not establish / not evidence" style constructions (measured).

The caution is a real trust strength. Over-applied, it gives an under-delivering answer.

**Fix:** give the direct answer first (the command or the paths) with the safety caveat beside it. Make the body match what the title promises.

### 9. Low: readability is acceptable but dense
**Measured:** across the guides, the median Flesch Reading Ease is 56.3 and the median FK grade is 10.1, with 19 words per sentence. The hardest pages are /dasd-high-cpu-memory-mac (35), /find-intel-apps-on-mac (38), /mac-processes-explained (38), /recover-deleted-icloud-drive-files-mac (40) and /windowserver-high-cpu-mac (41).

The "N min read" labels understate length. Examples: /what-is-system-data-on-mac is 1,550 page words (about 950 body words) and is labelled "3 min". The median body is 953 words, mostly labelled 3 min.

**Fix:** split long hedged sentences and recompute reading time from body words at about 200 wpm.

### 10. Low: FAQ hub H1s contain the brand suffix
**Measured:** /faq/system-data has the H1 "FAQ: System Data Questions & Short Answers | ClearDisk". All 7 /faq/* pages repeat this pattern. Their shared 5-gram Jaccard is 0.12–0.15, the highest of any page group.

**Fix:** remove "| ClearDisk" from the H1s and write a unique intro for each hub.

### 11. Low: competitor pages break the house voice
**Judged.** /omnidisksweeper-alternative uses marketing superlatives ("jump out instantly"), ranks ClearDisk "Pick 2", and has a logically inverted instruction ("Before installing any disk analyzer … grant it Full Disk Access"). It also has only 2 inlinks.

**Fix:** match the disclosure standard of /cleardisk-vs-cleanmymac, fix the sentence, and add a dated "how we evaluated" note.

## Content minimums
I measured these. Every guide clears the 1,500-word blog floor or is near it in page words. The median body (main copy only) is 953 words, which is adequate for single-task how-tos. /pricing has 458 words, /support 375 and /blog 392. These are utility pages, and their counts are acceptable for their intent. /homepage (1,561) and /features (1,059) clear their floors.

## Structured findings (for audit-data.json, category "Content Quality")

```json
{"category":"Content Quality","score":62,"eeat":{"experience":45,"expertise":68,"authoritativeness":45,"trustworthiness":72,"composite":59},"ai_citation_readiness":70,
"metadata_template":{"site_risk":"low","templated_ratio":0.0,"shared_cta_phrases":{}},
"findings":[
{"id":"scaled-structure","severity":"High","evidence":"100/168 articles published 2026-09-24; 163/163 guides identical skeleton; 143/163 exactly 4 FAQs; median 96% unique 5-grams","fix":"vary structure, consolidate siblings, add first-hand element, stop batch launches"},
{"id":"no-named-author","severity":"High","evidence":"168 Article author=Organization; 'By ClearDisk' byline; 6/163 guides with first-hand tests; 0 reviewed-by/methodology","fix":"Person author + reviewer, author page, tested-on line, real measurements"},
{"id":"cannibalisation","severity":"High","evidence":"System Data, storage-full, check-storage, cache, 9 Docker pages, npm/yarn/pip, disk-utility, update-space, cleaner comparisons clusters","fix":"one owner per query, retitle, merge+301 Docker/npm duplicates, slim FAQ hubs"},
{"id":"misleading-tested-title","severity":"High","evidence":"/best-free-mac-cleaner title 'Tested on macOS Sequoia' vs body 'have not run a side-by-side test', test on macOS 27","fix":"retitle or run documented test"},
{"id":"freshness-bump","severity":"Medium","evidence":"69 guides modified 2026-11-07; commit d1bd586 mostly titles/links (~10 paragraphs fields changed)","fix":"bump updated only on substantive body change; show change note"},
{"id":"stale-versions","severity":"Medium","evidence":"ClearDisk 1.1 on 4 pages, 2.0.0 on 7, 2.1.0 on 2, 2.2.0 on 3; current 2.2.1","fix":"re-verify or label; add CI check"},
{"id":"volatile-claims","severity":"Medium","evidence":"/apple-intelligence-storage-mac macOS 27 'Golden Gate', MacBook Neo, third-party GB readings; competitor prices","fix":"verify vs Apple, drop weak sources, date-stamp prices"},
{"id":"over-hedging","severity":"Medium","evidence":"/clean-docker-disk-space-mac omits prune; /what-is-system-data-on-mac title promises 'Where It Lives' but no paths","fix":"direct answer first, caveat beside it"},
{"id":"readability","severity":"Low","evidence":"Flesch median 56.3, FK 10.1; read-time labels understate","fix":"shorter sentences, recompute read time"},
{"id":"faq-h1-brand","severity":"Low","evidence":"7 /faq/* H1s end '| ClearDisk'","fix":"remove suffix, unique intros"},
{"id":"competitor-voice","severity":"Low","evidence":"/omnidisksweeper-alternative superlatives, self-ranked Pick 2, inverted FDA instruction","fix":"disclosure + evaluation note, copy fix"}]}
```
