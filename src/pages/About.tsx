import DocPage, { type DocSection } from '../components/DocPage';

const sections: DocSection[] = [
  {
    h: 'Who runs Glitchtune',
    p: [
      'Glitchtune was founded by Suriya, who runs it today.',
      'Write to Suriya directly at [303suriya@gmail.com](mailto:303suriya@gmail.com) or call [+1 (205) 964-1201](tel:+12059641201).',
    ],
  },
  {
    h: 'What we do',
    p: [
      'Glitchtune builds and runs AI voice agents for businesses. An agent answers your phone line on the first ring, books and moves appointments, qualifies new enquiries, makes reminder and follow-up calls, and hands a call to your team with the conversation so far when a person is needed.',
      'It is a done-for-you service. We design the agent around your calls, connect it to the calendar, CRM or helpdesk you already use, test it and keep improving it. You do not need anyone technical on your side.',
    ],
  },
  {
    h: 'How we work',
    list: [
      'A free consultation about your phone line: which calls come in, which get missed and what each one is worth to you.',
      'A free proof-of-concept agent built for your calls, which you try on real calls before you commit.',
      'Two to four weeks from kickoff to live calls. An agent that only books appointments can go live in under a week.',
      'After launch we read the transcripts with you, fix what the agent got wrong and update it as your services and prices change.',
    ],
  },
  {
    h: 'What we hold ourselves to',
    list: [
      'Published prices. Every plan, setup fee and per-minute rate is on our [pricing page](/pricing).',
      'A person when it matters. You set the rules for when a call goes to your team, and the agent follows them.',
      'Honest fit. Our [buyer’s guide](/blog/ai-phone-agent-for-small-business) says when an AI phone agent is the wrong choice, and we will tell you if that is you.',
      'Careful handling of call data, set out on our [security page](/security).',
    ],
  },
  {
    h: 'Who we work with',
    p: [
      'Clinics and dental practices, home service companies, law firms, property agencies, restaurants, dealerships, insurers and support teams: any business where calls go unanswered while people are busy. See [every industry and use case](/solutions).',
    ],
  },
  {
    h: 'Talk to us',
    p: [
      'Email [303suriya@gmail.com](mailto:303suriya@gmail.com), call [+1 (205) 964-1201](tel:+12059641201), or [book a demo](/#booking). You can also [hear the voice](/#voice) before you talk to anyone.',
    ],
  },
];

export default function About() {
  return (
    <DocPage
      path="/about"
      title="About Glitchtune"
      seoTitle="About Glitchtune: Done-for-You AI Voice Agents"
      description="Glitchtune, founded by Suriya, builds and runs AI voice agents for businesses: how we work, what we hold ourselves to, who we work with and how to reach us."
      kicker="Company"
      updated="2026-12-04"
      intro="Founded by Suriya, Glitchtune builds and runs AI voice agents that answer and make calls for businesses, so no caller reaches voicemail and your team takes only the calls that need a person."
      sections={sections}
    />
  );
}
