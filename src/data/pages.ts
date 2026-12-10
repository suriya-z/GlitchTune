// Every public page of the site, in one list. The build prerenders each one, lists it in sitemap.xml and
// _redirects, and checks that every internal link points at one of them. Add a page here when you add its route.
// lastmod is the date the page's content last changed (YYYY-MM-DD).
import { solutionLinks } from './solutionLinks';

export type SitePage = { path: string; lastmod: string };

// every solution page gained its own guide section on 2026-12-04
const SOLUTIONS_LASTMOD: Record<string, string> = {
  '/solutions/healthcare': '2026-12-05',
  '/solutions/dental': '2026-12-05',
};

export const pages: SitePage[] = [
  { path: '/', lastmod: '2026-12-05' },
  { path: '/pricing', lastmod: '2026-12-05' },
  { path: '/ai-voice-agent-services', lastmod: '2026-12-05' },
  { path: '/ai-phone-agent', lastmod: '2026-12-05' },
  { path: '/ai-receptionist', lastmod: '2026-12-05' },
  { path: '/ai-call-automation', lastmod: '2026-12-10' },
  { path: '/conversational-ai-services', lastmod: '2026-12-05' },
  { path: '/faq', lastmod: '2026-12-05' },
  { path: '/compare/ai-voice-agents-vs-call-centers', lastmod: '2026-12-05' },
  { path: '/compare/ai-receptionist-vs-answering-service', lastmod: '2026-12-05' },
  { path: '/blog', lastmod: '2026-12-06' },
  { path: '/blog/why-businesses-still-lose-customers-after-missed-calls', lastmod: '2026-12-04' },
  { path: '/blog/ai-phone-agent-for-small-business', lastmod: '2026-12-06' },
  { path: '/blog/test-ai-receptionist-before-you-pay', lastmod: '2026-12-06' },
  { path: '/tools/missed-call-calculator', lastmod: '2026-12-05' },
  { path: '/about', lastmod: '2026-12-05' },
  { path: '/security', lastmod: '2026-12-05' },
  { path: '/privacy', lastmod: '2026-12-04' },
  { path: '/terms', lastmod: '2026-12-04' },
  { path: '/solutions', lastmod: '2026-12-04' },
  ...solutionLinks.map((s) => ({ path: s.path, lastmod: SOLUTIONS_LASTMOD[s.path] ?? '2026-12-04' })),
];

/** The home page's head: index.html carries it, and inner pages restore it when the visitor goes back home. */
export const HOME_HEAD = {
  title: 'Done-for-You AI Voice Agents for Business Calls | Glitchtune',
  description:
    'Done-for-you AI voice agents that answer, book and follow up on business calls. $297 a month plus $997 setup, and you test a free agent on real calls first.',
  canonical: 'https://glitchtune.com/',
};
