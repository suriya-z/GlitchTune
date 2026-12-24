import DocPage, { type DocSection } from '../components/DocPage';

// The free test agent, set out as its own page. It promises only what /faq and /pricing already promise: a test
// agent built for the use case, run on real after-hours or overflow calls for one week, before any payment.
// No refund or guarantee is offered here because none has been confirmed.
const sections: DocSection[] = [
  {
    h: 'Why a test agent, not a sales demo',
    p: [
      'A demo shows you a voice. A test agent shows you your own calls being handled. Before you pay for setup or a plan, we build a test agent for your business and you run it on real calls, so you can judge how it sounds, what it books and when it hands over.',
      'To hear the voice first, [talk to the demo agent](/demo) in your browser or on the demo line.',
    ],
  },
  {
    h: 'How it works',
    table: {
      head: ['Stage', 'What happens'],
      rows: [
        ['1. A free consultation', 'A short call about your phone line: the calls you get most, the answers you give, and the calls that must reach a person.'],
        ['2. We build the test agent', 'Built for your calls, on the same voice engine a production agent runs on.'],
        ['3. It takes real calls for a week', 'Keep your number. Test [after-hours calls](/use-cases/after-hours) when you close or [overflow answering](/use-cases/overflow-call-answering) when your staff are busy. Choose one for the week.'],
        ['4. You read every transcript', 'We share the transcript of each call, so you can check what was said and what the agent did.'],
        ['5. You decide', 'If it fits, setup starts and you choose a plan. If it does not, you owe nothing.'],
      ],
    },
  },
  {
    h: 'What it costs',
    p: [
      'Nothing. The one-time setup fee and the monthly plan start only if you decide to go ahead. Every price is on the [pricing page](/pricing), and our [cost guide](/ai-receptionist-cost) sets them beside the alternatives.',
    ],
  },
  {
    h: 'What makes a good test',
    p: ['Our guide on [how to test an AI receptionist before you pay](/blog/test-ai-receptionist-before-you-pay) has the full method. In short:'],
    list: [
      'Count a pass only when the booking appears in your calendar or the right person takes the transfer.',
      'Test the calls you lose today, not only the easy ones: after hours, the lunch rush, the caller who changes their mind.',
      'Include at least one call that should go to a person, and check that it does.',
      'Have someone who has never heard the agent call it. First impressions are what your callers get.',
      'Read the transcripts and check what the agent wrote down, not only how the call sounded.',
    ],
  },
  {
    h: 'When it is not a fit',
    p: [
      'Some lines need a person on every call: complex advice, callers in distress, or clients who expect a specific human. If the test shows that, we will say so. Our comparison of an [AI receptionist and an answering service](/compare/ai-receptionist-vs-answering-service) sets out when a human service is the better choice.',
    ],
  },
];

export default function FreeTestAgent({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/free-test-agent"
      title="Test a free AI receptionist on your own calls before you pay"
      seoTitle="Free AI Receptionist Test on Your Own Calls"
      description="Before you pay for setup or a plan, Glitchtune builds a free test agent for your business and runs it on your after-hours or overflow calls for one week."
      page={{ about: { '@id': 'https://glitchtune.com/ai-receptionist#service' } }}
      kicker="Before you pay"
      updated="2026-12-25"
      intro="We build a free test agent for your business. It takes your after-hours or overflow calls for one week, you read every transcript, and only then do you decide whether to go ahead."
      sections={sections}
      related={[
        { href: '/how-it-works', label: 'How an agent goes live' },
        { href: '/demo', label: 'Hear the agent now' },
        { href: '/ai-receptionist-cost', label: 'What an AI receptionist costs' },
      ]}
      cta={{ heading: 'Get your free test agent', text: 'Tell us which calls you want the agent to take. We reply within 24 hours to set up the consultation.', label: 'Get a free test agent' }}
      onCtaClick={onCtaClick}
    />
  );
}
