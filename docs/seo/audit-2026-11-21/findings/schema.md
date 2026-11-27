# ClearDisk Schema / JSON-LD audit (cleardisk.app, 191 HTML pages)

Score: 58/100. Technically clean (all blocks parse, https context, absolute URLs, ISO dates, one consistent Organization @id), but the money pages are bare and most typed markup earns nothing.

## Detection (sampled: /, /pricing, /download, /features, /faq, /faq/system-data, 5 guides, 1 blog, cleanmymac-alternative)
| Page | Types found |
|---|---|
| / | WebSite, SoftwareApplication+Offer, FAQPage (7 Q), Organization. No BreadcrumbList, no WebPage |
| /pricing, /features, /faq, /about, /support, /press, /blog, /icloud-doctor | Organization only (/icloud-doctor also has BreadcrumbList) |
| /download | SoftwareApplication+Offer, Organization (same on /download?source=guides, which canonicals to /download) |
| /faq/system-data (and other /faq/*) | FAQPage (has @id, url, dateModified), BreadcrumbList, Organization |
| 163 guides | Article (in a list), BreadcrumbList, FAQPage, HowTo, Organization |
| /blog/* (5) | BlogPosting, BreadcrumbList, HowTo, Organization |
| /cleanmymac-alternative | Article, BreadcrumbList, FAQPage, ItemList (no HowTo), Organization |
| /guides | CollectionPage, BreadcrumbList, Organization |

Counts: 23 pages carry no Article/BlogPosting (the non-content pages above); 14 indexable non-article pages lack BreadcrumbList.

## Findings

### 1. HIGH - Money pages have no page-level markup
/pricing, /features, /download-adjacent pages, /faq, /about, /support, /press and /blog carry only Organization. No WebPage/AboutPage/ContactPage, no BreadcrumbList, and /pricing has no Offer. Price ($10 one-time, up to 3 Macs, 30-day refund) is stated in visible text and in homepage SoftwareApplication, but not on /pricing.
Fix: add the pricing block below to /pricing; add WebPage/AboutPage/ContactPage + BreadcrumbList to the rest.

### 2. HIGH - SoftwareApplication is ineligible for the rich result and incomplete
Evidence: https://cleardisk.app/ and /download. Present: name, operatingSystem ("macOS 15 or later"), applicationCategory ("UtilitiesApplication"), softwareVersion 2.2.1, downloadUrl, fileSize, image, Offer (price "10", USD, InStock, url /buy-now). Missing: aggregateRating or review (Google requires one of them for the Software App feature), no @id, publisher re-embedded in full instead of an @id reference, image is og.png (not a product icon), no screenshot, no featureList, no priceValidUntil (optional).
No rating/review is on the site (searched visible text of /, /pricing, /download, /features: no reviews or testimonials), so nothing genuine can be marked up. Do NOT invent aggregateRating. Only add it once real, visible, third-party-verifiable reviews exist.
Why only 3 URLs: it is emitted by / and /download templates (+ the ?source=guides duplicate). That is correct scoping: the product entity belongs on home and download. Gap is /pricing (Offer) and Article->about linking.
Fix: use the block in section A; reference it by @id elsewhere.

### 3. MEDIUM - FAQPage on 171 pages (768 Q&A)
Google retired FAQ rich results for all sites (7 May 2026), so there is zero SERP benefit; any AI-engine benefit is unconfirmed. Harmless (no penalty), not a spam pattern: on 164 of 171 pages every question and the first 60 chars of every answer appear in the visible HTML. Exception: homepage, 7 of 7 answers did not match visible text (questions are listed, answers not in static text; likely JS accordion/tab). Marked-up content not visible to users is the one real policy risk, so either make homepage answers visible/in the DOM or drop that block.
Severity: Info for the rest. Fix: leave on guides if you accept unconfirmed AI benefit; remove from homepage unless answers are visible; do not add more. /faq hub correctly has none. Genuine user Q&A pages would use QAPage, not applicable (these are publisher-authored).

### 4. MEDIUM - HowTo on 135 pages (570 steps)
HowTo rich results are removed (Sept 2023) and the type is on the do-not-recommend list. Steps are visible on page (570 step names matched, 0 hidden), so no spam risk, but no benefit, none have image/video, and each costs 3-6 KB of JSON-LD per page. Fix: remove HowTo from templates (guides + 5 blog posts). Keep the visible steps.

### 5. MEDIUM - Article/BlogPosting: weak E-E-A-T and image coverage
- author = Organization "ClearDisk" on 168/168 (not a Person, no URL to a profile). Valid for Google, but no named expert behind advice that tells users what to delete from their system. Visible byline is "By ClearDisk".
- publisher = Organization, @id consistent, logo is an SVG ImageObject without width/height (Google logo guidance: raster/SVG ok, needs crawlable, >=112x112; add dimensions or a PNG).
- image present on only 7/168 (161 missing). Image is recommended; needed for Top Stories/Discover eligibility.
- headline fine (none >110 chars). datePublished/dateModified ISO date, present everywhere, dateModified >= datePublished always; 87 pages have identical dates; 69 pages share dateModified 2026-11-07 and 55 share 2026-09-24 (bulk template stamp: verify these reflect real edits, otherwise a freshness-manipulation signal). Visible date on page matches ("November 7, 2026").
- Whole Organization (about 700 bytes) is inlined in both author and publisher on each page instead of {"@id": ...}.
- Article is wrapped in a JSON array in the first script tag; valid but unusual.
Fix: block B below (Person author + ProfilePage on /about or /authors/<slug>, image on every article, @id references).

### 6. MEDIUM - Organization: thin and not a connected graph
Evidence: identical on all 191 pages (hash identical, @id https://cleardisk.app/#organization). Good consistency.
Gaps: sameAs lists only two GitHub repos (the app repo and the website repo); no LinkedIn/X/Wikidata/Crunchbase/Product Hunt/App-store-style profiles. No contactPoint (only email). logo ImageObject has no width/height (and no caption). foundingDate 2018 and legalName TechMarbles Web Solutions Pvt. Ltd. are fine if true. The WebSite node publisher uses @id, but no WebPage node exists to link isPartOf, so the graph is flat: separate scripts, no isPartOf/about/primaryImageOfPage.
Fix: block C below. Add any real social/profile URLs to sameAs.

### 7. LOW - WebSite only on homepage; no SearchAction
Correct: WebSite belongs once on the homepage. SearchAction is NOT appropriate (no site search found; Google retired the sitelinks search box in Nov 2024 anyway). Do not add. Optional: add alternateName variants (already "ClearDisk for Mac").

### 8. LOW - BreadcrumbList: valid, but incomplete and slightly off
Evidence: 177 pages; last item always equals the page URL (0 mismatches); positions sequential; all items have name+item. Home > Storage guides > page on 163 guides, Home > Blog > post, Home > FAQ > page.
Issues: (a) 14 non-article pages have none (see #1; /faq hub, /pricing, /features, /about, /support, /press, /blog, /download); (b) URLs are flat (/clear-cache-on-mac, not /guides/...), so the "Storage guides" middle crumb is a logical, not URL, parent; acceptable and Google allows it, but ensure the visible breadcrumb shows the same trail; (c) FAQ crumb names use the full SEO title ("FAQ: System Data Questions & Short Answers | ClearDisk"), shorten to "System Data FAQ"; (d) /guides itself has a breadcrumb but the home FAQs/homepage has none (not required).

### 9. LOW - ItemList / CollectionPage
ItemList (3 pages, e.g. /cleanmymac-alternative) items have name and position but no url/item, so not carousel-eligible (and Google only supports ItemList carousel inside Recipe/Course/Restaurant/Movie). Harmless. /guides CollectionPage hasPart is fine.

### 10. Missing opportunities (ranked)
1. Offer on /pricing (Product/SoftwareApplication, see D) - high value, genuine.
2. Reuse of one @graph per page with WebPage + isPartOf WebSite + about SoftwareApplication.
3. Person + ProfilePage for authors (needs a real named author and bio first).
4. VideoObject: no videos on the sampled pages; do not add until real video exists.
5. AboutPage / ContactPage for /about and /support; Review/AggregateRating only when genuine.
6. Do not add HowTo, SpecialAnnouncement; FAQPage only if the user accepts unconfirmed benefit.

## Ready-to-paste JSON-LD

### A. SoftwareApplication (home + /download; replace the existing block)
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://cleardisk.app/#software",
  "name": "ClearDisk",
  "alternateName": "ClearDisk Mac Cleaner",
  "description": "Mac cleaner, System Data storage scanner, CPU and memory menu-bar monitor, and iCloud Drive diagnostic utility for macOS 15 or later.",
  "operatingSystem": "macOS 15 or later",
  "applicationCategory": "UtilitiesApplication",
  "softwareVersion": "2.2.1",
  "url": "https://cleardisk.app",
  "downloadUrl": "https://cleardisk.app/download",
  "fileSize": "4.4MB",
  "image": "https://cleardisk.app/press/cleardisk-app-icon.png",
  "publisher": {"@id": "https://cleardisk.app/#organization"},
  "offers": {
    "@type": "Offer",
    "price": "10.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://cleardisk.app/pricing"
  }
}
```
(Add screenshot URL if you have one. No aggregateRating until real reviews exist.)

### D. /pricing page (add; page currently has Organization only)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://cleardisk.app/pricing#webpage",
      "url": "https://cleardisk.app/pricing",
      "name": "ClearDisk Pricing",
      "isPartOf": {"@id": "https://cleardisk.app/#website"},
      "about": {"@id": "https://cleardisk.app/#software"},
      "breadcrumb": {"@id": "https://cleardisk.app/pricing#breadcrumb"}
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://cleardisk.app/pricing#breadcrumb",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "ClearDisk", "item": "https://cleardisk.app"},
        {"@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://cleardisk.app/pricing"}
      ]
    },
    {
      "@type": "Product",
      "@id": "https://cleardisk.app/pricing#license",
      "name": "ClearDisk license (one-time, up to 3 Macs)",
      "description": "One-time ClearDisk license that unlocks cleanup and guided performance and iCloud Doctor actions. Scanning is free.",
      "image": "https://cleardisk.app/press/cleardisk-app-icon.png",
      "brand": {"@type": "Brand", "name": "ClearDisk"},
      "offers": {
        "@type": "Offer",
        "price": "10.00",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "url": "https://cleardisk.app/buy-now"
      }
    }
  ]
}
```
Caveat: Product rich results want review/aggregateRating or merchant listing data; Offer here is for entity clarity. Confirm the price against the visible page ("$10 once", shown in local currency at checkout).

### B. Article/BlogPosting (guide template; drop HowTo, reference @id, add image + Person)
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://cleardisk.app/clear-cache-on-mac#article",
  "headline": "How to Clear Cache on Mac Safely (User, App & Browser)",
  "description": "Learn how to clear cache on Mac safely across ~/Library/Caches, Safari, Chrome, and desktop apps without deleting saved work or breaking macOS settings.",
  "image": ["https://cleardisk.app/guides/sample-storage-map.jpg"],
  "inLanguage": "en",
  "datePublished": "2026-09-05",
  "dateModified": "2026-11-07",
  "author": {"@id": "https://cleardisk.app/about#author"},
  "publisher": {"@id": "https://cleardisk.app/#organization"},
  "isPartOf": {"@id": "https://cleardisk.app/#website"},
  "mainEntityOfPage": {"@type": "WebPage", "@id": "https://cleardisk.app/clear-cache-on-mac"}
}
```
Author node (publish once on /about, or output with each article; REPLACE name/url/profile with a real person, do not ship placeholders):
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://cleardisk.app/about#author",
  "name": "REAL AUTHOR NAME",
  "url": "https://cleardisk.app/about",
  "jobTitle": "REAL TITLE",
  "worksFor": {"@id": "https://cleardisk.app/#organization"},
  "sameAs": ["REAL PROFILE URL (LinkedIn/GitHub)"]
}
```
Fill the three REAL fields before deploying; if there is no real named author, keep Organization.

### C. Organization (site-wide, single definition; other nodes reference by @id)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://cleardisk.app/#organization",
  "name": "ClearDisk",
  "alternateName": "ClearDisk for Mac",
  "legalName": "TechMarbles Web Solutions Pvt. Ltd.",
  "url": "https://cleardisk.app",
  "logo": {"@type": "ImageObject", "url": "https://cleardisk.app/press/cleardisk-app-icon.png", "width": 512, "height": 512},
  "foundingDate": "2018",
  "address": {"@type": "PostalAddress", "addressLocality": "Mohali", "addressCountry": "IN"},
  "contactPoint": [{"@type": "ContactPoint", "contactType": "customer support", "email": "hello@cleardisk.app", "availableLanguage": "en", "url": "https://cleardisk.app/support"}],
  "sameAs": ["https://github.com/anilgautamwork/cleardisk-app"]
}
```
(Verify icon dimensions; add real LinkedIn/X/Product Hunt URLs to sameAs. The website repo link adds nothing as an entity profile, consider removing it.)

### E. WebSite (homepage; unchanged, no SearchAction)
Keep the current block. Optionally add "inLanguage": "en".

## Method notes
Read from the crawl HTML only (no re-crawl). Visibility test: normalized text match of Question name and first 60 chars of each answer / step against the page's visible text with script/style stripped; the homepage 7 answer misses may be accordion content rendered client-side, so recheck in a browser before acting. Rich Results Test was not run.
