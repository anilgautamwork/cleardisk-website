# GEO / AI Search Readiness: cleardisk.app

Audit date: 2026-11-21. Inputs: the existing crawl (191 HTML pages) plus live checks: about 40 curl requests to cleardisk.app, plus GitHub, Wikidata, Wikipedia, HN Algolia, YouTube and Bing.
Scripts: `scratchpad/scripts/cite.py` (passage extraction).

## AI Search Readiness score: 47 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 55 | 13.8 |
| Structural readability | 20% | 62 | 12.4 |
| Multi-modal content | 15% | 15 | 2.3 |
| Authority & brand signals | 20% | 35 | 7.0 |
| Technical accessibility | 20% | 60 | 12.0 |
| **Total** | | | **47** |

### Platform scores (inferred from the evidence below)
| Platform | Score | Basis |
|---|---|---|
| Google AI Overviews | 55 | Googlebot gets 200 with full SSR HTML and schema is broad. Held back by Organization-only authorship, few specific figures and no unique data. Google-Extended has no effect on AIO inclusion. |
| ChatGPT Search | 50 | OAI-SearchBot and ChatGPT-User get 200. GPTBot gets 403, which affects training only, not search. The weak point is entity ambiguity: several other products are also called "ClearDisk". |
| Perplexity | 20 | **PerplexityBot gets 403 at the Cloudflare edge**, so Perplexity's index crawler cannot fetch any page. Perplexity-User (user-triggered fetch) gets 200. |
| Bing Copilot | 50 | bingbot gets 200. Bing's index has a stale homepage title ("ClearDisk — Clear System Data on Mac"), and a Bing search for "cleardisk mac" ranks cleardisk.app at #9, behind Clear Disk Info and CrystalDiskInfo. |

## 1. AI crawler access (OBSERVED)

robots.txt, live: `User-Agent: * / Allow: / / Disallow: /api/` plus Sitemap. It has no AI-specific groups and **no Content-Signal directives**. Cloudflare's managed robots.txt is not in effect, because nothing is prepended.

Cloudflare edge results, using spoofed UA strings from a non-verified IP. Paths tested: `/` (184,316 B normally) and `/what-is-system-data-on-mac` (102,919 B):

| UA | Governs | Result |
|---|---|---|
| Chrome desktop (baseline) | n/a | 200, full |
| Googlebot | Google Search + AI Overviews | 200, full |
| bingbot/2.0 | Bing + Copilot (and ChatGPT search via Bing) | 200, full |
| OAI-SearchBot | ChatGPT Search citations | 200, full |
| ChatGPT-User | ChatGPT user-triggered fetch | 200, full |
| Claude-SearchBot | Claude search | 200, full |
| Claude-User | Claude user fetch | 200, full |
| Perplexity-User | Perplexity user fetch | 200, full |
| Applebot / Applebot-Extended | Siri/Spotlight / Apple training | 200, full |
| DuckAssistBot, Meta-ExternalAgent, MistralAI-User | various | 200, full |
| Google-Extended | robots.txt token only, never sent as a UA; test not meaningful | 200 |
| **GPTBot** | OpenAI training | **403 "Your request was blocked." (25 B, text/plain, server: cloudflare)** |
| **ClaudeBot** | Anthropic training | **403** |
| **PerplexityBot** | **Perplexity search index** | **403** |
| **CCBot** | Common Crawl / training | **403** |
| **Amazonbot** | Alexa / Rufus answers | **403** |
| Bytespider, cohere-ai | training | 403 |

- `/robots.txt` returns 200 even to the blocked UAs. `/sitemap.xml` returns 403 to GPTBot.
- Observed: the blocked set matches Cloudflare's "Block AI bots" / AI Crawl Control category list, which classifies PerplexityBot and Amazonbot as AI crawlers.
- Inferred: because spoofed UAs from a non-bot IP are blocked, the rule matches on user agent. Real, verified bots will almost certainly be blocked too.
- Inferred: robots.txt says "Allow everything" while the edge returns 403. Crawlers get two contradictory signals and the blocks are invisible to anyone who reads robots.txt.

## 2. llms.txt (OBSERVED)
- `/llms.txt`: **404** (45 KB HTML 404 page). `/llms-full.txt`: **404**. Status: missing.
- RSL licensing: none observed.
- Low impact: no major AI search engine has said it uses llms.txt for ranking. It is cheap to add, though, and Markdown-delivery questions belong to the agent-readiness specialist.

## 3. Citability: 6 guides + homepage (OBSERVED unless marked)

Pages sampled: what-is-system-data-on-mac, free-up-space-on-mac, clean-docker-disk-space-mac, purgeable-space-on-mac, how-much-free-space-to-keep-mac, cleanmymac-alternative, and the homepage.

What works:
- Every guide has a "Common questions" block of question-phrased H3s. The first paragraph under each one is a **direct, self-contained answer of 31-55 words**, close to the 40-60 word target. Examples:
  - "Is running docker system prune safe?" gets a 39-word answer.
  - "Why doesn't Apple give a percentage for free disk space on Mac?" gets a 48-word answer with a 256 GB vs 4 TB example.
  - These answers are mirrored in FAQPage JSON-LD.
- Each section's lead paragraph is 35-56 words and on-topic. The content is server-rendered with no client-side rendering gaps.
- Sourcing is strong: support.apple.com is linked 355 times, and pages say "Apple lists… / Apple's Disk Utility guide explains…". cleanmymac-alternative names dated, attributed prices ("MacRumors reported $39.95 per year or $119.95…", "Macworld's July 2026 roundup…") and a stated method ("five practical criteria… 3-year cost").
- apple-intelligence-storage-mac has 39 specific figures, for example "Apple states… up to 14 GB… M3… 12 GB unified memory". chrome-on-device-ai-model-mac has measured values ("about 4 GB", "22 GB free"). These are the strongest citation candidates.
- Visible `<time>` dates are present, and JSON-LD carries datePublished/dateModified.

Weaknesses:
- **Hedged, number-free answers on the head-topic pages.** Sitewide, **131 of 191 pages contain no GB/MB/TB/% figure**, and the median is 0.
  - what-is-system-data-on-mac answers "How do I get rid of 100GB of System Data?" with "there is no guaranteed amount". It names no folders such as ~/Library/Caches or /private/var/folders and gives no typical sizes.
  - Inferred: an AI engine will prefer a competitor sentence like "System Data typically includes Time Machine snapshots (often 10-50 GB)…" over "Its size is not an estimate of removable junk."
- **Title/content mismatch:** free-up-space-on-mac is titled "12 Steps Ranked by GB Saved", and its meta description says "steps ranked by gigabytes saved". The body has **5 steps and one GB figure**, which comes from a related-guide teaser. Engines that check a page's claims against its text may discount it. It can also hurt trust in Google's helpful-content assessment.
- **Zero `<table>` elements sitewide.** Comparison pages (cleanmymac-alternative, daisydisk-alternative, best-free-mac-cleaner, cleardisk-vs-cleanmymac, how-much-storage-mac) put tabular data in prose or cards. Tables are among the most-extracted formats for AI answers.
- Only **95 of 3,137 H2s (3%) are questions**. The main sections are imperative ("1. Measure Docker's actual usage"). The FAQ H3s make up for this partly.
- Repeated boilerplate passages on every guide ("These guides combine the linked official guidance…", the CTA block, related-guide teasers) dilute passage extraction. Minor.
- Homepage: product copy only, with no definitional "ClearDisk is a … for macOS 15+ that …" sentence in the body. The SoftwareApplication JSON-LD description does say this.

## 4. Authority & entity signals (OBSERVED)
- Author on all Article schema is the `Organization` "ClearDisk". The visible byline is "By ClearDisk". **No Person entity appears on any page**: no named author, no reviewer, no credentials.
- Organization schema has legalName TechMarbles Web Solutions Pvt. Ltd., foundingDate 2018 (the company), and an address in Mohali, IN. `sameAs` lists only 2 GitHub repos (anilgautamwork/cleardisk-app and anilgautamwork/cleardisk-website). Both are public with 0 stars and no description or homepage set.
- **Wikidata Q141806146** "ClearDisk: disk space analysis and cleanup software for macOS" exists:
  - P31 = software, P306 = macOS, P856 = https://cleardisk.app.
  - Last modified 2026-10-22, with no sitelinks and no references.
  - **It is not in the site's sameAs.** No Wikipedia article exists (exact-phrase search: 0 hits).
- Date pattern: 100 pages have datePublished 2026-09-24, and 69 pages share dateModified 2026-11-07. Inferred: this reads as a bulk publish or refresh rather than per-article revision. Low risk, but it weakens "freshness" as a signal.

## 5. Brand mentions & name collision (OBSERVED where stated)
"ClearDisk" does **not** resolve uniquely to cleardisk.app:
- **bysiber/cleardisk** (GitHub): "Free macOS menu bar app to visualize and clean developer caches (Xcode, node_modules…)". It has **760 stars and 46 forks**, was created 2026-02, has its own Homebrew tap (bysiber/homebrew-cleardisk) and a homepage at bysiber.github.io/cleardisk. It is the same category and platform, and it overlaps cleardisk.app's developer-cache guides directly.
- **Nektony "ClearDisk"**: an older Mac cleaner app. YouTube's top results for `"cleardisk" mac` are Nektony videos ("How To: Clear Disk Space in a Minute - Nektony ClearDisk", "How to Delete Locked Language Resources - ClearDisk"). **No YouTube video from cleardisk.app was found.**
- Clear Disk Info (Carifred, Windows), the Microsoft `Clear-Disk` PowerShell cmdlet and CrystalDiskInfo take Bing results #1-8 and #10 for "cleardisk mac". cleardisk.app ranks #9.
- 10 other small GitHub repos are named cleardisk (macOS and Windows cleaners).
- Hacker News (Algolia): no mention of cleardisk.app.
- Reddit, Product Hunt and AlternativeTo returned **403 to automated requests, so presence is unverified**. MacUpdate `/app/mac/cleardisk` returned 404. There is no Homebrew cask named `cleardisk`.
- Inferred: when a user asks ChatGPT or Perplexity "what is ClearDisk" or "is ClearDisk safe", the engine is likely to blend the bysiber open-source app, Nektony's product and this one. Third-party evidence for cleardisk.app is thin: a press kit exists on-site, but no press coverage was found.

## 6. Realistic AI-citation targets (INFERRED)
High: niche or new topics where Apple, MacPaw and Macworld have little coverage and the page has specific figures:
- apple-intelligence-storage-mac (14 GB / M3 / 12 GB figures)
- chrome-on-device-ai-model-mac (OptGuideOnDeviceModel, ~4 GB, 22 GB free)
- dasd-high-cpu-memory-mac (macOS 27)
- find-intel-apps-on-mac (before macOS 28)
- ollama-models-location-mac (needs size figures)
- docker-raw-file-mac / docker-dangling-vs-unused-images
- pip-no-cache-dir
- clear-cargo-cache-mac / clear-cocoapods-cache-mac
- how-much-free-space-to-keep-mac (a well-argued "no Apple percentage" answer)

Medium: purgeable-space-on-mac, private-var-folders-mac, sleepimage-file-mac and com-apple-bird-taking-space. These are definitional queries, so answers must lead with a definition plus typical size.

Low: head terms such as "free up space on mac", "what is system data on mac", "best free mac cleaner" and "cleanmymac alternative". Apple Support, MacPaw, Macworld, MacRumors and Reddit dominate these. cleanmymac-alternative is the best-built of the group and is mostly a candidate for Perplexity, which is blocked.

## 7. Findings (severity, evidence, fix)

1. **Critical: PerplexityBot (and Amazonbot) blocked at the Cloudflare edge.**
   - Evidence: 403 "Your request was blocked." on `/` and on guides, while robots.txt allows everything.
   - Fix: in Cloudflare, go to Security → Bots / AI Crawl Control. Set PerplexityBot (and Amazonbot if Alexa/Rufus matter) to Allow, or turn off "Block AI bots" and control training bots in robots.txt instead. Re-test with the curl matrix above.
2. **High: robots.txt contradicts the edge, and no Content-Signal is set.**
   - Fix: state the policy explicitly in robots.txt. Add `User-agent: GPTBot / ClaudeBot / CCBot / Google-Extended / Applebot-Extended / cohere-ai: Disallow: /` if training opt-out is intended, and keep `Allow` for OAI-SearchBot, Claude-SearchBot, PerplexityBot, bingbot and Googlebot. Optionally add `Content-Signal: search=yes, ai-input=yes, ai-train=no`. Keep the WAF and robots.txt consistent.
3. **High: brand entity collision.**
   - Evidence: bysiber/cleardisk (760 stars) and Nektony ClearDisk own the GitHub and YouTube results. Organization sameAs lists only 2 zero-star repos, and the Wikidata QID is not linked.
   - Fix:
     - Add the Wikidata URL to Organization/SoftwareApplication `sameAs`. Enrich Q141806146 with developer (TechMarbles), publication date, version and a reference.
     - Consistently use a disambiguating name ("ClearDisk for Mac by TechMarbles") in the About page, the homepage H1 area and the press kit.
     - Add a homepage sentence: "ClearDisk (cleardisk.app) is a paid native macOS app… not affiliated with the open-source bysiber/cleardisk or Nektony ClearDisk." This only helps if it is factually accurate.
     - Set descriptions and homepages on the GitHub repos.
4. **High: no named human authorship.**
   - Evidence: 0 pages with Person schema; byline is "By ClearDisk".
   - Fix: add a real author/reviewer Person (name, role, short bio and Mac/dev credentials, sameAs LinkedIn/GitHub) on the About page. Reference it in Article `author`/`reviewedBy` and in a visible byline.
5. **High: answers lack specific, quotable figures on head pages.**
   - Evidence: 131/191 pages have 0 size figures. System Data and Xcode DerivedData pages give no typical sizes or paths.
   - Fix: under each question H2/H3, lead with a definition sentence plus 1-2 measured numbers and the named path. Example: "System Data is… On a test MacBook Air (macOS 26, 512 GB) it was 38 GB, mostly ~/Library/Caches (9 GB), Time Machine snapshots (14 GB)…". Publish one small original dataset, for example median System Data across N scans, from opt-in or test machines.
6. **Medium: free-up-space-on-mac promises "12 Steps Ranked by GB Saved" but delivers 5 unranked steps.**
   - Fix: either rewrite the body to 12 steps with GB estimates in a table, or retitle to "5 safe steps".
7. **Medium: zero tables sitewide.**
   - Fix: add HTML `<table>`s to the comparison and alternative pages (app, price, one-time vs subscription, free tier, macOS minimum, preview before delete), to how-much-storage-mac (256/512/1 TB by use case) and to time-machine-drive-size.
8. **Medium: thin off-site footprint and unverifiable listings.**
   - Evidence: no HN, YouTube or press mentions found; MacUpdate 404; no Homebrew cask.
   - Fix: publish 2-3 short YouTube demos titled "ClearDisk for Mac: …" (YouTube mentions correlate most strongly with AI citations). Submit to AlternativeTo, MacUpdate, Product Hunt and Homebrew Cask. Take part, as a disclosed developer, in r/macapps and r/MacOS threads.
9. **Medium: multi-modal content.**
   - Evidence: 183/191 pages have 0 images, 0 video, one shared og:image.
   - Fix: add annotated screenshots of Storage settings and Terminal output to the top 20 guides, with descriptive alt text and per-page og:images.
10. **Low: /llms.txt missing.**
    - Fix: add `/llms.txt` with an H1, a one-paragraph product summary, and grouped links to the top guides (System Data, free up space, Docker/Xcode/dev caches, Apple Intelligence storage, pricing, FAQ).
11. **Low: bulk-identical dates** (100 pages published 2026-09-24; 69 modified 2026-11-07).
    - Fix: change dateModified only on substantive edits and show a short "What changed" note on updated guides.
12. **Low: question-phrased H2s are only 3%.**
    - Fix: rephrase key section H2s as the user's question where natural ("How much space does Docker actually use?"), keeping the direct 40-60 word answer immediately below.

## Observed vs inferred
- Observed: all HTTP statuses and sizes, robots.txt content, llms.txt 404s, schema/author/date data, passage word counts, table/number counts, Wikidata/GitHub/YouTube/Bing/HN results.
- Inferred:
  - That verified (real-IP) bots receive the same 403 as the spoofed UAs.
  - Platform scores.
  - Likelihood of entity blending in AI answers.
  - Ranking of citation targets.
  - Reddit, Product Hunt and AlternativeTo presence (unverified, 403).

## audit-data.json (AI Search Readiness category)
```json
{"category":"AI Search Readiness","score":47,
 "dimensions":{"citability":55,"structure":62,"multimodal":15,"authority":35,"technical":60},
 "platforms":{"google_aio":55,"chatgpt":50,"perplexity":20,"bing_copilot":50},
 "crawlers":{"Googlebot":200,"bingbot":200,"OAI-SearchBot":200,"ChatGPT-User":200,"Claude-SearchBot":200,"Claude-User":200,"Perplexity-User":200,"Applebot":200,"GPTBot":403,"ClaudeBot":403,"PerplexityBot":403,"CCBot":403,"Amazonbot":403,"Bytespider":403,"cohere-ai":403},
 "llms_txt":"missing","content_signal":"absent","rsl":"absent",
 "findings":[
  {"id":"geo-perplexitybot-blocked","severity":"Critical"},
  {"id":"geo-robots-edge-mismatch","severity":"High"},
  {"id":"geo-entity-collision","severity":"High"},
  {"id":"geo-no-person-author","severity":"High"},
  {"id":"geo-few-specific-figures","severity":"High"},
  {"id":"geo-title-body-mismatch-free-up-space","severity":"Medium"},
  {"id":"geo-no-tables","severity":"Medium"},
  {"id":"geo-thin-offsite-footprint","severity":"Medium"},
  {"id":"geo-no-images-video","severity":"Medium"},
  {"id":"geo-llms-txt-missing","severity":"Low"},
  {"id":"geo-bulk-dates","severity":"Low"},
  {"id":"geo-few-question-h2","severity":"Low"}]}
```
