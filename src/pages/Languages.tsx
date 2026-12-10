import DocPage, { type DocSection } from '../components/DocPage';

// Language support, stated exactly as /faq states it: English on every plan, other languages and mid-call
// switching on the Custom plan, confirmed per project before the client commits. Do not add a language to
// this page as "supported" until the owner has confirmed it has run on live calls, with a recording to prove it.
const sections: DocSection[] = [
  {
    h: 'What we support today',
    table: {
      head: ['Language', 'Plans', 'How it is confirmed'],
      rows: [
        ['English', 'Every plan: Starter, Growth, Scale and Custom', 'Standard. You hear it in the [voice demo](/demo) and on your free test agent.'],
        ['Other languages, including switching language mid-call', 'Custom plan', 'Confirmed for your project before you commit, on a test agent in that language.'],
      ],
    },
  },
  {
    h: 'Why we do not publish a long list',
    p: [
      'Many providers list ten or fifteen languages. Few publish a real call in each of them. A voice that can pronounce a language is not the same as an agent that handles a real caller in it: accents, names, numbers read aloud, and callers who mix two languages in one sentence.',
      'So we confirm a language for your project instead of claiming it for everyone. Tell us which languages your callers speak, and we build your test agent in them so you hear the result on real calls before you pay.',
    ],
  },
  {
    h: 'How to test an agent in your language',
    list: [
      'Ask native speakers to call it, not only fluent second-language speakers.',
      'Test names, addresses, dates and phone numbers read aloud. They break first.',
      'If your callers mix languages, call the agent the way they do, switching mid-sentence.',
      'Check the transcript as well as the sound: a booking with the wrong name is a failed call.',
      'Test the hand-off: when the agent passes a call to your team, your team needs the context in a language they read.',
    ],
  },
];

export default function Languages({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/languages"
      title="Languages: what we support, and how we prove it"
      seoTitle="Languages Supported by Glitchtune AI Voice Agents"
      description="Glitchtune voice agents work in English on every plan. Other languages and mid-call switching are confirmed per project on the Custom plan."
      kicker="Languages"
      updated="2026-12-10"
      intro="English works on every plan. Other languages, including callers who switch language mid-call, are available on the Custom plan, and we prove each one on a test agent before you commit."
      sections={sections}
      related={[
        { href: '/proof-of-fit', label: 'Proof of fit: the free test agent' },
        { href: '/pricing', label: 'Pricing and the Custom plan' },
        { href: '/compliance', label: 'Calling rules by region' },
      ]}
      cta={{ heading: 'Tell us your callers’ languages', text: 'We will tell you what we can support and build your test agent in it.', label: 'Talk to us' }}
      onCtaClick={onCtaClick}
    />
  );
}
