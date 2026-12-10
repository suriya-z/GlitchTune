import DocPage, { type DocSection } from '../components/DocPage';

// One place for every security and compliance statement the site makes. It says no more than the FAQ already
// does: change both together. It names no certification, because none is claimed.
const sections: DocSection[] = [
  {
    h: 'How call data is protected',
    list: [
      'Call recordings, transcripts and customer data are encrypted in transit and at rest.',
      'Access to them is limited to the people who run your agent.',
      'Recordings and transcripts are kept in isolated environments, with a retention period you choose.',
      'Your data is never used to train models for other customers.',
    ],
  },
  {
    h: 'Your number and your data',
    list: [
      'Your phone numbers stay yours. The agent answers on your existing numbers through number porting, SIP trunking or direct carrier integration.',
      'You choose how long recordings and transcripts are kept.',
      'Your call data is never used to train models for other customers.',
      'Callers in the EU or UK: deletion on request and data processing terms are agreed with you before launch.',
    ],
  },
  {
    h: 'What the agent will not do',
    list: [
      'Discuss an existing account, booking or claim before the caller passes the identity checks you define.',
      'Take card numbers or passwords out loud, unless you have approved a secure method for it.',
      'Give medical, legal, financial or insurance advice. Those questions go to your staff under rules you set.',
      'Guess. A question outside what it knows, or a caller who asks for a person, goes to your team with the conversation so far.',
    ],
  },
  {
    h: 'Healthcare and HIPAA',
    p: [
      'Whether a deployment meets HIPAA depends on how it is set up and on the agreements in place. For healthcare clients we review your requirements before anything goes live, including whether you need a Business Associate Agreement, and you decide with your own advisers what the setup must meet. Clinical questions always go to your staff.',
    ],
  },
  {
    h: 'Callers in the EU and UK',
    p: [
      'If you serve callers in the EU or UK, tell us during discovery. Before launch we go through where call data is stored, how long it is kept and how it is deleted on request, and agree data processing terms with you.',
    ],
  },
  {
    h: 'Recording and calling rules',
    p: [
      'Some US states require everyone on a call to agree to it being recorded, and automated outbound calls are covered by federal and state consent rules. The agent says what you approve at the start of a call, honours opt-out requests on the spot and only calls the lists and hours you confirm. Which rules apply to your business is for you to decide with your own counsel.',
    ],
  },
  {
    h: 'Ask for the documents',
    p: [
      'We share our security documentation on request, as part of any deal. Email [303suriya@gmail.com](mailto:303suriya@gmail.com) with your questions or your security questionnaire. How this website handles your own information is in our [privacy policy](/privacy).',
    ],
  },
];

export default function Security() {
  return (
    <DocPage
      path="/security"
      title="Security and data handling"
      seoTitle="Security and Data Handling"
      description="How Glitchtune protects call recordings and transcripts, what the voice agent will not do, and how HIPAA, GDPR and calling rules are handled."
      kicker="Trust"
      updated="2026-12-10"
      intro="How we protect the calls our agents handle, what an agent will never do on a call, and how we work through HIPAA, GDPR and calling rules with you."
      sections={sections}
      related={[
        { href: '/compliance', label: 'Calling and data rules by region' },
        { href: '/reliability', label: 'What happens when a call goes wrong' },
        { href: '/integrations', label: 'What the agent connects to' },
      ]}
    />
  );
}
