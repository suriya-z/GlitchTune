import DocPage, { type DocSection } from '../components/DocPage';

// An example of the monthly review a managed agent gets. EVERY FIGURE HERE IS ILLUSTRATIVE and the page says so
// in the title, the intro and above each table. Never present these numbers as a client's results. Replace with a
// real, anonymised report only with the client's written permission.
const ILLUSTRATIVE = 'Illustrative figures for a fictional dental practice. Not a client’s data.';

const sections: DocSection[] = [
  {
    h: 'Calls this month',
    table: {
      caption: ILLUSTRATIVE,
      head: ['Measure', 'This month', 'Last month', 'What it means'],
      rows: [
        ['Calls answered', '1,240', '1,180', 'Every call reached the agent on the first ring.'],
        ['Handled by the agent from start to finish', '1,010 (81%)', '930 (79%)', 'Bookings, moves, cancellations, hours and directions.'],
        ['Handed to your team', '210 (17%)', '228 (19%)', 'Transferred with the conversation so far, under your rules.'],
        ['Ended early by the caller', '20 (2%)', '22 (2%)', 'Listened to one by one; see the review below.'],
        ['Minutes used', '3,620 of 4,000 included', '3,410', 'No overage this month.'],
      ],
    },
  },
  {
    h: 'What the agent did in your systems',
    table: {
      caption: ILLUSTRATIVE,
      head: ['Action', 'Count', 'Checked how'],
      rows: [
        ['Appointments booked', '412', 'Matched against the calendar and the transcripts.'],
        ['Appointments moved or cancelled', '186', 'Same check.'],
        ['Booking errors found', '3', 'Wrong appointment type twice, wrong day once. Fixed: see changes below.'],
        ['After-hours calls answered', '318', 'Calls that would have gone to voicemail.'],
      ],
    },
  },
  {
    h: 'Why calls went to a person',
    table: {
      caption: ILLUSTRATIVE,
      head: ['Reason', 'Calls', 'Change, if any'],
      rows: [
        ['Insurance or billing question', '84', 'None: these go to your team by your rule.'],
        ['Clinical question', '61', 'None: always goes to your staff.'],
        ['Caller asked for a person', '39', 'None.'],
        ['Agent did not know the answer', '26', 'Added answers for the 4 most common questions.'],
      ],
    },
  },
  {
    h: 'Changes made this month',
    list: [
      'Added the new hygienist’s schedule and the Saturday clinic.',
      'Fixed the appointment type for child cleanings, which caused two of the three booking errors.',
      'Added answers about the new parking entrance and the payment plan, the most common unknown questions.',
      'Shortened the greeting by four seconds after reviewing calls where callers spoke over it.',
    ],
  },
  {
    h: 'Calls reviewed by hand',
    p: [
      'Each month we listen to a sample of calls, including every call the caller ended early, and note anything the agent should have handled differently. This month: two callers hung up during the recording notice, and one asked for a dentist by a nickname the agent did not know. The nickname has been added.',
    ],
  },
  {
    h: 'Next month',
    list: ['Watch the effect of the shorter greeting on early hang-ups.', 'Plan the recall-reminder calls you asked about, and agree the rules before they start.'],
  },
];

export default function SampleReport({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/sample-report"
      title="Sample monthly report (illustrative)"
      seoTitle="Sample Monthly Report for a Managed AI Voice Agent"
      description="An illustrative example of the monthly review a managed Glitchtune voice agent gets: calls handled, hand-offs, booking checks, and the changes made."
      kicker="Managed service"
      updated="2026-12-10"
      intro="A managed agent is reviewed every month: what it handled, what it handed over and why, what went wrong, and what we changed. This example uses invented figures for a fictional dental practice, so you can see what the review covers."
      sections={sections}
      related={[
        { href: '/reliability', label: 'What happens when a call goes wrong' },
        { href: '/how-it-works', label: 'How an agent goes live' },
        { href: '/pricing', label: 'What the monthly plan covers' },
      ]}
      cta={{ heading: 'See what your report would track', text: 'We agree the measures with you before your agent goes live.', label: 'Book an intro call' }}
      onCtaClick={onCtaClick}
    />
  );
}
