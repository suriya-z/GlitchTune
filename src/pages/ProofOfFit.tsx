import DocPage, { type DocSection } from '../components/DocPage';

// The free test agent, packaged as a short, measured trial. It promises only what /faq and /pricing already
// promise: a proof-of-concept agent built for the use case, tested on real calls, before any payment.
// No refund or guarantee is offered here because none has been confirmed.
const sections: DocSection[] = [
  {
    h: 'Why a test agent, not a sales demo',
    p: [
      'A demo shows you a voice. A test agent shows you your own calls being handled. Before you pay for setup or a plan, we build a proof-of-concept agent for your use case and you test it on real calls, so you can judge quality, speed and accuracy yourself.',
    ],
  },
  {
    h: 'How it works',
    table: {
      head: ['Stage', 'What happens'],
      rows: [
        ['1. Send us your calls', 'A list of the calls you get most, the answers you give, and the calls that must reach a person. Recordings help if you have them; leave out anything you would not want stored.'],
        ['2. Agree how it will be judged', 'Before we build, we agree two or three measures with you, for example the share of test calls handled without help, bookings written correctly, and transfers that reached the right person with the conversation so far.'],
        ['3. We build the test agent', 'Built for your use case, on the same voice engine as the production agent.'],
        ['4. You call it', 'You and your team call it from your own phones, try the awkward questions, and try to break it.'],
        ['5. Decide', 'We go through the results against the measures you chose. If it fits, setup starts. If it does not, you have spent nothing.'],
      ],
    },
  },
  {
    h: 'What it costs',
    p: ['Nothing. The one-time setup fee and the monthly plan start only if you decide to go ahead. Prices are on the [pricing page](/pricing).'],
  },
  {
    h: 'What makes a good test',
    list: [
      'Test the calls you lose today, not only the easy ones: after hours, during the lunch rush, the caller who changes their mind.',
      'Include at least one call that should go to a person, and check that it does.',
      'Have someone who has never heard the agent call it. First impressions are what your callers get.',
      'Check the transcript and what the agent wrote into your systems, not only how the call sounded.',
    ],
  },
  {
    h: 'When it is not a fit',
    p: [
      'Some lines need a person on every call: complex advice, high-stakes negotiations, or callers who expect a specific human. If the test shows that, we will say so. A test agent that does not fit is a useful answer too.',
    ],
  },
];

export default function ProofOfFit({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/proof-of-fit"
      title="Proof of fit: test the agent on your own calls first"
      seoTitle="Proof of Fit: Free Test AI Voice Agent"
      description="Before you pay for setup or a plan, Glitchtune builds a free test voice agent for your use case. You call it, judge it on measures you chose, then decide."
      kicker="Before you pay"
      updated="2026-12-10"
      intro="We build a free test agent for your use case. You call it on real calls, judge it on measures you chose in advance, and only then decide whether to go ahead."
      sections={sections}
      related={[
        { href: '/how-it-works', label: 'How an agent goes live' },
        { href: '/demo', label: 'Hear the agent now' },
        { href: '/reliability', label: 'What happens when a call goes wrong' },
      ]}
      cta={{ heading: 'Get your free test agent', text: 'Tell us which calls you want the agent to take. We will agree how to judge it, then build it.', label: 'Request a test agent' }}
      onCtaClick={onCtaClick}
    />
  );
}
