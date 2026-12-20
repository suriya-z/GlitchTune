// The replacement pages by name: what the router, the sitemap and the nav need. Each page's content is in
// alternatives.ts, which only those pages load. `checked` is the day the vendor's prices were last read from the
// vendor's own site (YYYY-MM-DD): re-read them before changing it.
export type AlternativeLink = { slug: string; path: string; name: string; checked: string };

const link = (slug: string, name: string, checked: string): AlternativeLink => ({ slug, path: `/alternatives/${slug}`, name, checked });

export const alternativeLinks = [
  link('ruby-receptionists', 'Ruby Receptionists', '2026-12-20'),
  link('smith-ai', 'Smith.ai', '2026-12-20'),
];
