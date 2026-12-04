import DocPage, { type DocSection } from '../components/DocPage';

const sections: DocSection[] = [
  {
    h: 'What these terms cover',
    p: [
      'These terms cover your use of glitchtune.com, including the voice demo and the call with our agent. When a business hires Glitchtune to build and run a voice agent, a separate written agreement sets out that service, and it takes precedence over anything on this website.',
    ],
  },
  {
    h: 'Prices and descriptions',
    p: [
      'Prices on this site are in US dollars and can change. The price that applies to you is the one in your written quote or agreement. What an agent can do for you depends on your calls and on the systems it connects to, so our descriptions are general, and we confirm the details with you before you sign.',
    ],
  },
  {
    h: 'Booking a demo',
    p: ['Booking a demo or a consultation puts you under no obligation to buy anything.'],
  },
  {
    h: 'Using the voice demo and the agent call',
    p: ['Please use them lawfully and fairly. Do not use them to:'],
    list: [
      'imitate a real person or mislead anyone about who is speaking;',
      'harass, threaten or deceive anyone;',
      'generate content you have no right to use;',
      'overload, probe or try to get around the limits of the site or its services.',
    ],
  },
  {
    h: 'Our content',
    p: [
      'The text, design and audio on this site belong to Glitchtune or are used with permission. You are welcome to link to any page and to quote short passages with credit to Glitchtune and a link back.',
    ],
  },
  {
    h: 'Other websites',
    p: ['Links to other websites are there for your convenience. We do not control those sites and are not responsible for them.'],
  },
  {
    h: 'No guarantee',
    p: [
      'We work to keep this site accurate and available, but we provide it as it is, without guarantees. As far as the law allows, Glitchtune is not liable for indirect or consequential losses arising from your use of this website. Nothing here limits rights you have by law that cannot be limited.',
    ],
  },
  {
    h: 'Changes and contact',
    p: [
      'When we change these terms, we update the date at the top of this page. Questions: [303suriya@gmail.com](mailto:303suriya@gmail.com). How we handle your information is set out in our [privacy policy](/privacy).',
    ],
  },
];

export default function Terms() {
  return (
    <DocPage
      path="/terms"
      title="Website terms of use"
      seoTitle="Website Terms of Use"
      description="The terms for using glitchtune.com, its voice demo and the call with our agent, and how they relate to a written service agreement."
      kicker="Legal"
      updated="2026-12-04"
      intro="The terms for using this website. A business that hires us to run a voice agent signs a separate written agreement for that service."
      sections={sections}
    />
  );
}
