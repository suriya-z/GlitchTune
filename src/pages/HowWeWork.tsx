import DocPage, { type DocSection } from '../components/DocPage';

// The delivery process, step by step. Every statement here is already made on /pricing, /faq or /security:
// change them together. Timelines are the ones the FAQ gives (two to four weeks, booking alone under a week).
const sections: DocSection[] = [
  {
    h: 'From first call to live agent, in five steps',
    p: [
      'A standard deployment takes two to four weeks from kickoff to live calls. Appointment booking on its own can go live in under a week. Complex work with several systems sits at the longer end, and we confirm your timeline during discovery.',
    ],
    table: {
      head: ['Step', 'What happens', 'What you give us', 'What you get'],
      rows: [
        ['1. Discovery', 'A free consultation about the calls you get: who rings, what they ask, and where each call should end.', 'Your call types, opening hours and the rules your front desk follows.', 'A call-flow map: which calls the agent takes and which go to a person.'],
        ['2. Free test agent', 'We build a proof-of-concept agent for your use case before you commit. See [how the free test agent works](/free-test-agent).', 'A short list of example calls, or recordings if you have them.', 'An agent you call yourself and test on real calls. You pay nothing at this stage.'],
        ['3. Build', 'Agent design, connection to your calendar, CRM and phone line, and voice setup.', 'Access to the systems the agent needs, and your approval of the greeting and voice.', 'The production agent, connected to your tools.'],
        ['4. Test and approve', 'Real test calls before any customer hears the agent, including the calls it should hand to a person.', 'Your sign-off on what the agent says and when it transfers.', 'A go-live date you agreed to.'],
        ['5. Go live and tune', 'A gradual rollout on your existing numbers, then ongoing tuning as part of your monthly plan.', 'Feedback on calls that should have gone differently.', 'Transcripts of every call, and an agent that is updated as your business changes.'],
      ],
    },
  },
  {
    h: 'What you decide, and what we handle',
    list: [
      'You decide the rules: which calls the agent takes, what it may say, and the thresholds for handing a call to your team.',
      'We handle the build: design, integration, voice, testing and onboarding are covered by the one-time setup fee on the [pricing page](/pricing).',
      'You keep your numbers: we work with your existing phone numbers through number porting, SIP trunking or direct carrier integration.',
      'You can see everything: every call is transcribed, so you can check exactly what was said.',
    ],
  },
  {
    h: 'When you pay',
    p: [
      'You test a free agent on real calls before you pay for setup or a plan. The setup fee is paid once, when you decide to go ahead. The monthly plan covers your included minutes, hosting of the agent and ongoing tuning.',
    ],
  },
  {
    h: 'After go-live',
    p: [
      'An agent is never finished. Your services, hours and prices change, and callers ask new things. After launch we read the transcripts with you, fix what the agent got wrong, update it as your services and prices change, and tell you before a busy month takes you over your included minutes.',
    ],
  },
];

export default function HowWeWork({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/how-it-works"
      title="How a Glitchtune agent goes live"
      seoTitle="How AI Receptionist Setup Works, Step by Step"
      description="AI receptionist setup in five steps: a free consultation, a free test agent, the build, your approval and monthly tuning. Setup is planned to take two to four weeks."
      kicker="Process"
      updated="2026-12-20"
      intro="We build the agent, connect it to your tools and test it with you. Setup is planned to take two to four weeks, and you test a free agent on real calls before you pay anything."
      sections={sections}
      related={[
        { href: '/free-test-agent', label: 'The free test agent' },
        { href: '/demo', label: 'Hear the agent now' },
        { href: '/ai-receptionist-cost', label: 'What an AI receptionist costs' },
        { href: '/pricing', label: 'Plans and pricing' },
      ]}
      cta={{ heading: 'Start with the free consultation', text: 'Tell us about the calls you get. We map them and build a test agent before you commit.', label: 'Get a free test agent' }}
      onCtaClick={onCtaClick}
    />
  );
}
