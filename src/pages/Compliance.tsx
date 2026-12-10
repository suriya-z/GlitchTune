import DocPage, { type DocSection } from '../components/DocPage';

// Calling and data rules by region, for a business that serves callers in several countries. Plain-language
// summaries with links to the primary source; not legal advice. What Glitchtune does by default repeats
// /security: change both together. Review this page at least every quarter (rules change).
const sections: DocSection[] = [
  {
    h: 'What every deployment does by default',
    list: [
      'The agent says what you approve at the start of a call, such as that the caller is speaking with an automated agent and whether the call is recorded.',
      'It honours opt-out requests on the spot.',
      'Outbound calls go only to the lists and in the hours you confirm.',
      'Recordings and transcripts are encrypted and kept for a retention period you choose. Your data is never used to train models for other customers.',
      'Before launch, we go through where call data is stored and how it is deleted on request, and agree data processing terms with you where needed.',
    ],
    note: 'Which rules apply to your business, and how, is for you to decide with your own counsel. This page is a starting point, not legal advice.',
  },
  {
    h: 'United States',
    table: {
      head: ['Topic', 'What it means for a voice agent', 'Source'],
      rows: [
        ['AI voices and the TCPA', 'In February 2024 the FCC confirmed that AI-generated voices count as "artificial" under the Telephone Consumer Protection Act. Automated calls using them need the consent the TCPA already required.', '[FCC 24-17](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf)'],
        ['Recording consent', 'Some states require everyone on a call to agree to it being recorded. The greeting should cover it wherever you have callers.', '[RCFP state guide](https://reporterscommittee.org/introduction-to-reporters-recording-guide/)'],
        ['Healthcare (HIPAA)', 'A vendor that stores patient information for you is generally a business associate, which calls for a Business Associate Agreement. We review this with healthcare clients before anything goes live.', '[HHS](https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html)'],
      ],
    },
  },
  {
    h: 'European Union',
    table: {
      head: ['Topic', 'What it means for a voice agent', 'Source'],
      rows: [
        ['Telling callers it is AI', 'The EU AI Act (Article 50) requires AI systems that talk with people to be designed so people know they are interacting with an AI, unless it is obvious.', '[Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)'],
        ['Personal data (GDPR)', 'Call recordings and transcripts are personal data. You need a lawful basis, a data processing agreement with your vendor, and a way to delete data on request.', '[GDPR Article 28](https://gdpr-info.eu/art-28-gdpr/)'],
        ['Recording', 'Recording rules are set nationally and differ between member states. Tell callers at the start of the call.', 'Your national data protection authority'],
      ],
    },
  },
  {
    h: 'United Kingdom',
    table: {
      head: ['Topic', 'What it means for a voice agent', 'Source'],
      rows: [
        ['Personal data', 'UK GDPR and the Data Protection Act 2018 apply to recordings and transcripts, much as GDPR does in the EU.', '[ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)'],
        ['Marketing calls', 'PECR governs marketing calls. Automated marketing calls need the person’s prior consent, and live marketing calls must respect the Telephone Preference Service.', '[ICO guidance on PECR](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)'],
      ],
    },
  },
  {
    h: 'India',
    table: {
      head: ['Topic', 'What it means for a voice agent', 'Source'],
      rows: [
        ['Personal data (DPDP Act)', 'The Digital Personal Data Protection Act, 2023 requires notice and consent for processing personal data, with its rules being phased in. Callers should know what is recorded and why.', '[MeitY](https://www.meity.gov.in/data-protection-framework)'],
        ['Commercial calls (TRAI)', 'TRAI regulations govern commercial calls, including registration of promotional communication and respecting customers’ do-not-disturb preferences. Outbound campaigns need to follow them.', '[TRAI](https://www.trai.gov.in/)'],
      ],
    },
  },
  {
    h: 'United Arab Emirates',
    table: {
      head: ['Topic', 'What it means for a voice agent', 'Source'],
      rows: [
        ['Personal data', 'Federal Decree-Law No. 45 of 2021 on personal data protection applies to recordings and transcripts. Free zones such as DIFC and ADGM have their own data laws.', '[UAE government portal](https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws)'],
        ['Telemarketing', 'Marketing calls are regulated, including permitted calling hours and the use of registered numbers. Check the current rules before any outbound campaign.', 'Telecommunications regulator (TDRA)'],
      ],
    },
  },
  {
    h: 'Serving callers in more than one region',
    p: [
      'If you take calls from several countries, tell us during discovery which ones. The agent’s greeting, recording notice and outbound rules can differ by number or by caller, and data storage and deletion are agreed before launch. Your counsel decides what each region requires; we build the agent to follow it.',
    ],
  },
];

export default function Compliance({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/compliance"
      title="Calling and data rules for AI voice agents, by region"
      seoTitle="AI Voice Agent Compliance by Region"
      description="The rules that shape an AI voice agent in the US, EU, UK, India and UAE: AI disclosure, recording consent, data protection and telemarketing."
      kicker="Compliance"
      updated="2026-12-10"
      intro="An AI voice agent that serves callers in several countries meets several sets of rules. Here is what each region expects, with links to the primary sources, and what every Glitchtune deployment does by default."
      sections={sections}
      related={[
        { href: '/security', label: 'Security and data handling' },
        { href: '/reliability', label: 'What happens when a call goes wrong' },
        { href: '/languages', label: 'Languages' },
      ]}
      cta={{ heading: 'Tell us where your callers are', text: 'We will go through storage, recording notices and outbound rules for each region before launch.', label: 'Talk to us' }}
      onCtaClick={onCtaClick}
    />
  );
}
