# ClearDisk performance (2026-11-21)
Field data (CrUX): NOT TAKEN (crux_history.py needs an API key; none configured; lcp_subparts.py same). PSI: rate-limited keyless (all 4 URLs, both strategies) so no PSI numbers. All numbers below are LAB data: local Lighthouse 13.6.0, headless Chrome, this machine, single run each. preload_check.py not run (no images/preloads in HTML, nothing to check).

| URL | form | Perf | FCP | LCP | TBT | CLS | curl TTFB | br size |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 87 | 1.4s | 1.4s | 490ms | 0 | 0.61s | 23.7KB |
| / | desktop | 98 | 0.7s | 0.7s | 0 | 0 | | |
| /pricing | mobile | 100 | 1.2s | 1.2s | 0 | 0 | 0.57s | 8.9KB |
| /pricing | desktop | 100 | 0.5s | 0.5s | 0 | 0 | | |
| /what-is-system-data-on-mac | mobile | 100 | 1.4s | 1.4s | 0 | 0 | 0.53s | 14.9KB |
| /what-is-system-data-on-mac | desktop | 100 | 0.5s | 0.5s | 0 | 0 | | |
| /guides | mobile | 100 | 1.4s | 1.4s | 0 | 0 | 1.09s | 36.7KB |
| /guides | desktop | 98 | 0.9s | 0.9s | 0 | 0 | | |
Lighthouse root-doc time 180-390ms (lab); curl TTFB 0.53-1.09s from this machine (includes DNS/TLS, single sample).

LCP element: text (no image on any page; Lighthouse reported no LCP image node). No fonts (no woff2 refs), no preloads.
Transfer (mobile, per page): JS ~234-237KB (framework 61KB, vinext 46KB, product-demo 37KB on /, index 36KB), CSS 44KB single render-blocking sheet, HTML 8-38KB brotli. Plus RSC prefetch fetches of 25-114KB (next/link prefetch). Third party: only static.cloudflareinsights.com beacon (10KB).
Compression: brotli served (content-encoding: br). HTML uncompressed: / 185KB, /guides 356KB. Cache: no-cache + CF HIT.

## Findings
1. Medium - Home mobile TBT 490ms: one 641ms long task at ~1.3s (hydration of product-demo + framework). Single run, may be noisy; rerun. Fix: lazy-load product-demo (dynamic import / hydrate on visibility), cut unused JS (Lighthouse est. 68KiB).
2. Low - 44KB render-blocking CSS (est. ~100ms). Fix: inline critical CSS or split per-route; fine as is on fast edge.
3. Low - ~235KB JS on pages that are static text (guides, pricing). Fix: ship less client JS for content pages (server components only / no hydration for guides).
4. Low - Prefetch fetches up to 114KB on /guides (179 links). Fix: prefetch={false} on the long link list, or prefetch on hover only.
5. Low - HTML weight: NOT a real problem. /guides is 356KB raw but 36.7KB brotli; median 95KB raw is ~10-15KB over the wire. Lab LCP 1.4s mobile. Only the 1.09s curl TTFB on /guides (single sample) is worth re-sampling; edge-cached so likely noise.
6. Low - Cache-Control: no-cache forces revalidation each visit; fine with CF HIT, consider max-age=60 + stale-while-revalidate for repeat views.
