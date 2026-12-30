import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Header, Footer, DownloadButton } from './brand';
import {
  getClusterGuidesForPillar,
  getGuide,
  getGuideCluster,
  type Guide,
} from '@/lib/guides';
import { blogPosts } from '@/lib/blog';
import { googleHiddenPaths } from '@/lib/google-hidden';
import { guideSchema, softwareSchema } from '@/lib/seo';
import { visitorPrice } from '@/lib/visitor-price';
import { JsonLd } from './json-ld';

export async function GuideArticle({
  guide,
  collection = 'guides',
}: {
  guide: Guide;
  collection?: 'guides' | 'blog';
}) {
  const price = await visitorPrice();
  const cluster =
    collection === 'guides' ? getGuideCluster(guide.slug) : undefined;
  const pillarClusters =
    collection === 'guides' ? getClusterGuidesForPillar(guide.slug) : [];
  const clusterPeers = [
    ...new Map(
      pillarClusters
        .flatMap((group) => group.guides)
        .filter((item) => item.slug !== guide.slug)
        .map((item) => [item.slug, item]),
    ).values(),
  ];
  // Link each page to the next four in its cluster (or blog), wrapping round,
  // so every guide is linked from its neighbours and not only from the hub.
  const group =
    collection === 'blog'
      ? blogPosts
      : (cluster?.guides ?? []).filter(
          (item) =>
            item.slug === guide.slug || !googleHiddenPaths.has('/' + item.slug),
        );
  const at = group.findIndex((item) => item.slug === guide.slug);
  const listed = new Set([
    guide.slug,
    ...guide.related,
    ...clusterPeers.map((peer) => peer.slug),
  ]);
  const neighbours =
    at < 0
      ? []
      : [
          ...new Set(
            [1, 2, 3, 4].map((step) => group[(at + step) % group.length]),
          ),
        ].filter((item) => !listed.has(item.slug));
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="guide-page wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">ClearDisk</Link>
          <span>/</span>
          <Link href={collection === 'blog' ? '/blog' : '/guides'}>
            {collection === 'blog' ? 'Blog' : 'Storage guides'}
          </Link>
          <span>/</span>
          <span aria-current="page">{guide.title}</span>
        </nav>
        <header className="guide-heading">
          <span className="eyebrow">A LITTLE MORE CLARITY</span>
          <h1>{guide.h1 ?? guide.title}</h1>
          <p className="guide-summary">{guide.summary}</p>
          <div className="guide-byline">
            <span>
              By <Link href="/about#author">Anil Gautam</Link>
            </span>
            <span>·</span>
            <time dateTime={guide.updated}>
              {new Intl.DateTimeFormat('en-US', {
                dateStyle: 'long',
                timeZone: 'UTC',
              }).format(new Date(guide.updated + 'T00:00:00Z'))}
            </time>
            <span>·</span>
            <span>
              {Math.max(
                2,
                Math.ceil(
                  guide.sections
                    .flatMap((s) => [
                      ...s.paragraphs,
                      ...(s.items || []),
                      ...(s.table?.rows.flat() || []),
                    ])
                    .join(' ')
                    .split(/\s+/).length / 200,
                ),
              )}{' '}
              min read
            </span>
            {/* Only captures from November 29, 2026 on; older sample images have
                their own dated captions. */}
            {(() => {
              const shots = guide.sections.flatMap((s) =>
                s.figure ? [s.figure.src] : [],
              );
              const recent = /\/(cleardisk-|macos-|finder-|activity-monitor-)/;
              if (!shots.length || !shots.every((src) => recent.test(src)))
                return null;
              return (
                <>
                  <span>·</span>
                  <span>
                    Screenshots taken on a MacBook Pro (M4 Max), macOS 27.0.1
                    {shots.some((src) => src.includes('cleardisk-')) &&
                      ', ClearDisk 2.2.1'}
                  </span>
                </>
              );
            })()}
          </div>
        </header>
        <div className="guide-layout">
          <aside className="guide-sidebar">
            <nav aria-label="On this page">
              <span className="eyebrow">ON THIS PAGE</span>
              <ol>
                {guide.sections.map((section) => (
                  <li key={section.id}>
                    <a href={'#' + section.id}>
                      {section.title.replace(/^\d+\. /, '')}
                    </a>
                  </li>
                ))}
                {guide.questions && (
                  <li>
                    <a href="#common-questions">Common questions</a>
                  </li>
                )}
              </ol>
            </nav>
            <div className="guide-side-note">
              <ShieldCheck size={19} />
              <p>
                Your files deserve a second look. Identify first. Review before
                removing.
              </p>
            </div>
          </aside>
          <article className="guide-body">
            {guide.sections.map((section) => (
              <section id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.figure && (
                  <figure className="guide-figure">
                    <a
                      href={section.figure.src}
                      aria-label="Open screenshot at full size"
                    >
                      <Image
                        unoptimized
                        src={section.figure.src}
                        alt={section.figure.alt}
                        width={section.figure.width}
                        height={section.figure.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <figcaption>{section.figure.caption}</figcaption>
                  </figure>
                )}
                {section.code && (
                  <pre>
                    <code>{section.code.join('\n')}</code>
                  </pre>
                )}
                {section.table && (
                  <div className="guide-table">
                    <table>
                      <thead>
                        <tr>
                          {section.table.head.map((cell) => (
                            <th scope="col" key={cell}>
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th scope="row" key={i}>
                                  {cell}
                                </th>
                              ) : (
                                <td key={i}>{cell}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.links && (
                  <ul className="article-links">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.label}{' '}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {guide.questions && (
              <section id="common-questions" className="guide-questions">
                <h2>Common questions</h2>
                {guide.questions.map((item) => (
                  <div key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </section>
            )}
            <section className="guide-references">
              <h2>References & further reading</h2>
              <p>
                These guides combine the linked official guidance with
                ClearDisk’s documented behavior. Your files and app settings
                determine the right next step.
              </p>
              <ul>
                {guide.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label}
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
        {cluster && (
          <p className="icloud-home-note">
            {cluster.pillar.href !== '/' + guide.slug && (
              <>
                Main guide:{' '}
                <Link href={cluster.pillar.href}>{cluster.pillar.label}</Link>
                {' · '}
              </>
            )}
            {cluster.secondaryPillar &&
              cluster.secondaryPillar.href !== '/' + guide.slug && (
                <>
                  Related pillar:{' '}
                  <Link href={cluster.secondaryPillar.href}>
                    {cluster.secondaryPillar.label}
                  </Link>
                  {' · '}
                </>
              )}
            <Link href={'/guides#' + cluster.id}>
              Browse all {cluster.cluster} guides →
            </Link>
          </p>
        )}
        <section className="guide-cta">
          <div>
            <span className="eyebrow">FROM A NUMBER TO AN ANSWER</span>
            <h2>
              See what’s using
              <br />
              your space.
            </h2>
            <p>
              Explore your Mac with ClearDisk’s free local scanner.
              <br />
              Review the files. Keep the control.
            </p>
          </div>
          <div>
            <DownloadButton label="Download free scanner" source="guides" />
            <small>macOS 15+ · version {softwareSchema.softwareVersion}</small>
            <Link href="/pricing">
              Cleanup license: {price.display} once <ArrowRight size={13} />
            </Link>
          </div>
        </section>
        <section className="related-guides">
          <span className="eyebrow">KEEP EXPLORING</span>
          <h2>A clearer next step.</h2>
          <div className="guide-grid">
            {guide.related.map((slug) => {
              const related = getGuide(slug)!;
              return (
                <Link className="guide-card" href={'/' + slug} key={slug}>
                  <h3>{related.title}</h3>
                  <p>{related.description}</p>
                  <span>
                    Read guide <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
        {clusterPeers.length > 0 && (
          <section className="related-guides">
            <span className="eyebrow">COMPLETE TOPIC DIRECTORY</span>
            <h2>All guides in this cluster.</h2>
            <ul className="article-links">
              {clusterPeers.map((peer) => (
                <li key={peer.slug}>
                  <Link href={'/' + peer.slug}>
                    {peer.title} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {neighbours.length > 0 && (
          <section className="related-guides">
            <span className="eyebrow">MORE ON THIS TOPIC</span>
            <h2>Related guides.</h2>
            <ul className="article-links">
              {neighbours.map((item) => (
                <li key={item.slug}>
                  <Link href={'/' + item.slug}>
                    {item.title} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      <JsonLd data={guideSchema(guide, collection)} />
    </>
  );
}
