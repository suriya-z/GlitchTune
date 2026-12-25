import DocPage, { type DocSection } from '../components/DocPage';
import MissedCallCalc from '../components/MissedCallCalc';

// Vendor prices were read on 20 December 2026. Each figure is
// linked to the page it came from. Prices change often: before changing the price check date, read each page again and update
// every row. Glitchtune's own prices are the ones on /pricing: change them together.
const UPDATED = '2026-12-25';
const PATH = '/ai-receptionist-cost';
const URL = `https://glitchtune.com${PATH}`;
const TITLE = 'What an AI receptionist costs per month';
const DESCRIPTION =
  'Compare AI receptionist costs by call volume, setup and extra minutes. Glitchtune Starter costs $4,561 in year one at up to 1,000 minutes a month.';

export default function AIReceptionistCost({ onCtaClick }: { onCtaClick: () => void }) {
  const sections: DocSection[] = [
    {
      h: 'How much an AI receptionist costs per month',
      table: {
        caption: 'Published list prices in US dollars, read on 20 December 2026 from the vendors named further down this page.',
        head: ['Option', 'Monthly price', 'Setup', 'Who sets it up and keeps it working'],
        rows: [
          ['Self-serve AI receptionist app', '$29 to $500', 'Usually none', 'You do'],
          ['Managed AI receptionist (Glitchtune)', '$297 for 1,000 minutes', '$997 once', 'The provider does'],
          ['Human answering service', '$99 for 50 minutes up to $2,100 for 300 calls', 'Usually none', 'The service, from your instructions'],
          ['AI answering inside field-service software', '$99 for 100 conversations, or $2.75 a call', 'None', 'You do, inside software you already pay for'],
        ],
      },
      p: [
        'Start with a month of phone records. For example, 200 calls lasting four minutes consume 800 minutes. If 40 people call twice and everyone else calls once, that same month has 160 distinct callers. Ask each vendor to price those counts. What moves the real total is what counts as usage (minutes, calls or customers), what happens when you go over, and who does the setup. The sections below take each option in turn.',
        'Glitchtune sells one of the services on this page. Check every figure against the vendor’s own page before you decide: each one is linked.',
      ],
    },
    {
      h: 'Self-serve AI receptionist apps',
      p: ['You sign up, write the greeting and the answers, connect your calendar and forward your number. These are the lowest monthly prices, and they suit an owner with time to set the agent up and adjust it.'],
      table: {
        caption: 'Monthly billing, read from each vendor’s own pricing page on 20 December 2026.',
        head: ['Vendor', 'Smallest plan', 'Largest published plan', 'When you go over'],
        rows: [
          ['[Dialzara](https://dialzara.com/pricing)', '$29 for up to 60 minutes', '$349 for up to 1,000 minutes', '$0.35 to $0.48 a minute'],
          ['[Rosie](https://heyrosie.com/pricing)', '$49 for 250 minutes', '$299 for 2,000 minutes', 'Moved up to the next plan at its standard price'],
          ['[Smith.ai AI Receptionist](https://smith.ai/pricing/ai-receptionist)', '$50 for 25 calls', '$500 for 300 calls', '$2.17 to $3.00 a call'],
          ['[Goodcall](https://www.goodcall.com/pricing)', '$79 for 100 unique customers', '$299 for 2,000 unique customers', '$0.15 to $0.79 a customer'],
          ['[My AI Front Desk](https://www.myaifrontdesk.com/pricing)', '$99 for 200 minutes', 'One published plan', '$0.25 a minute'],
        ],
      },
      note: 'These vendors count usage differently: by the minute, the call or the unique customer. Convert each one to your own month before you compare them.',
    },
    {
      h: 'Managed AI receptionist services',
      p: [
        'A managed service builds the agent for you and keeps it accurate afterwards. You pay more than for an app, and you do not spend your own hours on call flows, connections and fixes.',
      ],
      table: {
        caption: 'Read on 20 December 2026. Glitchtune’s prices are its own published plans.',
        head: ['Service', 'Monthly price', 'Setup', 'Included'],
        rows: [
          ['[Glitchtune Starter](/pricing)', '$297', '$997 once, after a free test agent', '1,000 minutes, then $0.42 a minute'],
          ['[Glitchtune Growth](/pricing)', '$697', '$2,497 once', '4,000 minutes, then $0.28 a minute'],
          ['[Dialzara, Done for You](https://dialzara.com/pricing)', 'From $1,500', 'Not stated', 'Ask the vendor; the page calls this a starting price'],
        ],
      },
      list: [
        'Setup covers the call rules, calendar and phone connections, voice, testing and onboarding. For CRM sync and outbound calls, compare [Growth](/pricing#growth) with Starter.',
        'What the monthly plan pays for: your included minutes, hosting and ongoing tuning as your services, hours and prices change.',
        'You pay neither until you have run a [free test agent](/free-test-agent) on your own calls for a week.',
      ],
    },
    {
      h: 'Human answering services',
      p: ['A person answers with your greeting. This is the most expensive option per minute and the right one when callers need human judgement or patience.'],
      table: {
        caption: 'Monthly billing, read from each vendor’s own pricing page on 20 December 2026.',
        head: ['Vendor', 'Smallest plan', 'A larger plan', 'When you go over'],
        rows: [
          ['[PATLive](https://www.patlive.com/pricing/)', '$99 for 50 minutes', '$1,499 for 1,000 minutes', '$1.69 to $2.29 a minute'],
          ['[Ruby](https://www.ruby.com/plans-and-pricing/)', '$250 to $255 for 50 minutes', '$1,725 to $1,770 for 500 minutes', 'Rate not published'],
          ['[Smith.ai Virtual Receptionists](https://smith.ai/pricing/receptionists)', '$300 for 30 calls', '$2,100 for 300 calls', '$8.50 to $11.50 a call'],
        ],
      },
      note: 'Ruby’s pricing page showed slightly different prices on a wide screen and a narrow one when we read it, so both are given. More detail: [Ruby alternative](/alternatives/ruby-receptionists) and [Smith.ai alternative](/alternatives/smith-ai).',
    },
    {
      h: 'AI answering inside field-service software',
      p: [
        'If you already run your business on Jobber or ServiceTitan, each sells its own AI answering as an add-on. [Jobber’s Receptionist](https://www.getjobber.com/pricing/) is $99 a month for 100 conversations, then $0.79 a conversation, on top of a paid Jobber plan. [ServiceTitan’s AI Voice Agent](https://plg.servicetitan.com/va) is listed at $2.75 a call, on top of a ServiceTitan subscription whose price is not public.',
        'If the add-on does what you need, it is usually the simplest choice, because it already sits inside your job board. A separate service makes sense when you want someone else to build and tune the call handling, or when you need rules the add-on does not offer.',
      ],
    },
    {
      h: 'The costs that are not in the headline price',
      list: [
        'What counts as usage. PATLive bills live call time only. Ruby rounds each call up to the next minute and counts hold time and after-call work. Per-call plans charge the same for a ten-second call as a ten-minute one.',
        'Going over. Rates run from $0.25 a minute on an app to $11.50 a call on a human plan. Rosie has no overage rate: it moves you to the next plan at that plan’s price.',
        'Features charged per call. On Smith.ai’s human plans, appointment booking is $1.50 a call and text notifications are $0.50 a call.',
        'Payment and notice terms. Ruby adds 3% to card payments. Smith.ai asks for 30 days’ notice to cancel.',
        'Your own time. A self-serve app is cheap because you are the one who builds it, tests it and fixes it when a call goes wrong.',
        'Setup fees. Most apps charge none. Glitchtune charges $997 once on Starter, and says so on every page.',
      ],
      note: 'Sources: the pricing, FAQ and terms pages of [PATLive](https://www.patlive.com/pricing/), [Ruby](https://www.ruby.com/faqs/), [Rosie](https://heyrosie.com/pricing) and [Smith.ai](https://smith.ai/pricing/receptionists), read on 20 December 2026.',
    },
    {
      h: 'A first year at about 1,000 minutes a month',
      p: ['At 250 calls averaging four minutes, you use 1,000 minutes a month. The totals below assume that volume for twelve months with no overage. For a per-call alternative, see the [Smith.ai comparison](/alternatives/smith-ai).'],
      table: {
        head: ['Plan', 'Monthly', 'Setup', 'First year'],
        rows: [
          ['Rosie, Scale (self-serve app)', '$149', 'None', '$1,788'],
          ['Dialzara, Business Elite (self-serve app)', '$349', 'None', '$4,188'],
          ['Glitchtune, Starter (managed)', '$297', '$997', '$4,561'],
          ['PATLive, 1,000 minutes (human)', '$1,499', 'None', '$17,988'],
        ],
      },
      note: 'Starter totals $4,561 for year one at 1,000 minutes a month. At 1,200 minutes every month, add 200 × $0.42 × 12, or $1,008. That brings the first year to $5,569. Check your own [call volume](/pricing#calculator).',
    },
    {
      h: 'What your missed calls are worth',
      p: ['A price only means something next to what the calls are worth. Put in three numbers from your own business. Nothing you type leaves this page.'],
      after: (
        <div className="mt-6">
          <MissedCallCalc onCtaClick={onCtaClick} />
          <p className="text-ink-3 text-sm leading-relaxed mt-4">
            How the number is worked out, and what it assumes, is on the{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/tools/missed-call-calculator#method">
              missed call calculator page
            </a>
            .
          </p>
        </div>
      ),
    },
    {
      h: 'Is an AI receptionist worth it',
      p: [
        'It is worth it when the calls it saves are worth more than the plan. On Glitchtune’s Starter plan that is $297 a month: if one new customer is worth $300 to you, one extra booked call a month covers the monthly fee, and the setup fee is covered when that has happened about three more times.',
        'It is not worth it if your phone rings a few times a week, if nearly every call needs a person’s judgement, or if you have nothing to book into. In those cases a small human answering plan or plain voicemail with a prompt call back may serve you better. Our comparison of an [AI receptionist and an answering service](/compare/ai-receptionist-vs-answering-service) sets out when each one fits.',
      ],
    },
    {
      h: 'Which option fits which business',
      list: [
        'A self-serve app, if you have a few hours to set it up, are comfortable adjusting it yourself, and your calls are simple.',
        'A managed service, if you want the phone answered and the appointment booked without building or maintaining anything. See [our managed AI receptionist service](/ai-receptionist).',
        'A human answering service, if callers are often upset, calls are rarely routine, or your clients expect a person.',
        'Your software’s own add-on, if you already run on Jobber or ServiceTitan and it covers what you need.',
        'Building your own on a voice platform, if you have a developer and high volume. See [build it yourself or hire it done](/compare/build-vs-buy-ai-receptionist).',
      ],
    },
  ];

  // an article by a named author with a date: the page says who wrote it and when the prices were read
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${URL}#article`,
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: '2026-12-20',
    dateModified: UPDATED,
    author: { '@id': 'https://glitchtune.com/about#suriya' },
    publisher: { '@id': 'https://glitchtune.com/#organization' },
    mainEntityOfPage: { '@id': `${URL}#webpage` },
  };

  return (
    <DocPage
      path={PATH}
      title={TITLE}
      seoTitle="AI Receptionist Cost by Month and First Year"
      description={DESCRIPTION}
      kicker="Cost guide"
      updated={UPDATED}
      intro="An AI receptionist costs $29 to $500 a month as a self-serve app, and $297 a month plus a one-time $997 setup as a managed service from Glitchtune. A human answering service runs from $99 a month for 50 minutes to $2,100 for 300 calls. These are published prices, read on 20 December 2026."
      sections={sections}
      schema={article}
      page={{ mainEntity: { '@id': article['@id'] } }}
      related={[
        { href: '/pricing', label: 'Glitchtune plans and pricing' },
        { href: '/compare/ai-receptionist-vs-answering-service', label: 'AI receptionist vs answering service' },
        { href: '/blog/test-ai-receptionist-before-you-pay', label: 'How to test an AI receptionist before you pay' },
        { href: '/demo', label: 'Hear the agent' },
      ]}
      cta={{
        heading: 'See what it costs on your own calls',
        text: 'We build a free test agent and it takes your after-hours or overflow calls for one week. You read every transcript before you pay anything.',
        label: 'Get a free test agent',
      }}
      onCtaClick={onCtaClick}
    />
  );
}
