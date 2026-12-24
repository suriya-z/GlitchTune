// Links across the groups of pages: each service names the industries, use cases and articles it fits,
// and the industry and use-case pages read the same table backwards. Every industry and use case appears
// under at least one service.
import { industryLinks, useCaseLinks, overflow, type SolutionLink } from './solutionLinks';

export type PageLink = { path: string; label: string };

export const posts = {
  missed: { path: '/blog/why-businesses-still-lose-customers-after-missed-calls', label: 'How to count your missed calls and what they cost' },
  guide: { path: '/blog/ai-phone-agent-for-small-business', label: 'AI receptionist for small business: is it worth it?' },
  test: { path: '/blog/test-ai-receptionist-before-you-pay', label: 'How to test an AI receptionist before you pay' },
  questions: { path: '/blog/questions-to-ask-ai-receptionist-vendor', label: 'Questions to ask a vendor before you sign' },
} satisfies Record<string, PageLink>;

export const trustLinks: PageLink[] = [
  { path: '/ai-receptionist-cost', label: 'What an AI receptionist costs' },
  { path: '/free-test-agent', label: 'The free test agent' },
  { path: '/demo', label: 'Hear the agent' },
  { path: '/pricing', label: 'Pricing and plans' },
  { path: '/security', label: 'Security and call data' },
];

type Fit = { label: string; industries: string[]; useCases: string[]; posts: PageLink[] };

const fits: Record<string, Fit> = {
  '/ai-voice-agent-services': { label: 'AI voice agent services', industries: ['home-services', 'real-estate', 'retail'], useCases: ['inbound-calls', 'outbound-calls'], posts: [posts.guide, posts.test] },
  '/ai-phone-agent': { label: 'AI phone agent', industries: ['real-estate', 'automotive', 'insurance'], useCases: ['inbound-calls', 'lead-qualification'], posts: [posts.guide, posts.missed] },
  '/ai-receptionist': { label: 'AI receptionist service', industries: ['plumbing', 'hvac', 'legal', 'real-estate', 'healthcare', 'dental'], useCases: ['after-hours', 'appointment-scheduling', overflow.slug], posts: [posts.questions, posts.test, posts.guide] },
  '/ai-call-automation': { label: 'AI call automation', industries: ['logistics', 'retail', 'financial-services'], useCases: ['outbound-calls', 'customer-support'], posts: [posts.guide] },
  '/conversational-ai-services': { label: 'Conversational AI', industries: ['hospitality', 'recruiting', 'restaurants'], useCases: ['customer-support', 'lead-qualification'], posts: [posts.guide] },
};

const bySlug = (list: SolutionLink[], slugs: string[]): PageLink[] =>
  slugs.map((slug) => {
    const hit = list.find((l) => l.slug === slug);
    if (!hit) throw new Error(`crossLinks: no solution page "${slug}"`);
    return { path: hit.path, label: hit.name };
  });

/** What a service page links to in the other groups. */
export function forService(path: string) {
  const fit = fits[path];
  if (!fit) return null;
  return { industries: bySlug(industryLinks, fit.industries), useCases: bySlug([...useCaseLinks, overflow], fit.useCases), posts: fit.posts };
}

/** What an industry or use-case page links to: the services that list it, and the other group named beside it. */
export function forSolution(item: SolutionLink) {
  const key = item.kind === 'industry' ? 'industries' : 'useCases';
  const entries = Object.entries(fits).filter(([, f]) => f[key].includes(item.slug));
  const other = [...new Set(entries.flatMap(([, f]) => (item.kind === 'industry' ? f.useCases : f.industries)))];
  return {
    services: entries.map(([path, f]) => ({ path, label: f.label })),
    other: item.kind === 'industry' ? bySlug([...useCaseLinks, overflow], other) : bySlug(industryLinks, other),
    posts: [...new Map(entries.flatMap(([, f]) => f.posts).map((p) => [p.path, p])).values()],
  };
}
