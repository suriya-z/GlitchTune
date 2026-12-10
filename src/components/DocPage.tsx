import SEOHead from './SEOHead';

/**
 * One block of a document page: a heading, then paragraphs, a list and/or a table, then an optional small note.
 * Text may hold a link as [label](href).
 */
export type DocSection = {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][]; caption?: string };
  note?: string;
};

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
  /** a closing call to action; the button opens the contact form */
  cta?: { heading: string; text: string; label: string };
  onCtaClick?: () => void;
  /** pages worth reading next */
  related?: { href: string; label: string }[];
  /** extra structured data for the page, beside the breadcrumb */
  jsonLd?: Record<string, unknown>;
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
export default function DocPage({ path, title, seoTitle, description, kicker, updated, intro, sections, cta, onCtaClick, related, jsonLd }: Props) {
  const date = new Date(`${updated}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const url = `https://glitchtune.com${path}`;
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
      { '@type': 'ListItem', position: 2, name: seoTitle ?? title, item: url },
    ],
  };
  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead title={`${seoTitle ?? title} | Glitchtune`} description={description} canonical={url} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <article className="max-w-3xl mx-auto px-6">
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
        {sections.map((s) => (
          <section className="mb-12" key={s.h}>
            <h2 className="text-white text-2xl md:text-3xl mb-5" data-d="">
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
            {s.table && (
              <div className="overflow-x-auto mb-4 border border-line">
                <table className="w-full text-left text-sm">
                  {s.table.caption && <caption className="text-ink-3 text-xs text-left p-3">{s.table.caption}</caption>}
                  <thead className="bg-night-1">
                    <tr>
                      {s.table.head.map((h) => (
                        <th scope="col" className="text-white font-semibold p-3 align-bottom" key={h}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((row) => (
                      <tr className="border-t border-line" key={row[0]}>
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th scope="row" className="text-white font-medium p-3 align-top" key={i}>
                              <Text>{cell}</Text>
                            </th>
                          ) : (
                            <td className="text-ink-2 p-3 align-top leading-relaxed" key={i}>
                              <Text>{cell}</Text>
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.note && (
              <p className="text-ink-3 text-sm leading-relaxed border-l-2 border-amber/60 pl-4">
                <Text>{s.note}</Text>
              </p>
            )}
          </section>
        ))}
        {related && related.length > 0 && (
          <nav className="mb-12" aria-label="Related pages">
            <h2 className="text-white text-xl mb-4">Read next</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {related.map((r) => (
                <li key={r.href}>
                  <a className={link} href={r.href}>
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {cta && (
          <aside className="border border-line bg-night-1 p-8">
            <h2 className="text-white text-2xl mb-3">{cta.heading}</h2>
            <p className={`${p} mb-6`}>{cta.text}</p>
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex items-center bg-amber text-night-0 font-semibold px-6 py-3 hover:bg-[#ffd000] transition-colors"
            >
              {cta.label}
            </button>
          </aside>
        )}
      </article>
    </div>
  );
}
