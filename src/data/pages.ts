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

// Includes changes to shared trial terms and related links on solution pages.
const SOLUTIONS_LASTMOD = '2026-12-25';

export const pages: SitePage[] = [
  { path: '/', lastmod: '2026-12-26' },
  { path: '/pricing', lastmod: '2026-12-25' },
  { path: '/ai-receptionist-cost', lastmod: '2026-12-25' },
  { path: '/free-test-agent', lastmod: '2026-12-25' },
  { path: '/demo', lastmod: '2026-12-20' },
  { path: '/how-it-works', lastmod: '2026-12-20' },
  { path: '/ai-voice-agent-services', lastmod: '2026-12-25' },
  { path: '/ai-phone-agent', lastmod: '2026-12-25' },
  { path: '/ai-receptionist', lastmod: '2026-12-25' },
  { path: '/ai-call-automation', lastmod: '2026-12-10' },
  { path: '/conversational-ai-services', lastmod: '2026-12-25' },
  { path: '/faq', lastmod: '2026-12-25' },
  { path: '/compare/ai-voice-agents-vs-call-centers', lastmod: '2026-12-25' },
  { path: '/compare/ai-receptionist-vs-answering-service', lastmod: '2026-12-25' },
  { path: '/compare/build-vs-buy-ai-receptionist', lastmod: '2026-12-20' },
  ...alternativeLinks.map((a) => ({ path: a.path, lastmod: a.slug === 'smith-ai' ? '2026-12-25' : a.checked })),
  { path: '/blog', lastmod: '2026-12-21' },
  ...blogPostPaths.map((path) => ({ path, lastmod: '2026-12-21' })),
  { path: '/blog/test-ai-receptionist-before-you-pay', lastmod: '2026-12-21' },
  { path: '/tools/missed-call-calculator', lastmod: '2026-12-25' },
  { path: '/about', lastmod: '2026-12-05' },
  { path: '/security', lastmod: '2026-12-05' },
  { path: '/privacy', lastmod: '2026-12-04' },
  { path: '/terms', lastmod: '2026-12-04' },
  { path: '/solutions', lastmod: '2026-12-25' },
  ...solutionLinks.map((s) => ({ path: s.path, lastmod: SOLUTIONS_LASTMOD })),
];

/** The home page's head: index.html carries it, and inner pages restore it when the visitor goes back home. */
export const HOME_HEAD = {
  title: 'AI Receptionist for Small Business, 24/7 | Glitchtune',
  description:
    'An AI receptionist for small businesses that answers calls and books appointments 24/7. Test it free for a week. From $297 a month plus $997 setup.',
  canonical: 'https://glitchtune.com/',
};
