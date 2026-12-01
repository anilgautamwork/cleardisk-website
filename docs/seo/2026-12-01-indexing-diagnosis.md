# December 1 indexing diagnosis

Owner question: "Crawled - currently not indexed" has grown to 125 pages. Was that intentional, and what is wrong?

It was not intentional and nothing on the site asks Google to drop pages. The weekly schedule set up on November 29 only limits how fast new guides appear.

## Search Console, read December 1 (personal owner account)

- Page indexing: 54 indexed, 145 not indexed. Reasons: Crawled - currently not indexed 125 (validation started November 16, failed November 24), Discovered - currently not indexed 13, noindex 2 (`/recover`, `/buy-now`, intended), 404 2, alternate canonical 2, soft 404 1.
- Indexed count over time from earlier reviews: 166 on October 12, 88 on October 23, 54 now.
- Not-indexed examples include pillars: `/mac-storage-full`, `/not-enough-space-to-update-macos`, `/show-hidden-files-mac`. The 54 still indexed are a mix of pillar and long-tail pages with no visible pattern.
- Sitemap: `/sitemap.xml` read December 1, Success, 186 pages.
- Manual actions: no issues detected.
- Links: 420 external links, all to the homepage, all from the owner's other sites (bgclear.ai 306, whyslow.app 86, reactioncheck.com 12, onlinenote.app 10, anilgautam.xyz 2). No independent site links to any guide.

## The example page, `/final-cut-pro-storage-full`

Fetched as Googlebot smartphone and as a browser: 200, same 89 KB HTML, `index, follow`, self canonical, in the sitemap, about 1,200 words in the main content. Google's own inspection shows crawl allowed, fetch successful, indexing allowed. There is no technical block.

Across 163 guides, text repeated on more than half the pages is a median 56 of 1,198 words (5%), so duplicated boilerplate is not the cause.

## Reading

"Crawled - currently not indexed" with a clean fetch is a quality and trust decision, not an error to fix on the page. The likely inputs, in order of weight:

1. Publishing pattern. The property was added September 8. 50 guides went up September 5 to 9, then 100 in under an hour on September 24, the day Google's September spam update began. Impressions peaked at 1,601 on October 3 and fell to 27 by October 5.
2. No independent trust. Every external link is from sites with the same owner, and none point at a guide.
3. Little first-hand evidence on the pages when Google assessed them. Screenshots, the named author and dated tests only arrived November 27 to 29.
4. Sameness. Most guides share one structure and voice and cover closely related queries.

The count keeps rising because Google re-crawls a site in stages and applies the same judgment to each page as it reaches it. It is one decision still rolling out, not a new penalty each week. "Validation failed" only means Google re-checked and kept the pages out.

This cannot be proven from Search Console, which never states a reason. It is the reading most consistent with the evidence.

## What follows

- Do not use Request Indexing in bulk or re-run validation. Neither changes the judgment.
- Do not add more pages faster. The one-a-week schedule is fine; more guides of the same kind will not help.
- Reduce the library to pages that earn their place: merge overlapping guides into their pillar with 301s, and give each remaining page a first-hand element.
- Earn links and mentions from sites the owner does not control (the launch kit). The forum and parasite links the agency is building are the kind Google's spam policies discount; they carry risk and no upside.
- Expect recovery in months, after Google has re-crawled an improved site, not days.
