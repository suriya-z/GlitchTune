// Every public page of the site, in one list. The build prerenders each one, lists it in sitemap.xml and
// _redirects, and checks that every internal link points at one of them. Add a page here when you add its route.
// lastmod is the date the page's content last changed (YYYY-MM-DD).
import { solutionLinks } from './solutionLinks';

export type SitePage = { path: string; lastmod: string };

// every solution page gained its own guide section on 2026-12-04, and proof links and labels on 2026-12-10
const SOLUTIONS_LASTMOD: Record<string, string> = {};

export const pages: SitePage[] = [
  { path: '/', lastmod: '2026-11-29' },
  { path: '/pricing', lastmod: '2026-12-10' },
  { path: '/ai-voice-agent-services', lastmod: '2026-12-04' },
  { path: '/ai-phone-agent', lastmod: '2026-12-04' },
  { path: '/ai-receptionist', lastmod: '2026-12-04' },
  { path: '/ai-call-automation', lastmod: '2026-12-04' },
  { path: '/conversational-ai-services', lastmod: '2026-11-29' },
  { path: '/faq', lastmod: '2026-11-29' },
  { path: '/compare/ai-voice-agents-vs-call-centers', lastmod: '2026-12-04' },
  { path: '/compare/ai-receptionist-vs-answering-service', lastmod: '2026-11-29' },
  { path: '/blog', lastmod: '2026-11-29' },
  { path: '/blog/why-businesses-still-lose-customers-after-missed-calls', lastmod: '2026-12-04' },
  { path: '/blog/ai-phone-agent-for-small-business', lastmod: '2026-11-29' },
  { path: '/tools/missed-call-calculator', lastmod: '2026-12-10' },
  { path: '/about', lastmod: '2026-12-04' },
  { path: '/security', lastmod: '2026-12-10' },
  { path: '/privacy', lastmod: '2026-12-04' },
  { path: '/terms', lastmod: '2026-12-04' },
  { path: '/solutions', lastmod: '2026-12-04' },
  { path: '/how-it-works', lastmod: '2026-12-10' },
  { path: '/proof-of-fit', lastmod: '2026-12-10' },
  { path: '/reliability', lastmod: '2026-12-10' },
  { path: '/integrations', lastmod: '2026-12-10' },
  { path: '/languages', lastmod: '2026-12-10' },
  { path: '/compliance', lastmod: '2026-12-10' },
  { path: '/sample-report', lastmod: '2026-12-10' },
  { path: '/mystery-call-audit', lastmod: '2026-12-10' },
  { path: '/partners', lastmod: '2026-12-10' },
  { path: '/demo', lastmod: '2026-12-10' },
  { path: '/compare/build-vs-buy-ai-receptionist', lastmod: '2026-12-10' },
  ...solutionLinks.map((s) => ({ path: s.path, lastmod: SOLUTIONS_LASTMOD[s.path] ?? '2026-12-10' })),
];

/** The home page's head: index.html carries it, and inner pages restore it when the visitor goes back home. */
export const HOME_HEAD = {
  title: 'Done-for-You AI Voice Agents, from $297 a Month | Glitchtune',
  description:
    'Done-for-you AI voice agents that answer, book and follow up on every business call. From $297 a month, and you test a free agent on real calls first.',
  canonical: 'https://glitchtune.com/',
};
