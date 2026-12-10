import DocPage, { type DocSection } from '../components/DocPage';

// The systems the agent connects to. The list is the one /faq already gives; the practice-software rows repeat
// the dental page (src/data/solutions.ts). Nothing is marked "certified" or "official partner": no such
// relationship is claimed. Status means how a connection is made, not a partnership.
const sections: DocSection[] = [
  {
    h: 'What the agent can do in your systems',
    p: [
      'The agent does more than talk. During the call it reads availability, writes bookings, logs notes and routes the call, so the work is done before the caller hangs up. If your system has an API, we can connect to it.',
    ],
    table: {
      head: ['Category', 'Systems we connect to', 'What the agent does there'],
      rows: [
        ['Calendars and scheduling', 'Calendly, Acuity, Google Calendar and other calendars with an API', 'Checks real-time availability, books, moves and cancels appointments, sends confirmations and reminders.'],
        ['CRMs', 'Salesforce, HubSpot, Zoho', 'Looks up the caller, creates or updates the contact, logs the call and the outcome, qualifies leads.'],
        ['Helpdesks', 'Zendesk, Freshdesk', 'Opens or updates a ticket with the conversation, so your team starts with context.'],
        ['Telephony', 'Twilio, Vonage, SIP trunks, major carriers', 'Answers on your existing numbers through porting, SIP trunking or direct carrier integration, and transfers calls to your team.'],
        ['Practice and EHR systems', 'Depends on the system: see the dental examples below', 'Reads open slots and books into your schedule where the system allows it.'],
        ['Payments', 'Payment processors with an approved secure method', 'Takes payments only through a secure method you have approved, never card numbers read out loud.'],
        ['Anything else with an API', 'Custom APIs and webhooks', 'Whatever the API allows: order status, stock, delivery slots, account lookups behind identity checks.'],
      ],
    },
  },
  {
    h: 'How we say a connection works',
    p: [
      'We only call a system connected once it works with your own account, schedule and permissions. Some systems publish an open API; some open up only through a partner program or approval; some do not allow outside software to write at all. We check which case you are in before we quote.',
    ],
    table: {
      head: ['Practice software', 'What connecting really takes'],
      rows: [
        ['Open Dental', 'Open Dental publishes an API for approved developers. Once your office turns on API access, the agent can read open slots and book appointments into your schedule.'],
        ['Dentrix', 'Henry Schein One opens Dentrix to outside software through its partner programs. What the agent can do depends on your edition and on approval, so we confirm it with you first.'],
        ['Eaglesoft', 'Patterson does not publish an open API for Eaglesoft. Whether the agent can write to your schedule depends on your version and how it is hosted.'],
      ],
    },
    note: 'If a direct connection is not possible, the agent takes the request with the caller’s preferred times, sends it to your team, and tells the caller you will confirm.',
  },
  {
    h: 'Before kickoff',
    list: [
      'Tell us every system the agent should read from or write to.',
      'We confirm, system by system, what the agent can do there before we quote.',
      'If a system cannot take bookings from outside software, we agree the fallback with you first.',
    ],
  },
];

export default function Integrations({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/integrations"
      title="What a Glitchtune agent connects to"
      seoTitle="Integrations: Calendars, CRMs, Phones"
      description="Glitchtune voice agents connect to calendars, CRMs, helpdesks, phone systems and practice software. See what each connection really takes."
      kicker="Integrations"
      updated="2026-12-10"
      intro="Calendars, CRMs, helpdesks, phone lines and practice software: the agent works inside the tools you already use, and we tell you plainly what each connection can and cannot do."
      sections={sections}
      related={[
        { href: '/solutions/dental', label: 'AI voice agents for dental practices' },
        { href: '/how-it-works', label: 'How an agent goes live' },
        { href: '/security', label: 'Security and data handling' },
      ]}
      cta={{ heading: 'Check your systems', text: 'Send us the list of tools your team uses. We will tell you what the agent can do in each one before you commit.', label: 'Talk to us' }}
      onCtaClick={onCtaClick}
    />
  );
}
