import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEOHead from './SEOHead';
import LongformToc from './LongformToc';
import type { Block, BlogPost } from '../content/blog/types';

const p = 'text-ink-2 text-base leading-[1.8]';
const a = 'text-amber hover:text-[#ffd000] transition-colors underline underline-offset-4 decoration-amber/30';
const th = 'text-left text-white font-medium p-3 border-b border-line align-bottom';
const td = 'text-ink-2 p-3 border-b border-line align-top';

/** A block's text: [label](href) links, **bold**, *italics* and `code`; everything else is plain. */
function Rich({ children }: { children: string }): ReactNode {
  const parts = children.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/);
  return parts.map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const external = /^https?:/.test(link[2]) && !link[2].startsWith('https://glitchtune.com');
      return (
        <a key={i} className={a} href={link[2]} {...(external ? { rel: 'noopener' } : {})}>
          <Rich>{link[1]}</Rich>
        </a>
      );
    }
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return (
        <strong key={i} className="text-white font-medium">
          <Rich>{part.slice(2, -2)}</Rich>
        </strong>
      );
    }
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    if (/^`[^`]+`$/.test(part)) return <code key={i} className="font-mono text-sm text-ink">{part.slice(1, -1)}</code>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case 'p':
      return (
        <p className={`${p} mb-4`}>
          <Rich>{block.x}</Rich>
        </p>
      );
    case 'h3':
      return (
        <h3 className="text-white text-lg md:text-xl font-semibold mt-8 mb-3">
          <Rich>{block.x}</Rich>
        </h3>
      );
    case 'quote':
      return (
        <blockquote className={`${p} border-l-2 border-amber/60 pl-5 mb-6`}>
          <Rich>{block.x}</Rich>
        </blockquote>
      );
    case 'ul':
    case 'ol': {
      const List = block.t;
      return (
        <List className={`${block.t === 'ul' ? 'list-disc' : 'list-decimal'} pl-6 space-y-2 mb-4`}>
          {block.items.map((item, i) => (
            <li key={i} className={p}>
              <Rich>{item}</Rich>
            </li>
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto mb-6 border border-line" role="region" aria-label={block.head.join(', ')} tabIndex={0}>
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead className="bg-night-1">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className={th}>
                    <Rich>{h}</Rich>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className={c === 0 ? `${td} text-white` : td}>
                      <Rich>{cell}</Rich>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'img':
      return (
        <figure className="mb-8">
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" className="w-full h-auto border border-line" />
          {block.caption && <figcaption className="text-ink-3 text-sm mt-3">{block.caption}</figcaption>}
        </figure>
      );
  }
}

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** One blog post, drawn from its data: the header, the hero, the contents list, the text, the author and the one action. */
export default function BlogArticle({ post, onCtaClick }: { post: BlogPost; onCtaClick: () => void }) {
  const url = `https://glitchtune.com/blog/${post.slug}`;
  const img = `/images/blog/${post.slug}-hero`;
  const hero = `https://glitchtune.com${img}.png`;
  const toc = [...post.sections.map((s) => [s.id, s.h] as const), ['author', 'About the author'] as const];
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    author: { '@type': 'Person', '@id': 'https://glitchtune.com/about#suriya', name: 'Suriya', jobTitle: 'Founder', url: 'https://glitchtune.com/about' },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://glitchtune.com/#organization',
      name: 'Glitchtune',
      logo: { '@type': 'ImageObject', url: 'https://glitchtune.com/apple-touch-icon.png', width: 180, height: 180 },
    },
    datePublished: `${post.published}T09:00:00+00:00`,
    dateModified: `${post.modified ?? post.published}T09:00:00+00:00`,
    inLanguage: 'en',
    mainEntityOfPage: { '@id': `${url}#webpage` },
    image: { '@type': 'ImageObject', url: hero, width: 1200, height: 630 },
    keywords: post.tags,
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://glitchtune.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead title={post.title} description={post.description} canonical={url} ogType="article" ogImage={hero} page={{ mainEntity: { '@id': `${url}#article` } }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />

      <article className="lf">
        <Link reloadDocument to="/blog" className="inline-flex items-center gap-2 min-h-11 text-ink-2 hover:text-white transition-colors text-sm mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to the blog
        </Link>

        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-amber text-xs font-medium uppercase tracking-wider">{post.kicker}</span>
            <span className="text-moon-dim text-xs">|</span>
            <time className="text-ink-3 text-xs" dateTime={post.published}>
              {longDate(post.published)}
            </time>
            {post.modified && (
              <>
                <span className="text-moon-dim text-xs">|</span>
                <span className="text-ink-3 text-xs">
                  Updated <time dateTime={post.modified}>{longDate(post.modified)}</time>
                </span>
              </>
            )}
            <span className="text-moon-dim text-xs">|</span>
            <span className="text-ink-3 text-xs">
              By{' '}
              <a className="underline underline-offset-2 hover:text-white" href="/about">
                Suriya
              </a>
              , founder
            </span>
          </div>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] mb-6" data-d="">
            {post.title}
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed">{post.description}</p>
        </header>

        <LongformToc items={toc} label="In this article" />

        <div className="prose-custom lf__body">
          <figure className="mb-12">
            <img src={`${img}.webp`} width={1200} height={630} alt={post.heroAlt} className="w-full h-auto border border-line" {...{ fetchpriority: 'high' }} />
          </figure>

          <section className="mb-12">
            {post.intro.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </section>

          {post.takeaways.length > 0 && (
            <aside className="bg-night-1 border border-line p-6 md:p-8 mb-12" aria-labelledby="takeaways-h">
              <p id="takeaways-h" className="text-amber text-xs font-medium uppercase tracking-wider mb-4">
                Key takeaways
              </p>
              <ul className="space-y-3">
                {post.takeaways.map((t) => (
                  <li key={t} className="text-ink-2 text-sm leading-relaxed pl-4 border-l-2 border-amber/60">
                    <Rich>{t}</Rich>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {post.sections.map((s) => (
            <section className="mb-16" aria-labelledby={s.id} key={s.id}>
              <h2 id={s.id} className="text-white text-2xl md:text-3xl mb-6 scroll-mt-28" data-d="">
                {s.h}
              </h2>
              {s.blocks.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
            </section>
          ))}

          <section className="mb-16" aria-labelledby="author">
            <h2 id="author" className="text-white text-2xl md:text-3xl mb-6 scroll-mt-28" data-d="">
              About the author
            </h2>
            <p className={`${p} mb-4`}>
              Suriya is the founder of Glitchtune, a small, founder-led company that sets up and manages AI receptionists for small businesses. Glitchtune sells the kind of service
              this article discusses, so read it with that in mind. Read more{' '}
              <a href="/about" className={a}>
                about Glitchtune and its founder
              </a>
              .
            </p>
          </section>

          <section className="bg-night-1 border border-line rounded-none p-8 md:p-12 text-center">
            <p className="text-ink-2 text-sm uppercase tracking-wider mb-4">Before you pay anything</p>
            <h2 className="text-white text-2xl md:text-3xl mb-4" data-d="">
              Test a free agent on your own calls
            </h2>
            <p className="text-ink-2 text-sm mb-8 max-w-md mx-auto">
              <a href="/demo" className={a}>
                Hear the agent
              </a>{' '}
              first. Then we build a test agent that takes your after-hours or overflow calls for one week, and you read every transcript before you decide.
            </p>
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 min-h-11 bg-amber hover:bg-[#ffd000] text-black font-semibold px-8 py-3.5 rounded-full transition-all hover:scale-105"
            >
              Get a free test agent
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </div>
      </article>
    </div>
  );
}
