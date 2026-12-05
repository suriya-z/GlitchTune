import { useEffect, useState } from 'react';

/** One entry of a long read's contents list: the heading's id and its label. */
export type TocEntry = readonly [id: string, label: string];

/** A heading's text as an id: "What it costs" -> "what-it-costs". */
export const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * The contents list of a long read (a blog post or a document). Beside the text on a wide screen it stays in
 * view and marks the section being read; on a narrow one it sits above the text. Layout in site.css (.lf).
 */
export default function LongformToc({ items, label = 'On this page' }: { items: readonly TocEntry[]; label?: string }) {
  const [active, setActive] = useState<string | null>(null);

  // the section being read: the last heading that has passed the upper third of the screen
  useEffect(() => {
    const heads = items.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!heads.length) return;
    let frame = 0;
    const pick = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const el of heads) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className="lf__toc" aria-label={label}>
      <p className="lf__toc-label">{label}</p>
      <ol>
        {items.map(([id, text]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
