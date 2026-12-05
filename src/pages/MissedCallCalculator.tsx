import { useState } from 'react';
import SEOHead from '../components/SEOHead';
import { track } from '../lib/analytics';

interface Props {
  onCtaClick: () => void;
}

const URL = 'https://glitchtune.com/tools/missed-call-calculator';
const TITLE = 'Missed call cost calculator';
const DESCRIPTION =
  'Work out what unanswered calls cost your business each month and year, from your own missed calls, conversion rate and customer value. Free, no sign-up.';
const STARTER = 297;
const WEEKS_PER_MONTH = 52 / 12;

const EMBED = `<div id="glitchtune-missed-call-calculator"></div>
<script src="https://glitchtune.com/embed/missed-call-calculator.js" async></script>
<p>Missed call cost calculator by <a href="https://glitchtune.com/tools/missed-call-calculator">Glitchtune</a></p>`;

// Published figures for a sense of scale, with what each one does and does not show.
const sources = [
  {
    name: 'CallRail, "How missed calls are costing your business more than you think"',
    date: 'September 11, 2025',
    url: 'https://www.callrail.com/blog/missed-calls-costing-your-business',
    finding: 'On average, 28% of calls to businesses go unanswered.',
    caveat: 'Measured on CallRail’s own customers’ calls, not an independent sample of all businesses.',
  },
  {
    name: 'Moneypenny, small business call report',
    date: 'November 21, 2016',
    url: 'https://moneypenny.com/us/resources/news/small-business-call-report/',
    finding: '69% of callers who reached voicemail hung up without leaving a message.',
    caveat: 'A survey of 300 micro businesses plus call data from 10,000 businesses; an older study, commissioned by an answering service.',
  },
];

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const num = (n: number) => (n < 10 ? n.toFixed(1).replace(/\.0$/, '') : Math.round(n).toLocaleString('en-US'));

const fields = [
  {
    id: 'missed',
    label: 'Calls you miss in a week',
    hint: 'From your phone system’s missed-call log, or your best estimate.',
    min: 0,
    max: 500,
    step: 1,
    unit: '',
  },
  {
    id: 'rate',
    label: 'Missed callers who would have become customers',
    hint: 'Of every ten callers who reach you, how many book or buy? Use that share.',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  {
    id: 'value',
    label: 'What a new customer is worth to you',
    hint: 'Revenue from one customer: one job, or a year of visits if they come back.',
    min: 0,
    max: 100000,
    step: 10,
    unit: '$',
  },
] as const;
type Id = (typeof fields)[number]['id'];

const faqs: [string, string][] = [
  [
    'How many calls does a typical business miss?',
    'It varies a lot by business and by hour. CallRail reports that on average 28% of calls to businesses go unanswered. Your own phone system’s missed-call log is the figure to use here, ideally split into office hours and after hours.',
  ],
  [
    'What conversion rate should I use?',
    'Use the share of callers who book or buy when someone does answer. If three in ten callers become customers, enter 30%. Some missed callers would never have bought, which this number already allows for.',
  ],
  [
    'Does an AI agent win back all of these calls?',
    'No. An agent answers every call on the first ring, at any hour, so none goes to voicemail. Whether each caller becomes a customer still depends on your offer, your price and the caller. Treat the result as the size of the opportunity, not a promise.',
  ],
  [
    'Is this calculator free to use and share?',
    'Yes. There is no sign-up, nothing you type leaves your browser, and you are welcome to link to it or embed it in your own article with the code on this page.',
  ],
];

export default function MissedCallCalculator({ onCtaClick }: Props) {
  const [v, setV] = useState<Record<Id, number>>({
    missed: 15,
    rate: 30,
    value: 600,
  });
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMBED);
      setCopied(true);
      track('calculator_embed_copy', { tool: 'missed_call' });
    } catch {
      setCopied(false);
    }
  };
  const set = (id: Id, raw: string) => {
    const f = fields.find((x) => x.id === id)!;
    const n = Math.min(f.max, Math.max(f.min, Number(raw) || 0));
    setV((old) => ({ ...old, [id]: n }));
    if (!touched) {
      setTouched(true);
      track('calculator_use', { tool: 'missed_call' });
    }
  };

  const customersMonth = v.missed * WEEKS_PER_MONTH * (v.rate / 100);
  const lostMonth = customersMonth * v.value;
  const lostYear = lostMonth * 12;
  const breakEven = v.value > 0 ? Math.ceil(STARTER / v.value) : null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${URL}#app`,
    name: 'Missed call cost calculator',
    url: URL,
    description: DESCRIPTION,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    publisher: { '@id': 'https://glitchtune.com/#organization' },
  };

  const p = 'text-ink-2 text-base leading-[1.8]';
  const h2 = 'text-white text-2xl md:text-3xl mb-5';
  const a = 'text-amber underline underline-offset-4 decoration-amber/30 hover:text-[#ffd000]';

  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead
        title="Missed Call Cost Calculator | Glitchtune"
        description={DESCRIPTION}
        canonical={URL}
        ogTitle="Missed call cost calculator"
        page={{ mainEntity: { '@id': `${URL}#app` } }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header>
        <p className="text-amber text-xs font-medium uppercase tracking-wider mb-6">Free tool</p>
        <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl leading-[1.1] mb-6" data-d="">
          {TITLE}
        </h1>
        <p className="text-ink-2 text-lg md:text-xl leading-relaxed">
          Three numbers from your own business show what the calls that go to voicemail are worth. Nothing you type leaves this
          page.
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-6">
        <section aria-labelledby="mc-h">
          <h2 className={h2} id="mc-h" data-d="">
            Your numbers
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <form className="bg-night-1 border border-line p-6 md:p-8 space-y-7" onSubmit={(e) => e.preventDefault()}>
              {fields.map((f) => (
                <div key={f.id}>
                  <label htmlFor={`mc-${f.id}`} className="block text-white text-sm font-medium mb-1">
                    {f.label}
                  </label>
                  <p id={`mc-${f.id}-hint`} className="text-ink-3 text-xs leading-relaxed mb-3">
                    {f.hint}
                  </p>
                  <div className="flex items-center gap-2">
                    {f.unit === '$' && (
                      <span className="text-ink-2" aria-hidden="true">
                        $
                      </span>
                    )}
                    <input
                      id={`mc-${f.id}`}
                      type="number"
                      inputMode="numeric"
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      value={v[f.id]}
                      aria-describedby={`mc-${f.id}-hint`}
                      onChange={(e) => set(f.id, e.target.value)}
                      className="w-full min-h-11 bg-night-0 border border-line px-3 text-white text-lg tabular-nums focus:border-amber outline-none"
                    />
                    {f.unit === '%' && (
                      <span className="text-ink-2" aria-hidden="true">
                        %
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </form>

            <div className="border border-amber/40 p-6 md:p-8 flex flex-col" aria-live="polite">
              <p className="text-ink-3 text-xs uppercase tracking-wider mb-2">Lost to missed calls</p>
              <p className="text-white text-5xl md:text-6xl font-black tabular-nums mb-1">{usd(lostMonth)}</p>
              <p className="text-ink-2 text-sm mb-8">a month, or {usd(lostYear)} a year</p>
              <dl className="space-y-3 text-sm border-t border-line pt-6 mb-8">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-2">Missed calls a month</dt>
                  <dd className="text-white tabular-nums">{num(v.missed * WEEKS_PER_MONTH)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-2">Customers lost a month</dt>
                  <dd className="text-white tabular-nums">{num(customersMonth)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-2">Glitchtune Starter plan</dt>
                  <dd className="text-white tabular-nums">{usd(STARTER)} a month + {usd(997)} setup</dd>
                </div>
              </dl>
              <p className="text-ink-2 text-sm leading-relaxed mb-6">
                {breakEven === null
                  ? 'Enter what a customer is worth to see how many saved calls would cover the plan.'
                  : `Winning back ${breakEven} ${breakEven === 1 ? 'customer' : 'customers'} a month would cover the Starter plan's monthly fee.`}
              </p>
              <button
                type="button"
                onClick={onCtaClick}
                className="mt-auto self-start min-h-11 px-6 bg-amber text-night-0 font-semibold hover:bg-[#ffd000] transition-colors"
              >
                Get your free test agent
              </button>
            </div>
          </div>
        </section>

        <section className="mb-14 mt-14 scroll-mt-28" id="method">
          <h2 className={h2} data-d="">
            How the number is worked out
          </h2>
          <pre className="bg-night-1 border border-line p-5 mb-5 text-ink-2 text-sm leading-relaxed whitespace-pre-wrap font-mono">
            {`missed calls a month    = missed calls a week × 52 ÷ 12
customers lost a month  = missed calls a month × conversion rate
revenue lost a month    = customers lost a month × customer value
revenue lost a year     = revenue lost a month × 12`}
          </pre>
          <p className={`${p} mb-4`}>
            Worked example, with the numbers the calculator starts on: 15 missed calls a week is 65 a month. At a 30% conversion
            rate that is 19.5 customers lost a month, and at $600 a customer it is $11,700 a month, or $140,400 a year.
          </p>
          <p className={`${p} mb-4`}>
            Missed calls a week, times 52 weeks, divided by 12 months, gives your missed calls a month. Multiply by the share of
            callers who would have become customers, and you have the customers lost each month. Multiply that by what a customer
            is worth, and you have the revenue that went to voicemail. The yearly figure is twelve months of it.
          </p>
          <p className={p}>
            It is deliberately simple. It leaves out callers who try again later, and it also leaves out the longer cost: a caller
            who reaches a competitor may never try you again, and may tell others where they went.
          </p>
          <h3 className="text-white text-lg mt-8 mb-3">What it assumes</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li className={p}>
              A missed caller converts at the same rate as a caller you answer. Some missed callers were never going to buy, which
              your own conversion rate already allows for.
            </li>
            <li className={p}>A month is 52 ÷ 12 weeks, about 4.33, so short and long months even out over the year.</li>
            <li className={p}>
              Callers who try again and get through are not subtracted. If your log shows many repeat callers, count each person
              once.
            </li>
            <li className={p}>Customer value is revenue, not profit. Use your margin instead if you want the profit you lose.</li>
          </ul>
        </section>

        <section className="mb-14" aria-labelledby="mc-src">
          <h2 className={h2} id="mc-src" data-d="">
            Sources
          </h2>
          <p className={`${p} mb-4`}>
            The calculator uses only your numbers. These published figures give a sense of scale, with what each one does and does
            not show.
          </p>
          <ol className="list-decimal pl-6 space-y-4">
            {sources.map((src) => (
              <li className={p} key={src.url}>
                <a className={a} href={src.url} rel="noopener">
                  {src.name}
                </a>{' '}
                ({src.date}). {src.finding} <span className="text-ink-3">{src.caveat}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-14" aria-labelledby="mc-embed">
          <h2 className={h2} id="mc-embed" data-d="">
            Embed this calculator
          </h2>
          <p className={`${p} mb-4`}>
            Writing about missed calls, front desks or lead response? Paste this into your page and your readers get the same
            calculator. It sets no cookies, sends nothing anywhere and keeps the credit link to this page.
          </p>
          <label htmlFor="mc-embed-code" className="block text-white text-sm font-medium mb-2">
            Embed code
          </label>
          <textarea
            id="mc-embed-code"
            readOnly
            rows={4}
            value={EMBED}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full bg-night-1 border border-line p-4 text-ink-2 text-sm font-mono leading-relaxed mb-3"
          />
          <button
            type="button"
            onClick={copy}
            className="min-h-11 px-6 border border-line-2 text-white hover:border-amber transition-colors"
          >
            {copied ? 'Copied' : 'Copy the code'}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Embed code copied' : ''}
          </span>
        </section>

        <section className="mb-14">
          <h2 className={h2} data-d="">
            Where to find your own numbers
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li className={p}>
              Missed calls: most phone systems and carriers show missed and abandoned calls. Look at a normal week, and check how
              many came after closing time.
            </li>
            <li className={p}>Conversion rate: of the callers your team did speak to last month, how many booked or bought?</li>
            <li className={p}>
              Customer value: for a one-off job, use the average job value. For repeat customers such as patients or service
              clients, use what a customer spends with you in a typical year.
            </li>
          </ul>
        </section>

        <section className="mb-14">
          <h2 className={h2} data-d="">
            What to do with the result
          </h2>
          <p className={`${p} mb-4`}>
            If the monthly figure is larger than the cost of answering every call, the calls are worth answering, whether by
            hiring, by an answering service or by an AI agent. Our comparison of an{' '}
            <a className={a} href="/compare/ai-receptionist-vs-answering-service">
              AI receptionist and an answering service
            </a>{' '}
            sets out when each one fits, and our{' '}
            <a className={a} href="/blog/why-businesses-still-lose-customers-after-missed-calls">
              article on missed calls
            </a>{' '}
            covers what happens to callers who reach voicemail.
          </p>
          <p className={p}>
            Glitchtune plans start at $297 a month with 1,000 minutes included, plus a one-time $997 setup, and every plan is on the{' '}
            <a className={a} href="/pricing">
              pricing page
            </a>
            . Before you pay anything, we build a free test agent for your calls so you can hear it handle them.
          </p>
        </section>

        <section>
          <h2 className={h2} data-d="">
            Questions
          </h2>
          <div className="space-y-6">
            {faqs.map(([q, ans]) => (
              <div key={q}>
                <h3 className="text-white text-lg mb-2">{q}</h3>
                <p className={p}>{ans}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
