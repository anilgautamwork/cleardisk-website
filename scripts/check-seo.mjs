import assert from 'node:assert/strict';
import { guides } from '../lib/guides.ts';
import { blogPosts } from '../lib/blog.ts';
import { faqTopics } from '../lib/faqs.ts';
import { googleHiddenPaths } from '../lib/google-hidden.ts';
import { mergedGuideRedirects } from '../lib/seo.ts';
const origin = process.env.SITE_CHECK_ORIGIN || 'http://localhost:3001';
const indexable = process.env.SITE_CHECK_INDEXABLE === 'true';
const site = 'https://cleardisk.app';
const pages = [
  '/',
  '/guides',
  '/blog',
  ...blogPosts.map((post) => '/' + post.slug),
  '/icloud-doctor',
  '/features',
  '/pricing',
  '/support',
  ...guides.map((g) => '/' + g.slug),
  '/faq',
  ...faqTopics.map((t) => '/faq/' + t.slug),
  '/download',
  '/about',
  '/press',
  '/buy-now',
  '/thanks',
  '/recover',
  '/privacy',
  '/terms',
];
const meta = (head, attr, name) =>
  head.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1];
const titles = new Set();
const descriptions = new Set();
for (const path of pages) {
  const response = await fetch(new URL(path, origin), {
    headers: { 'User-Agent': 'ClearDisk-QA' },
  });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path + ': one H1');
  if (path === '/guides') {
    const cards = [
      ...html.matchAll(/<article class="guide-card">(.*?)<\/article>/gs),
    ];
    assert.equal(
      cards.length,
      guides.length,
      'guides: all cards render in the initial HTML',
    );
    for (const [index, card] of cards.entries()) {
      const body = card[1].replace(/<a\b[^>]*>.*?<\/a>/gs, '');
      assert.match(
        body,
        /<p>[^<]+<\/p>/,
        `guides: card ${index} has a description outside links`,
      );
    }
    for (const guide of guides)
      assert.ok(
        html.includes('href="/' + guide.slug + '"'),
        'guides: ' + guide.slug,
      );
    assert.ok(
      html.includes('id="choosing-a-guide"'),
      'guides: reader orientation renders without JavaScript',
    );
  }
  // Everything below must sit inside <head>: vinext streams generateMetadata()
  // output into <body> unless next.config marks the user agent HTML-limited.
  const head = html.match(/<head>(.*?)<\/head>/s)?.[1] ?? '';
  const title = head.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path + ': unique title in head');
  titles.add(title);
  const description = meta(head, 'name', 'description');
  assert.ok(
    description && !descriptions.has(description),
    path + ': unique description in head',
  );
  descriptions.add(description);
  const canonical = head.match(/<link rel="canonical" href="(.*?)"/)?.[1];
  assert.equal(
    canonical?.replace(/\/$/, ''),
    (site + path).replace(/\/$/, ''),
    path + ': canonical',
  );
  const robots = meta(head, 'name', 'robots');
  const privatePage = ['/buy-now', '/thanks', '/recover'].includes(path);
  assert.ok(
    robots?.includes(!indexable || privatePage ? 'noindex' : 'index'),
    path + ': robots',
  );
  if (indexable && !privatePage) assert.ok(!robots.includes('noindex'), path);
  assert.equal(
    meta(head, 'name', 'googlebot')?.includes('noindex') ?? false,
    googleHiddenPaths.has(path),
    path + ': hidden from Google only when listed',
  );
  const blogPost = blogPosts.find((post) => '/' + post.slug === path);
  const guide = blogPost || guides.find((g) => '/' + g.slug === path);
  assert.equal(meta(head, 'property', 'og:title'), title, path + ': og:title');
  assert.equal(meta(head, 'property', 'og:description'), description, path);
  assert.equal(meta(head, 'property', 'og:url'), canonical, path + ': og:url');
  assert.equal(meta(head, 'property', 'og:site_name'), 'ClearDisk', path);
  assert.equal(
    meta(head, 'property', 'og:type'),
    guide ? 'article' : 'website',
    path + ': og:type',
  );
  assert.equal(meta(head, 'property', 'og:image'), site + '/og.png', path);
  assert.equal(
    meta(head, 'name', 'twitter:card'),
    'summary_large_image',
    path + ': twitter:card',
  );
  assert.equal(meta(head, 'name', 'twitter:title'), title, path);
  assert.equal(meta(head, 'name', 'twitter:description'), description, path);
  const schemas = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].flatMap((m) => JSON.parse(m[1]));
  const ofType = (type) => schemas.filter((s) => s['@type'] === type);
  assert.equal(ofType('Organization').length, 1, path + ': Organization');
  if (path === '/') {
    assert.equal(
      meta(head, 'name', 'google-site-verification'),
      'w3gXqPIEHaBWE1faIs43-l-ZJhzy5RO7sLLwcObUlQE',
      'Search Console verification in initial head',
    );
    assert.equal(ofType('FAQPage').length, 1, 'home FAQPage');
    assert.equal(ofType('WebSite').length, 1, 'home WebSite');
  }
  const faq = faqTopics.find((t) => '/faq/' + t.slug === path);
  if (faq) {
    for (const [index, q] of faq.questions.entries()) {
      assert.ok(
        html.includes('id="' + q.id + '"'),
        path + ': visible FAQ anchor',
      );
      const entity = ofType('FAQPage')[0]?.mainEntity?.[index];
      assert.equal(entity?.url, site + path + '#' + q.id);
      assert.equal(entity?.name, q.question);
      assert.equal(entity?.acceptedAnswer?.text, q.answer);
    }
    assert.ok(
      html.toLowerCase().includes('datetime="' + faq.updated + '"'),
      path + ': visible FAQ date',
    );
    assert.equal(
      ofType('FAQPage')[0]?.mainEntity?.length,
      faq.questions.length,
      path + ': FAQPage',
    );
    assert.equal(
      ofType('BreadcrumbList')[0]?.itemListElement?.length,
      3,
      path + ': breadcrumbs',
    );
    for (const q of faq.questions)
      if (q.guide)
        assert.ok(
          html.includes('href="/' + q.guide + '"'),
          path + ': ' + q.guide,
        );
  }
  if (path === '/' || path === '/download')
    assert.equal(ofType('SoftwareApplication')[0]?.offers?.price, '10', path);
  if (guide) {
    for (const section of guide.sections) {
      if (!section.figure) continue;
      const { src, alt, width, height, caption } = section.figure;
      assert.ok(html.includes('src="' + src + '"'), path + ': screenshot');
      assert.ok(
        html.includes('alt="' + alt + '"'),
        path + ': screenshot description',
      );
      assert.ok(
        html.includes('width="' + width + '" height="' + height + '"'),
        path + ': screenshot dimensions',
      );
      assert.ok(
        html.includes('<figcaption>' + caption + '</figcaption>'),
        path + ': evidence caption',
      );
      const asset = await fetch(new URL(src, origin), { method: 'HEAD' });
      assert.equal(asset.status, 200, src);
      assert.match(
        asset.headers.get('content-type') || '',
        /^image\/jpeg/,
        src,
      );
    }
    if (guide.questions) {
      const faqNode = ofType('FAQPage')[0];
      assert.equal(
        faqNode?.mainEntity?.length,
        guide.questions.length,
        path + ': FAQPage',
      );
      const escapeHtml = (t) =>
        t
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/'/g, '&#x27;')
          .replace(/"/g, '&quot;');
      for (const q of guide.questions)
        assert.ok(
          html.includes('<h3>' + escapeHtml(q.q) + '</h3>'),
          path + ': visible question ' + q.q.slice(0, 40),
        );
    } else assert.equal(ofType('FAQPage').length, 0, path + ': no FAQPage');
    assert.ok(title.length < 60, path + ': title under 60 chars');
    assert.ok(
      description.length >= 140 && description.length <= 158,
      path + ': description 140-158 chars',
    );
    assert.ok(html.includes('guide-body'), path + ': server article');
    assert.ok(html.includes(guide.sections[0].id), path + ': first section');
    const article = ofType(blogPost ? 'BlogPosting' : 'Article')[0];
    assert.equal(article?.headline, guide.title, path + ': Article');
    assert.equal(article.datePublished, guide.published, path);
    assert.equal(article.dateModified, guide.updated, path);
    assert.ok(article.publisher?.logo?.url, path + ': publisher logo');
    const crumbs = ofType('BreadcrumbList')[0]?.itemListElement;
    assert.equal(crumbs?.length, 3, path + ': breadcrumbs');
    assert.equal(crumbs[2].item, canonical, path + ': breadcrumb item');
    assert.equal(
      meta(head, 'property', 'article:published_time'),
      guide.published,
      path + ': article:published_time',
    );
    assert.equal(
      meta(head, 'property', 'article:modified_time'),
      guide.updated,
      path + ': article:modified_time',
    );
    assert.equal(ofType('HowTo').length, 0, path + ': no HowTo');
    for (const section of guide.sections) {
      for (const link of section.links || []) {
        assert.ok(
          html.includes('href="' + link.href + '"'),
          path + ': source or internal link',
        );
      }
    }
    for (const related of guide.related)
      assert.ok(html.includes('href="/' + related + '"'), path + ': related');
  }
}
for (const [from, to] of Object.entries(mergedGuideRedirects)) {
  const redirectResponse = await fetch(new URL(from, origin), {
    redirect: 'manual',
    headers: { 'User-Agent': 'ClearDisk-QA' },
  });
  assert.equal(redirectResponse.status, 301, from + ': 301 redirect');
  const location = redirectResponse.headers.get('location') || '';
  assert.ok(
    location === to ||
      location === site + to ||
      location === origin.replace(/\/$/, '') + to,
    from + ': redirect location -> ' + to,
  );
}
const missing = await fetch(new URL('/not-a-real-guide', origin));
assert.equal(missing.status, 404);
const missingHtml = await missing.text();
assert.ok(
  !missingHtml.includes('rel="canonical"'),
  '404 must not inherit homepage canonical',
);
const missingBlog = await fetch(new URL('/blog/not-a-real-article', origin));
assert.equal(missingBlog.status, 404);
const sitemap = await fetch(new URL('/sitemap.xml', origin));
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const lastmods = [...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(
  (m) => m[1],
);
assert.equal(
  urls.length,
  indexable
    ? guides.length +
        blogPosts.length +
        10 +
        1 +
        faqTopics.length -
        googleHiddenPaths.size
    : 0,
);
for (const path of googleHiddenPaths)
  assert.ok(!urls.includes(site + path), path + ': hidden page in sitemap');
assert.equal(lastmods.length, urls.length, 'sitemap: every url has lastmod');
for (const path of [
  '/thanks',
  '/buy-now',
  '/recover',
  '/api',
  '/system-data-too-large',
  '/system-data-keeps-growing',
])
  assert.ok(
    !urls.some((url) => {
      const pathname = new URL(url).pathname;
      return pathname === path || pathname.startsWith(path + '/');
    }),
  );
const robots = await fetch(new URL('/robots.txt', origin));
assert.equal(robots.status, 200);
assert.ok((await robots.text()).includes('Disallow: /api/'));
for (const asset of [
  '/ClearDisk.dmg',
  '/SHA256SUMS.txt',
  '/og.png',
  '/favicon.ico',
  '/llms.txt',
]) {
  const response = await fetch(new URL(asset, origin), { method: 'HEAD' });
  assert.equal(response.status, 200, asset);
}
console.log(
  `SEO HTTP checks passed: ${pages.length} HTML routes, head metadata, schema, related links, 404, sitemap, robots, DMG and OG image.`,
);
