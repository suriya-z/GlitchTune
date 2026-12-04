import DocPage, { type DocSection } from '../components/DocPage';

// What this site really collects, taken from the code: the two forms (Supabase tables consultation_bookings and
// leads), the voice demo and the live call (Cartesia, through Supabase functions), the Leadsy tag in index.html,
// Google Analytics when VITE_GA4_ID is set, and Netlify's hosting logs. Change this page when any of those change.
const sections: DocSection[] = [
  {
    h: 'Who we are',
    p: [
      'Glitchtune runs glitchtune.com and builds AI voice agents that answer and make phone calls for businesses. This policy covers this website: the forms, the voice demo, the call with our agent and the tools that measure visits.',
      'For any question about your information, email [303suriya@gmail.com](mailto:303suriya@gmail.com) or call [+1 (205) 964-1201](tel:+12059641201).',
    ],
  },
  {
    h: 'What we collect and why',
    list: [
      'Demo booking form: your name, email, phone number, business name and industry, what you tell us about your business, your monthly lead volume, the CRM you use, your goals, and the date, time and time zone you pick. We use it to prepare and hold the demo call and to follow up.',
      'Contact form: your name, email, company name, and if you give them, your phone number, company size, the kind of calls you have in mind and your message. We use it to reply.',
      'Voice demo: the text you type is sent to our speech provider to turn it into audio. Please do not type personal information into it.',
      'Call with our agent: when you start a call on the site, your browser asks for the microphone, and with your permission your voice is streamed to our voice provider for the length of the call so the agent can hear and answer you.',
      'Visit data: our host records standard request data such as IP address, browser and the pages requested. We also use a tag from Leadsy, which may identify the company or person behind a visit from data such as your IP address and cookies, so we can follow up on interest in our services. If we turn on Google Analytics, it records the pages you view and actions such as sending a form.',
    ],
  },
  {
    h: 'Calls and texts from us',
    p: [
      'When you send the demo booking form, you agree that we may call and text you, including with automated, pre-recorded or AI voice calls, about our services. You can stop this at any time by replying STOP to a text, asking during a call, or emailing us.',
    ],
  },
  {
    h: 'Who handles it for us',
    p: ['We use service providers to run the site, and they process your information on our behalf:'],
    list: [
      'Supabase stores what you send in our forms and runs the server functions behind the voice demo.',
      'Cartesia generates the demo voice and runs the voice agent you can call from the site.',
      'Netlify hosts the website.',
      'Leadsy identifies visits, as described above.',
      'Google, for Google Analytics, when it is turned on.',
    ],
  },
  {
    h: 'How long we keep it',
    p: [
      'We keep form submissions for as long as we need them to answer you and to follow up on a possible or actual business relationship. You can ask us to delete them at any time.',
    ],
  },
  {
    h: 'Your choices',
    p: [
      'Email us to see, correct or delete the information we hold about you, and we will answer within 30 days. Depending on where you live, for example in the EU, the UK or California, the law may give you further rights, and we will help you use them.',
      'You can block cookies and tags in your browser. The site still works without them, apart from the call with our agent, which needs the microphone.',
    ],
  },
  {
    h: 'Calls our agents handle for clients',
    p: [
      'When we run a voice agent for a business, the calls it answers and makes are handled on that business’s behalf, under our agreement with it. If you called a business that uses Glitchtune, ask that business about its own privacy policy.',
    ],
  },
  {
    h: 'Children',
    p: ['This website is for businesses and is not meant for children under 16. We do not knowingly collect their information.'],
  },
  {
    h: 'Changes',
    p: ['When we change this policy, we update the date at the top of this page.'],
  },
];

export default function Privacy() {
  return (
    <DocPage
      path="/privacy"
      title="Privacy policy"
      seoTitle="Privacy Policy"
      description="What Glitchtune collects through this website, from the demo booking form to the voice demo, why, who handles it, and how to have it deleted."
      kicker="Legal"
      updated="2026-12-04"
      intro="What this website collects, why we collect it, who handles it for us and how you can have it changed or deleted."
      sections={sections}
    />
  );
}
