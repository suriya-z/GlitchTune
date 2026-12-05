import SEOHead, { type SEOHeadProps } from './SEOHead';
import LongformToc, { slug } from './LongformToc';

/** One block of a document page: a heading, then paragraphs and/or a list. Text may hold a link as [label](href). */
export type DocSection = { h: string; p?: string[]; list?: string[] };

type Props = {
  path: string;
  /** the H1 */
  title: string;
  /** the <title>, without the brand */
  seoTitle?: string;
  description: string;
  /** the small label over the H1 */
  kicker: string;
  /** YYYY-MM-DD */
  updated: string;
  intro: string;
  sections: DocSection[];
  /** JSON-LD for the page, if it has any */
  schema?: object;
  /** passed to SEOHead: the page node's type and subject */
  page?: SEOHeadProps['page'];
};

const p = 'text-ink-2 text-base leading-[1.8]';
const link = 'text-amber underline underline-offset-4 decoration-amber/30 hover:text-[#ffd000]';

/** Plain text with [label](href) links, so the page data stays strings. */
function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\]\([^)]+\))/);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!m) return part;
        const external = /^https?:/.test(m[2]);
        return (
          <a key={i} className={link} href={m[2]} {...(external ? { rel: 'noopener' } : {})}>
            {m[1]}
          </a>
        );
      })}
    </>
  );
}

/** A plain document: the company, privacy, terms and security pages. */
export default function DocPage({ path, title, seoTitle, description, kicker, updated, intro, sections, schema, page }: Props) {
  const date = new Date(`${updated}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead title={`${seoTitle ?? title} | Glitchtune`} description={description} canonical={`https://glitchtune.com${path}`} page={page} />
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
      <article className="lf">
        <header className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-amber text-xs font-medium uppercase tracking-wider">{kicker}</span>
            <span className="text-moon-dim text-xs">|</span>
            <span className="text-ink-3 text-xs">
              Updated <time dateTime={updated}>{date}</time>
            </span>
          </div>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl leading-[1.1] mb-6" data-d="">
            {title}
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed">
            <Text>{intro}</Text>
          </p>
        </header>
        <LongformToc items={sections.map((s) => [slug(s.h), s.h] as const)} />
        <div className="lf__body">
        {sections.map((s) => (
          <section className="mb-12" key={s.h}>
            <h2 id={slug(s.h)} className="text-white text-2xl md:text-3xl mb-5" data-d="">
              {s.h}
            </h2>
            {s.p?.map((t) => (
              <p className={`${p} mb-4`} key={t.slice(0, 32)}>
                <Text>{t}</Text>
              </p>
            ))}
            {s.list && (
              <ul className="list-disc pl-6 space-y-2 mb-4">
                {s.list.map((t) => (
                  <li className={p} key={t.slice(0, 32)}>
                    <Text>{t}</Text>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        </div>
      </article>
    </div>
  );
}
