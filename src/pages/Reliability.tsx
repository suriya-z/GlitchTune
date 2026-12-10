import DocPage, { type DocSection } from '../components/DocPage';

// How calls are kept safe when something goes wrong. Built only from statements on /faq and /security
// (escalation, identity checks, transcripts, testing before launch, vocabulary tuning). No uptime, accuracy
// or latency figure is given here, because none is backed by published measurement.
const sections: DocSection[] = [
  {
    h: 'The agent hands over instead of guessing',
    p: [
      'When a call goes beyond what the agent knows, or the caller asks for a person, the call transfers to your team with the conversation so far, so the caller does not repeat themselves. You set the rules and thresholds for when that happens.',
    ],
    list: [
      'A question outside what the agent has been given goes to a person.',
      'Medical, legal, financial and insurance advice always goes to your staff, under rules you set.',
      'An existing account, booking or claim is discussed only after the caller passes the identity checks you define.',
      'Card numbers and passwords are never taken out loud unless you have approved a secure method.',
    ],
  },
  {
    h: 'Nothing goes live untested',
    list: [
      'Real test calls before any customer hears the agent, including calls that must be handed over.',
      'Recognition is tuned on the words your business uses: product names, services, streets, staff names.',
      'Rollout is gradual, so problems show up on a small share of calls first.',
    ],
  },
  {
    h: 'Every call leaves a record',
    p: [
      'Every call is transcribed, so you can check exactly what was said and what the agent did: the booking it made, the note it wrote, the person it transferred to. When a call should have gone differently, the transcript shows why, and we change the agent.',
    ],
  },
  {
    h: 'What you can check yourself',
    table: {
      head: ['Check', 'How'],
      rows: [
        ['Did the agent book correctly?', 'Compare the bookings it made with the transcripts. Your calendar is the record.'],
        ['Did hand-offs reach the right person?', 'Look at transferred calls in the transcripts and ask your team whether they had the context.'],
        ['Is anything being missed?', 'Calls the agent could not complete are flagged for review in the monthly report.'],
      ],
    },
    note: 'A [sample monthly report](/sample-report) shows these checks with illustrative figures.',
  },
  {
    h: 'Your data while it happens',
    p: [
      'Recordings and transcripts are encrypted in transit and at rest, kept in isolated environments with a retention period you choose, and never used to train models for other customers. The details are on the [security page](/security).',
    ],
  },
];

export default function Reliability({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/reliability"
      title="What happens when a call goes wrong"
      seoTitle="Reliability: When an AI Call Goes Wrong"
      description="How a Glitchtune voice agent hands calls to a person instead of guessing, how it is tested before launch, and how every call can be checked afterwards."
      kicker="Trust"
      updated="2026-12-10"
      intro="An agent that guesses loses customers. Ours are built to hand over, tested before launch, and leave a transcript of every call, so you can see what happened and why."
      sections={sections}
      related={[
        { href: '/security', label: 'Security and data handling' },
        { href: '/how-it-works', label: 'How an agent goes live' },
        { href: '/demo', label: 'Hear a hand-off in a scripted example' },
      ]}
      cta={{ heading: 'Test the hard calls first', text: 'Your free test agent should face the calls you worry about most. Tell us what they are.', label: 'Book an intro call' }}
      onCtaClick={onCtaClick}
    />
  );
}
