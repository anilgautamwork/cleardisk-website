# On-Page SEO — cleardisk.app

Score: 82/100 (88 on tag hygiene alone; lowered for the title/body mismatches and missing tables found by the content and search-intent reviews). Source: crawl of 201 URLs on 2026-11-21 (190 unique HTML pages).

## What works
- Every page has exactly one H1, a unique title, a unique meta description and a self-referencing canonical.
- Title length: median 53 characters; 140 of 190 sit in the 50-60 range. Only 2 exceed 60 (/ at 64, /features at 63).
- Description length: median 154; 187 of 190 are within 120-160.
- og:title matches the title on all pages; twitter:card is summary_large_image everywhere.
- Every page links to /download and /pricing. No internal link points at a redirect or an error.
- Guides carry a median of 16 H2s and about 8 contextual (non-navigation) internal links.

## Findings
| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| Medium | One og:image for the whole site | All 190 pages use https://cleardisk.app/og.png | Generate a per-page OG image (title on brand background) for guides and comparison pages. Helps click-through from social and chat apps. |
| Medium | Weak titles on trust pages | /faq "Mac storage FAQ — ClearDisk" (27), /privacy (19), /terms (27) | Low priority for ranking; lengthen /faq to name the topics it covers. |
| Medium | Thin contextual linking on 8 pages | 8 pages have 3 or fewer in-body internal links; about 12 guides receive only 2-3 inlinks | Add a "Related guides" block per cluster (see sitemap findings). |
| Low | Homepage and /features titles overflow | 64 and 63 characters | Trim to 60 or accept truncation of the brand suffix. |
| Low | Brand absent from 168 guide titles | Only 22 of 190 titles contain "ClearDisk" | Acceptable for informational queries; no change needed unless brand recall becomes a goal. |
| Low | H1 text concatenates across line breaks | e.g. "See what’s filling your Mac,and what’s keeping it busy." | Add a space or a visually-hidden space at the line break so the text reads correctly to crawlers and screen readers. |
| Low | Footer and nav headings are H2s | "Learn", "Support", "Features", "Product", "Legal", "Get ClearDisk" appear as H2 on every page | Demote footer column labels to non-heading elements so the outline reflects page content. |
| Info | Large same-intent clusters | 21 cache guides, 10 iCloud, 9 Docker, 7 uninstall, 5 storage-full | See content findings for cannibalisation review. |
