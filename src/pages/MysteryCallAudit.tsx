import DocPage, { type DocSection } from '../components/DocPage';

// A free check of the prospect's own phone line, done only at the owner's request. The calls are short and
// harmless: no fake bookings, no recordings unless local rules allow and the owner agrees. Keep that promise.
const sections: DocSection[] = [
  {
    h: 'What we check',
    p: [
      'At your request, we call your business line five times at the moments calls are usually missed, and send you what happened. You find out what your callers find out, without guessing.',
    ],
    table: {
      head: ['When we call', 'What we note'],
      rows: [
        ['After closing time', 'Answered, voicemail, or no answer; whether the voicemail says when someone will call back.'],
        ['During your busiest hour', 'How many rings before an answer, or whether the call was missed.'],
        ['At lunchtime', 'Whether someone picks up, and how long the caller would wait.'],
        ['On a weekend', 'What a weekend caller hears, and whether there is any way to book.'],
        ['A second call after a missed one', 'Whether anyone called back, and how long it took.'],
      ],
    },
  },
  {
    h: 'How we keep it fair to your team',
    list: [
      'We only call a line its owner has asked us to check.',
      'Each call is short and asks a simple, real question, such as whether you are open tomorrow. We never book fake appointments or take up a slot.',
      'We do not record the calls. We note the outcome: answered or not, rings, wait, voicemail, callback.',
      'The report is about the line, not about a person. It is sent only to you.',
    ],
  },
  {
    h: 'What you get',
    list: [
      'A one-page summary of the five calls.',
      'What a caller would have done at each missed moment, and what that costs you, estimated with the [missed call calculator](/tools/missed-call-calculator) on your own numbers.',
      'Plain suggestions, whether or not they involve us: a better voicemail, a callback rule, or an agent for the hours you miss.',
    ],
  },
  {
    h: 'What it costs',
    p: ['Nothing, and there is no obligation to buy anything afterwards.'],
  },
];

export default function MysteryCallAudit({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <DocPage
      path="/mystery-call-audit"
      title="Free mystery-call check of your phone line"
      seoTitle="Free Mystery-Call Check of Your Phone Line"
      description="At your request, we call your business five times when calls are usually missed and send a one-page summary of what callers hear. Free and harmless."
      kicker="Free check"
      updated="2026-12-10"
      intro="Find out what callers hear when nobody picks up. At your request we call your line five times, at the moments calls are usually missed, and send you a one-page summary."
      sections={sections}
      related={[
        { href: '/tools/missed-call-calculator', label: 'Missed call calculator' },
        { href: '/blog/why-businesses-still-lose-customers-after-missed-calls', label: 'Why missed calls cost customers' },
        { href: '/use-cases/after-hours', label: 'After-hours answering' },
      ]}
      cta={{ heading: 'Ask for your free check', text: 'Send us the number to check and the hours you are open. Only the line’s owner can request it.', label: 'Request the check' }}
      onCtaClick={onCtaClick}
    />
  );
}
