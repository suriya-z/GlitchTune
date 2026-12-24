// The solution pages by name: what the nav and the index need. The pages' own content is in
// solutions.ts, which only the solution pages load.
export type SolutionKind = 'industry' | 'use-case';
/** `image` names the photograph to use when the page has none of its own (a trade page uses its parent industry's). */
export type SolutionLink = { kind: SolutionKind; slug: string; path: string; name: string; line: string; image?: string };

const link = (kind: SolutionKind, slug: string, name: string, line: string, image?: string): SolutionLink => ({
  kind,
  slug,
  path: `${kind === 'industry' ? '/solutions' : '/use-cases'}/${slug}`,
  name,
  line,
  ...(image ? { image } : {}),
});

// The trades with the clearest buying signals come first: the nav and the index list them in this order.
export const industryLinks = [
  link('industry', 'plumbing', 'Plumbers', 'Nights and weekends answered, leaks dispatched', 'home-services'),
  link('industry', 'hvac', 'HVAC companies', 'No-heat and no-cool calls answered and booked', 'home-services'),
  link('industry', 'home-services', 'Home services', 'Jobs booked, emergencies dispatched'),
  link('industry', 'legal', 'Law firms', 'Intake screened, consultations booked'),
  link('industry', 'real-estate', 'Real estate', 'Enquiries qualified, viewings booked'),
  link('industry', 'healthcare', 'Medical offices', 'Visits booked, moved and reminded'),
  link('industry', 'dental', 'Dental offices', 'Cleanings, recalls and emergencies'),
  link('industry', 'restaurants', 'Restaurants', 'Orders and tables, taken by phone'),
  link('industry', 'automotive', 'Automotive', 'Service bays and test drives filled'),
  link('industry', 'hospitality', 'Travel and hospitality', 'Reservations and guest requests'),
  link('industry', 'financial-services', 'Financial services', 'Routine calls handled, the rest routed'),
  link('industry', 'insurance', 'Insurance', 'Quotes started, claims logged'),
  link('industry', 'retail', 'Retail and e-commerce', 'Order status, returns and stock'),
  link('industry', 'recruiting', 'Recruiting', 'Candidates screened and scheduled'),
  link('industry', 'logistics', 'Logistics', 'Shipments tracked, deliveries rebooked'),
];

export const useCaseLinks = [
  link('use-case', 'inbound-calls', 'Inbound calls', 'Every call answered on the first ring'),
  link('use-case', 'outbound-calls', 'Outbound calls', 'Reminders, follow-ups and call-backs'),
  link('use-case', 'appointment-scheduling', 'Appointment scheduling', 'Booked into your calendar on the call'),
  link('use-case', 'lead-qualification', 'Lead qualification', 'Budget, need and timing, asked and noted'),
  link('use-case', 'customer-support', 'Customer support', 'Routine calls solved, the rest handed over'),
  link('use-case', 'after-hours', 'After-hours answering', 'Nights, weekends and holidays covered'),
];

// Overflow is a detail of inbound answering. Link to it from the relevant workflows
// without adding another top-level card or menu item.
export const overflow = link('use-case', 'overflow-call-answering', 'Overflow answering', 'Staff pick up first, AI backs them up', 'inbound-calls');
export const solutionLinks = [...industryLinks, ...useCaseLinks, overflow];
