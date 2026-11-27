# Images — cleardisk.app

Score: 50/100. Source: crawl of 201 URLs on 2026-11-21.

## What works
- All 11 <img> elements have width and height and are lazy-loaded; 10 of 11 have descriptive alt text (the empty one is decorative).
- Alt text is specific and honest (names the sample files and sizes shown).

## Findings
| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| High | 183 of 191 pages contain no image at all | Only /press and 7 guides have an <img>; the homepage, /features, /pricing and /download have none (the UI mock-ups are inline SVG/HTML) | Add real app screenshots to the homepage, /features and the top guides. Images earn Google Images traffic, enable Article rich-result thumbnails and are what the ranking competitors show. |
| Medium | Only 3 distinct content images across about 170 guides | sample-storage-map.jpg, sample-removal-review.jpg, locked-sample-file-mac.jpg are reused | Capture one original screenshot per high-value guide (the macOS Storage settings pane, the Terminal output, the ClearDisk view for that category). |
| Medium | Press icon is oversized | /press/cleardisk-app-icon.png is 676 KB and displayed at 192 px and 96 px | Serve the 83 KB preview already added in commit a9a72d7 (not yet live), keep the full file as the download link. |
| Medium | No modern formats | All images are JPEG or PNG; sample-storage-map.jpg is 2200 px wide, 209 KB | Serve WebP or AVIF with srcset; cap inline width near 1400 px. |
| Low | /favicon.ico and /apple-touch-icon.png return 404 | Live check 2026-11-21; only /icon.svg is declared | favicon.ico is in commit a9a72d7 but not deployed. Add an apple-touch-icon too. |
| Low | og.png cache header | `Cache-Control: public, max-age=0, must-revalidate` | Give static images a long max-age. |
