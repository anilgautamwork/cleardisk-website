import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  canonical,
  guideSchema,
  faqSchema,
  mergedGuideRedirects,
  goneGuidePaths,
  pageMetadata,
  publicPaths,
  shouldIndex,
  sitemapEntries,
} from '../lib/seo.ts';
import {
  guides,
  releasedBy,
  getGuide,
  guideGroups,
  getGuideCluster,
} from '../lib/guides.ts';
import { scheduledGuides } from '../lib/guides-scheduled.ts';
import {
  guideMerges,
  heldGuides,
  removedGuides,
} from '../lib/guides-retired.ts';
import { blogPosts } from '../lib/blog.ts';
import { googleHiddenPaths } from '../lib/google-hidden.ts';
import { faqTopics, getFaqTopic } from '../lib/faqs.ts';

await test('canonicals use the production domain and omit query data', () => {
  assert.equal(
    canonical('/mac-storage-full?utm_source=test#steps'),
    'https://cleardisk.app/mac-storage-full',
  );
  assert.throws(() => canonical('//evil.test'));
  assert.throws(() => canonical('https://evil.test'));
});
await test('indexing is explicit and excludes transactional routes', () => {
  assert.equal(shouldIndex(false, '/mac-storage-full'), false);
  assert.equal(shouldIndex(true, '/mac-storage-full'), true);
  for (const path of ['/thanks', '/buy-now', '/recover', '/api/key'])
    assert.equal(shouldIndex(true, path), false);
});
await test('all published problems have complete discoverable guides', () => {
  const required = [
    'clear-system-data-on-mac',
    'what-is-system-data-on-mac',
    'mac-storage-full',
    'free-up-space-on-mac',
    'clear-cache-on-mac',
    'time-machine-snapshots',
    'disk-space-analyzer-mac',
    'not-enough-space-to-update-macos',
    'mail-taking-up-space-on-mac',
    'clean-homebrew-cache-mac',
    'clear-npm-cache-mac',
    'cloud-drive-taking-up-space-on-mac',
    'show-library-folder-mac',
    'trash-wont-empty-mac',
    'photos-library-taking-up-space-mac',
    'check-disk-space-mac-terminal',
    'delete-macos-installer-mac',
    'best-free-mac-cleaner',
    'time-machine-backup-disk-full',
    'mac-storage-full-after-macos-update',
    'how-to-check-storage-on-mac',
    'uninstall-apps-on-mac',
    'show-hidden-files-mac',
    'delete-files-on-mac',
    'optimize-storage-mac',
    'clear-downloads-folder-mac',
    'application-support-folder-mac',
    'containers-folder-mac',
    'cleanmymac-alternative',
  ];
  for (const slug of required) assert.ok(getGuide(slug));
  const released = scheduledGuides.filter((g) => getGuide(g.slug)).length;
  assert.equal(guides.length - released, 110);
  // December 2026 cut: merged guides redirect, held and removed ones are gone.
  for (const slug of [
    ...Object.keys(guideMerges),
    ...heldGuides,
    ...removedGuides,
  ])
    assert.equal(getGuide(slug), undefined, slug + ': retired');
  for (const [from, merge] of Object.entries(guideMerges)) {
    assert.equal(mergedGuideRedirects['/' + from], '/' + merge.into);
    assert.ok(getGuide(merge.into), merge.into + ': merge target is live');
  }
  assert.equal(goneGuidePaths.size, 26);
  assert.equal(
    getGuide('time-machine-backup-disk-full')!.sections.some(
      (s) => s.id === 'delete-by-timestamp',
    ),
    true,
  );
  // Scheduled guides stay out until their date, one per week.
  assert.deepEqual(releasedBy(scheduledGuides, '2026-11-29'), []);
  assert.equal(releasedBy(scheduledGuides, '2026-12-07').length, 2);
  assert.equal(releasedBy(scheduledGuides, '2026-12-28').length, 5);
  scheduledGuides.forEach((g, i) => {
    const days =
      (Date.parse(g.published) - Date.parse(scheduledGuides[0].published)) /
      864e5;
    assert.equal(days, i * 7, g.slug + ': one release per week');
  });
  assert.equal(getGuide('system-data-too-large'), undefined);
  assert.equal(getGuide('system-data-keeps-growing'), undefined);
  assert.equal(
    mergedGuideRedirects['/system-data-too-large'],
    '/clear-system-data-on-mac',
  );
  assert.equal(
    mergedGuideRedirects['/system-data-keeps-growing'],
    '/clear-system-data-on-mac',
  );
  const groupedSlugs = guideGroups.flatMap((g) =>
    g.guides.map((guide) => guide.slug),
  );
  assert.equal(groupedSlugs.length, guides.length);
  assert.equal(new Set(groupedSlugs).size, guides.length);
  for (const guide of guides) assert.ok(getGuideCluster(guide.slug));
  assert.equal(getGuide('not-a-real-guide'), undefined);
  assert.equal(new Set(guides.map((g) => g.slug)).size, guides.length);
  for (const guide of guides) {
    assert.ok(guide.sections.length >= 3);
    assert.ok(guide.sources.length > 0);
    for (const source of guide.sources)
      assert.equal(new URL(source.url).protocol, 'https:');
    assert.equal(
      new Set(guide.sections.map((s) => s.id)).size,
      guide.sections.length,
    );
    assert.ok(Number.isFinite(Date.parse(guide.updated)));
    assert.ok(Date.parse(guide.published) <= Date.parse(guide.updated));
    for (const related of guide.related) assert.ok(getGuide(related));
  }
});
await test('sitemap advertises only canonical published pages when indexing enabled', () => {
  assert.deepEqual(sitemapEntries(false), []);
  const entries = sitemapEntries(true);
  const urls = entries.map((entry) => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const entry of entries) {
    assert.ok(
      entry.lastModified &&
        Number.isFinite(Date.parse(String(entry.lastModified))),
      entry.url + ': valid lastModified',
    );
  }
  // Hidden pages must be real pages, stay out of the sitemap and never include
  // a product page; every other guide stays listed.
  assert.equal(googleHiddenPaths.size, 89);
  for (const path of googleHiddenPaths) {
    assert.ok(publicPaths.includes(path), path + ': hidden page exists');
    assert.ok(!urls.includes(canonical(path)), path + ': not in sitemap');
    assert.deepEqual(
      (pageMetadata('t', 'd', path).robots as { googleBot?: unknown })
        .googleBot,
      { index: false, follow: true },
    );
  }
  for (const path of ['/', '/pricing', '/features', '/download', '/support'])
    assert.ok(!googleHiddenPaths.has(path));
  for (const guide of guides)
    assert.equal(
      urls.includes(canonical('/' + guide.slug)),
      !googleHiddenPaths.has('/' + guide.slug),
    );
  for (const path of [
    '/thanks',
    '/buy-now',
    '/api/key',
    '/system-data-too-large',
    '/system-data-keeps-growing',
  ])
    assert.ok(!urls.includes(canonical(path)));
});
await test('guide titles and descriptions fit search snippets', () => {
  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/'/g, '&#x27;');
  for (const guide of guides) {
    assert.ok(guide.title.length < 60, guide.slug + ': title under 60');
    assert.ok(
      esc(guide.title).length < 60,
      guide.slug + ': html title under 60',
    );
    assert.ok(
      guide.description.length >= 140 && guide.description.length <= 158,
      guide.slug + ': description 140-158',
    );
    assert.ok(
      esc(guide.description).length >= 140 &&
        esc(guide.description).length <= 158,
      guide.slug + ': html description 140-158',
    );
  }
});
type SchemaNode = {
  '@type': string;
  datePublished?: string;
  publisher?: { logo: { url: string } };
  step?: { name: string }[];
};
await test('guide schema emits Article and FAQPage but no retired HowTo', () => {
  for (const guide of guides) {
    const schema = guideSchema(guide) as readonly SchemaNode[];
    const article = schema.find((s) => s['@type'] === 'Article');
    assert.equal(article?.datePublished, guide.published, guide.slug);
    assert.equal(
      article?.publisher?.logo.url,
      'https://cleardisk.app/icon.svg',
    );
    // Google retired HowTo rich results; the markup only added page weight.
    assert.equal(
      schema.some((s) => s['@type'] === 'HowTo'),
      false,
      guide.slug,
    );
  }
  const explainer = guideSchema(getGuide('what-is-system-data-on-mac')!);
  assert.equal(
    explainer.some((s) => s['@type'] === 'HowTo'),
    false,
  );
  for (const slug of ['cleanmymac-alternative']) {
    const comp = guideSchema(getGuide(slug)!);
    assert.equal(
      comp.some((s) => s['@type'] === 'HowTo'),
      false,
      slug + ': comparison is not HowTo',
    );
    assert.equal(
      comp.some((s) => s['@type'] === 'ItemList'),
      true,
      slug + ': comparison emits ItemList',
    );
  }
});
await test('faq topics are unique, link to real guides and sit in the sitemap', () => {
  assert.equal(new Set(faqTopics.map((t) => t.slug)).size, faqTopics.length);
  const urls = sitemapEntries(true).map((entry) => entry.url);
  assert.ok(urls.includes(canonical('/faq')));
  for (const topic of faqTopics) {
    assert.equal(
      urls.includes(canonical('/faq/' + topic.slug)),
      !googleHiddenPaths.has('/faq/' + topic.slug),
    );
    assert.ok(topic.title.length < 60, topic.slug + ': title under 60');
    assert.ok(topic.description.length <= 158, topic.slug + ': description');
    assert.equal(
      new Set(topic.questions.map((q) => q.id)).size,
      topic.questions.length,
    );
    for (const q of topic.questions)
      if (q.guide) assert.ok(getGuide(q.guide), topic.slug + ': ' + q.guide);
  }
  assert.equal(getFaqTopic('not-a-topic'), undefined);
});

await test('iCloud landing and all six distinct guides are discoverable', () => {
  assert.equal(shouldIndex(true, '/icloud-doctor'), true);
  assert.ok(
    sitemapEntries(true).some(
      (entry) => entry.url === canonical('/icloud-doctor'),
    ),
  );
  const slugs = [
    'icloud-drive-stuck-uploading-mac',
    'icloud-drive-status-icons-mac',
    'icloud-storage-full-but-not-mac',
    'icloud-remove-download-missing-mac',
    'keep-icloud-files-downloaded-mac',
    'recover-deleted-icloud-drive-files-mac',
  ];
  for (const slug of slugs) {
    const guide = getGuide(slug)!;
    assert.ok(guide, slug);
    assert.ok(
      guide.sections
        .flatMap((section) => section.paragraphs)
        .join(' ')
        .split(/\s+/).length >= 280,
      slug + ': substantive distinct guidance',
    );
    assert.ok(
      guide.sources.every((source) =>
        ['support.apple.com', 'www.apple.com'].includes(
          new URL(source.url).hostname,
        ),
      ),
    );
    const schema = guideSchema(guide);
    assert.ok(schema.some((node) => node['@type'] === 'Article'));
    assert.ok(schema.some((node) => node['@type'] === 'BreadcrumbList'));
  }
});

await test('product navigation pages are indexable and present in the sitemap', () => {
  const urls = sitemapEntries(true).map((entry) => entry.url);
  for (const path of ['/features', '/pricing', '/support', '/press']) {
    assert.equal(shouldIndex(true, path), true);
    assert.ok(urls.includes(canonical(path)));
  }
});

await test('blog posts have canonical discovery, source links and blog breadcrumbs', () => {
  const urls = sitemapEntries(true).map((entry) => entry.url);
  for (const path of ['/blog', ...blogPosts.map((p) => '/' + p.slug)])
    assert.equal(urls.includes(canonical(path)), !googleHiddenPaths.has(path));
  for (const post of blogPosts) {
    assert.ok(shouldIndex(true, '/' + post.slug));
    assert.ok(
      !getGuide(post.slug),
      'blog posts are not duplicate guide routes',
    );
    assert.ok(post.title.length < 60);
    assert.ok(post.description.length >= 140 && post.description.length <= 158);
    const schema = guideSchema(post, 'blog');
    assert.equal(schema[0]['@type'], 'BlogPosting');
    assert.equal(
      schema[0].mainEntityOfPage?.['@id'],
      canonical('/' + post.slug),
    );
    assert.equal(schema[1].itemListElement?.[1].item, canonical('/blog'));
    for (const related of post.related) assert.ok(getGuide(related));
    for (const section of post.sections) {
      for (const link of section.links || []) {
        if (link.href.startsWith('/'))
          assert.ok(
            shouldIndex(
              true,
              new URL(link.href, 'https://cleardisk.app').pathname,
            ),
            link.href,
          );
        else assert.equal(new URL(link.href).protocol, 'https:');
      }
    }
  }
});
await test('guide questions are short, plain and end with a question mark', () => {
  for (const guide of guides) {
    if (!guide.questions) continue;
    assert.ok(
      guide.questions.length >= 3,
      guide.slug + ': at least 3 questions',
    );
    assert.equal(
      new Set(guide.questions.map((q) => q.q)).size,
      guide.questions.length,
      guide.slug + ': unique questions',
    );
    for (const { q, a } of guide.questions) {
      assert.ok(q.endsWith('?'), guide.slug + ': ' + q);
      assert.ok(
        a.split(/\s+/).length >= 15,
        guide.slug + ': short answer ' + q,
      );
      assert.ok(!/<|https?:\/\//.test(a), guide.slug + ': plain text ' + q);
    }
  }
});

await test('FAQ schema matches visible answers and stable section anchors', () => {
  for (const topic of faqTopics) {
    const schema = faqSchema(topic)[0];
    assert.equal(schema.dateModified, topic.updated);
    assert.deepEqual(
      schema.mainEntity?.map((q) => [q.name, q.acceptedAnswer.text, q.url]),
      topic.questions.map((q) => [
        q.question,
        q.answer,
        canonical('/faq/' + topic.slug) + '#' + q.id,
      ]),
    );
  }
});
await test('article images come from visible figures, not promotional cards', () => {
  for (const guide of [...guides, ...blogPosts]) {
    const article = guideSchema(guide)[0];
    const images = guide.sections.flatMap((s) =>
      s.figure ? [canonical(s.figure.src)] : [],
    );
    assert.deepEqual(
      article.image,
      images.length ? images : undefined,
      guide.slug,
    );
    assert.equal(article.url, canonical('/' + guide.slug));
  }
});
