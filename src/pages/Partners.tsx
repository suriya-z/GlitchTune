import DocPage, { type DocSection } from '../components/DocPage';

// The partner programme. No commission rate or payout is published, because none has been set: terms are agreed
// in writing per partner. Add numbers here only once the owner confirms them.
const sections: DocSection[] = [
  {
    h: 'Who we work with',
    list: [
      'Web and marketing agencies whose clients lose leads to missed calls.',
      'IT and telephony providers who look after a business’s phones and systems.',
      'Practice-management and CRM consultants who know a client’s workflow.',
    ],
  },
  {
    h: 'Two ways to partner',
    table: {
      head: ['Detail', 'Referral', 'Delivery partner'],
      rows: [
        ['What you do', 'Introduce a client who needs a voice agent.', 'Sell the agent as part of your own service.'],
        ['What we do', 'Discovery, test agent, build, launch and monthly tuning, working with the client directly.', 'The same build and tuning, behind your service, with you as the client’s main contact.'],
        ['Who the client pays', 'Glitchtune.', 'Agreed per partner.'],
        ['Terms', 'Agreed in writing before the first introduction.', 'Agreed in writing before the first client.'],
      ],
    },
  },
  {
    h: 'What stays the same for every client',
    list: [
      'The client tests a free agent on real calls before paying anything.',
      'The client keeps their own phone numbers.',
      'Call data is handled as described on the [security page](/security), whoever introduced the client.',
      'We tell a client plainly when a voice agent is not a fit, even if a partner introduced them.',
    ],
  },
];

export default function Partners({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/partners"
      title="Partner with Glitchtune"
      seoTitle="Partner Programme for Agencies and IT Providers"
      description="Agencies, IT providers and consultants can refer clients to Glitchtune or deliver done-for-you AI voice agents as part of their own service."
      kicker="Partners"
      updated="2026-12-10"
      intro="If your clients lose business to missed calls, you can refer them to us or offer a done-for-you voice agent as part of your own service. We build and run the agent; terms are agreed in writing before the first client."
      sections={sections}
      related={[
        { href: '/how-it-works', label: 'How an agent goes live' },
        { href: '/proof-of-fit', label: 'The free test agent' },
        { href: '/pricing', label: 'Pricing' },
      ]}
      cta={{ heading: 'Talk to us about partnering', text: 'Tell us who your clients are and how you would like to work together.', label: 'Talk to us' }}
      onCtaClick={onCtaClick}
    />
  );
}
