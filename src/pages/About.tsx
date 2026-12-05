import DocPage, { type DocSection } from '../components/DocPage';

const sections: DocSection[] = [
  {
    h: 'Who runs Glitchtune',
    p: [
      'Glitchtune was founded by Suriya, who runs it today and works on every engagement: the first consultation, the call flows, the test calls and the reviews after launch. Glitchtune is a small, founder-led company, so the person you talk to first is the person who builds your agent.',
      'Suriya also writes the Glitchtune [blog](/blog), including our [buyer’s guide to AI phone agents for small business](/blog/ai-phone-agent-for-small-business) and our piece on [what happens after a missed call](/blog/why-businesses-still-lose-customers-after-missed-calls).',
      'Write to Suriya directly at [303suriya@gmail.com](mailto:303suriya@gmail.com) or call [+1 (205) 964-1201](tel:+12059641201).',
    ],
  },
  {
    h: 'Why Glitchtune exists',
    p: [
      'Most businesses do not lose customers on the phone because they handle calls badly. They lose them because nobody is free to pick up: the dentist is with a patient, the plumber is on a job, the agent is at a viewing. The caller tries the next name on the list.',
      'An AI voice agent can pick up every call and finish the job on the spot: book the visit, take the details, call the lead back. Most owners have no time to build one, connect it to their systems and keep it accurate. Glitchtune exists to do that work for them. You can work out what unanswered calls cost your own business with our [missed call calculator](/tools/missed-call-calculator).',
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
    h: 'What done-for-you includes',
    list: [
      'Call mapping. We go through how your calls go today and write the call flows, questions and hand-off rules with you.',
      'Voice and wording. We choose a voice and write what the agent says in your business’s tone. You can [hear the voices](/#voice) first.',
      'Connections. Your calendar, CRM, helpdesk and phone numbers. Your numbers stay yours.',
      'Testing. We run test calls, awkward ones included, before a real caller reaches the agent.',
      'Running it. We read transcripts, fix mistakes and update the agent when your services, hours or prices change. Ongoing tuning is part of your [monthly plan](/pricing).',
    ],
  },
  {
    h: 'What the agent will not do',
    p: [
      'It will not give medical, legal, financial or insurance advice, take card numbers out loud without a secure method you have approved, or guess at an answer it does not have. Those calls go to your team with the conversation so far. The full list is on our [security page](/security).',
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

const ORG = { '@id': 'https://glitchtune.com/#organization' };
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'AboutPage', '@id': 'https://glitchtune.com/about', url: 'https://glitchtune.com/about', name: 'About Glitchtune', about: ORG, mainEntity: ORG },
    {
      '@type': 'Person',
      '@id': 'https://glitchtune.com/about#suriya',
      name: 'Suriya',
      jobTitle: 'Founder',
      url: 'https://glitchtune.com/about',
      worksFor: ORG,
      knowsAbout: ['AI voice agents', 'AI receptionists', 'Call automation'],
    },
  ],
};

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
      schema={schema}
    />
  );
}
