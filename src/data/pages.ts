// Every public page of the site, in one list. The build prerenders each one, lists it in sitemap.xml and
// _redirects, and checks that every internal link points at one of them. Add a page here when you add its route.
// lastmod is the date the page's content last changed (YYYY-MM-DD).
import { solutionLinks } from './solutionLinks';
import { alternativeLinks } from './alternativeLinks';

export type SitePage = { path: string; lastmod: string };

// The blog posts drawn from data (src/content/blog): the router gives each one the shared post page. Listed here by
// address only, so the page list does not load the posts' text.
export const blogPostPaths = [
  '/blog/questions-to-ask-ai-receptionist-vendor',
  '/blog/ai-phone-agent-for-small-business',
  '/blog/why-businesses-still-lose-customers-after-missed-calls',
];

// every solution page gained its own guide section on 2026-12-04
// the trade pages were retitled and two were added on 2026-12-20
const SOLUTIONS_LASTMOD: Record<string, string> = {
  '/solutions/plumbing': '2026-12-20',
  '/solutions/hvac': '2026-12-20',
  '/solutions/home-services': '2026-12-20',
  '/solutions/legal': '2026-12-20',
  '/solutions/real-estate': '2026-12-20',
  '/solutions/healthcare': '2026-12-20',
  '/solutions/dental': '2026-12-20',
  '/use-cases/after-hours': '2026-12-20',
};

export const pages: SitePage[] = [
  { path: '/', lastmod: '2026-12-05' },
  { path: '/pricing', lastmod: '2026-12-20' },
  { path: '/ai-receptionist-cost', lastmod: '2026-12-20' },
  { path: '/free-test-agent', lastmod: '2026-12-20' },
  { path: '/demo', lastmod: '2026-12-20' },
  { path: '/how-it-works', lastmod: '2026-12-20' },
  { path: '/ai-voice-agent-services', lastmod: '2026-12-05' },
  { path: '/ai-phone-agent', lastmod: '2026-12-05' },
  { path: '/ai-receptionist', lastmod: '2026-12-20' },
  { path: '/ai-call-automation', lastmod: '2026-12-10' },
  { path: '/conversational-ai-services', lastmod: '2026-12-05' },
  { path: '/faq', lastmod: '2026-12-05' },
  { path: '/compare/ai-voice-agents-vs-call-centers', lastmod: '2026-12-05' },
  { path: '/compare/ai-receptionist-vs-answering-service', lastmod: '2026-12-20' },
  { path: '/compare/build-vs-buy-ai-receptionist', lastmod: '2026-12-20' },
  ...alternativeLinks.map((a) => ({ path: a.path, lastmod: a.checked })),
  { path: '/blog', lastmod: '2026-12-21' },
  ...blogPostPaths.map((path) => ({ path, lastmod: '2026-12-21' })),
  { path: '/blog/test-ai-receptionist-before-you-pay', lastmod: '2026-12-21' },
  { path: '/tools/missed-call-calculator', lastmod: '2026-12-05' },
  { path: '/about', lastmod: '2026-12-05' },
  { path: '/security', lastmod: '2026-12-05' },
  { path: '/privacy', lastmod: '2026-12-04' },
  { path: '/terms', lastmod: '2026-12-04' },
  { path: '/solutions', lastmod: '2026-12-20' },
  ...solutionLinks.map((s) => ({ path: s.path, lastmod: SOLUTIONS_LASTMOD[s.path] ?? '2026-12-04' })),
];

/** The home page's head: index.html carries it, and inner pages restore it when the visitor goes back home. */
export const HOME_HEAD = {
  title: 'AI Receptionist & Phone Answering for Small Business | Glitchtune',
  description:
    'A managed AI receptionist that answers, books and follows up on your business calls. $297 a month plus $997 setup, after a free test agent on your real calls.',
  canonical: 'https://glitchtune.com/',
};
