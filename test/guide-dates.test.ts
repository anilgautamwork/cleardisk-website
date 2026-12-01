import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';
import { guides } from '../lib/guides.ts';
import { scheduledGuides } from '../lib/guides-scheduled.ts';
import { blogPosts } from '../lib/blog.ts';

// `updated` feeds the sitemap lastmod and Article dateModified, so it may
// only move when the page body does. The snapshot pairs each page's date with
// a hash of its body. After a real edit, bump `updated` and run
// `UPDATE_GUIDE_DATES=1 npm test` to record the new pair.
const file = new URL('./guide-dates.json', import.meta.url);
const snapshot: Record<string, [string, string]> = JSON.parse(
  readFileSync(file, 'utf8'),
);
const update = process.env.UPDATE_GUIDE_DATES === '1';

await test('updated dates move only with body changes', () => {
  const pages = new Map(
    [...guides, ...scheduledGuides, ...blogPosts].map((g) => [g.slug, g]),
  );
  const next: Record<string, [string, string]> = {};
  for (const [slug, page] of pages) {
    // Link lists are navigation, not body: repointing a link after a guide is
    // merged or removed must not move the date.
    const { published: _published, updated, related: _related, ...rest } = page;
    const body = {
      ...rest,
      sections: rest.sections.map(({ links: _links, ...section }) => section),
    };
    const hash = createHash('sha256')
      .update(JSON.stringify(body))
      .digest('hex')
      .slice(0, 12);
    next[slug] = [updated, hash];
    const old = snapshot[slug];
    // Not live yet: there is no published date to keep honest.
    if (page.published > new Date().toISOString().slice(0, 10)) continue;
    if (!old) {
      assert.ok(update, slug + ': new page, run UPDATE_GUIDE_DATES=1 npm test');
      continue;
    }
    const [oldDate, oldHash] = old;
    assert.ok(
      hash === oldHash || updated > oldDate,
      slug + ': body changed, set `updated` to the date of the change',
    );
    assert.ok(
      hash !== oldHash || updated === oldDate,
      slug + ': `updated` changed but the body did not; restore ' + oldDate,
    );
    assert.ok(
      hash === oldHash || update,
      slug + ': body and date changed, run UPDATE_GUIDE_DATES=1 npm test',
    );
  }
  if (update)
    writeFileSync(
      file,
      JSON.stringify(next, Object.keys(next).sort(), 1) + '\n',
    );
});
