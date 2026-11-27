# Technical SEO - cleardisk.app (2026-11-21) Score 78/100
Evidence = live curl -sI on /, /blog/chrome-using-too-much-memory-mac, misc paths.
## Works
HTTP/2, br, alt-svc h3; http->https 301 single hop; www->apex 1 hop (also from http://www); /pricing/ -> 308 /pricing; /Pricing 404 (no dupes); Googlebot-smartphone UA byte-identical HTML (93441 B) to browser UA; ?x=1 URLs self-canonicalise to clean URL; robots.txt valid + Sitemap line; icon.svg linked.
## Findings
HIGH: No security headers on / or article (no HSTS, CSP, X-CTO, XFO/frame-ancestors, Referrer-Policy, Permissions-Policy). Only server/cf/vary/alt-svc/x-cleardisk-render. Fix: add via Worker response headers or _headers: HSTS max-age=31536000; includeSubDomains (preload later), X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy, CSP frame-ancestors 'self' (then full CSP in report-only).
MEDIUM: 404 page is malformed. Status 404 correct, but body has title = homepage title, canonical = https://cleardisk.app, and BOTH robots metas ("noindex" and "index, follow"). Google ignores 404 bodies so low real risk, but conflicting. Fix: not-found render: single noindex, no canonical, own title.
MEDIUM: /_next/static hashed assets served cache-control: public, max-age=0, must-revalidate (CF HIT). Fix: public, max-age=31536000, immutable for hashed /_next/static/* (and fingerprinted /assets).
LOW: /download?source=guides linked from 177 pages, indexable (index,follow), canonical -> /download, in crawl set. Not a crawl-budget problem (one param value, canonical fine) but Google may still crawl it. Fix: make internal links plain /download (track via click event) or add noindex/Disallow /*?source=.
LOW: /favicon.ico, /apple-touch-icon.png, /manifest.webmanifest, /site.webmanifest all 404 (HTML 404 body). Only /icon.svg linked. Crawlers (Google favicon fetch, Safari) request favicon.ico. Fix: ship favicon.ico (+48px PNG multiples), apple-touch-icon 180px, optional manifest.
LOW: Trailing-slash 308 (not 301): fine, Google treats same. Keep. All internal links already slashless (inferred from crawl: no chains).
LOW: /ClearDisk.dmg served 200 with max-age=0; ok. Binary not noindexable via meta; optional X-Robots-Tag: noindex for .dmg/.zip.
LOW (carried from crawl): /privacy, /terms indexable, not in sitemap; 2 titles >60 chars (/, /features), 5 <30.
## Not checked / inferred
HTTP/3: only alt-svc h3 advertised; local curl lacks h3 (inferred available). CSP absence of inline-script issues not tested. Vary: RSC on HTML with CF caching: inferred fine since HIT returns HTML for plain requests; verify RSC payload cannot be cached for HTML URL.
