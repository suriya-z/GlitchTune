import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import LongformToc from '../components/LongformToc';

interface Props {
  onCtaClick: () => void;
}

const URL = 'https://glitchtune.com/blog/ai-phone-agent-for-small-business';
const TITLE = 'AI Phone Agent for Small Business: A Buyer\u2019s Guide';
const DESCRIPTION = 'What an AI phone agent does for a small business, what it costs, what to check before you buy, and when it is not the right fit.';
const PUBLISHED = '2026-11-29';

const fits = [
  'Calls come in while you are with a customer, on a job or closed.',
  'Most calls are the same handful of requests: booking, moving a visit, hours, prices, directions.',
  'You already keep a calendar or customer list the agent can write to.',
  'Callers who reach voicemail tend to hang up and try someone else.',
];
const notFits = [
  'You get a few calls a week and can return them the same day.',
  'Most calls need judgement, negotiation or real empathy, not a set of steps.',
  'Your callers strongly expect a person and would hang up on any automated voice.',
  'You have no calendar or system the agent could book into, and no plan to set one up.',
];
const checks: [string, string][] = [
  ['Test it on your own calls first', 'A demo line shows the voice. Your own calls show whether it understands your services, your prices and your callers. Ask for a test agent built for your business before you pay.'],
  ['See how it hands off to a person', 'Ask what happens when a caller is upset, asks something unusual or simply asks for a human. The transfer should carry the conversation so far, so nobody repeats themselves.'],
  ['Check the connection to your systems', 'If the agent books appointments, it has to write into the calendar or software you already use. Ask to see it working with your own system, not a different one.'],
  ['Keep your phone number', 'You should not have to print a new number. Ask whether the agent works on your existing number, by forwarding or by moving the number over.'],
  ['Understand every line of the price', 'Most plans have three parts: a one-time setup fee, a monthly fee with included minutes, and a per-minute rate above that. Ask what happens in a busy month.'],
  ['Get the contract terms in writing', 'Ask how long you commit for, how you cancel and what happens to your number, recordings and transcripts when you leave.'],
  ['Ask about recordings and privacy', 'In some places everyone on a call has to agree to it being recorded. Ask how the agent tells callers, where recordings are stored and for how long.'],
  ['Ask who keeps it improving', 'Your services and prices change. Ask who updates the agent, how fast, and whether that is part of the monthly price.'],
];
const faqs: [string, string][] = [
  ['How much does an AI phone agent cost a small business?', 'Expect a one-time setup fee plus a monthly plan. At Glitchtune, Starter is $297 a month with 1,000 minutes included and a $997 setup fee, and extra minutes are $0.42 each.'],
  ['Will callers know they are talking to an AI?', 'They may, and you can tell them at the start of the call. What matters more is that the agent answers straight away, gets the booking right and hands over to a person when asked.'],
  ['How long does it take to set up?', 'At Glitchtune, most agents are live two to four weeks after kickoff. An agent that only books appointments can go live in under a week.'],
  ['Can it replace my receptionist?', 'It can take the repetitive calls off their plate: bookings, reschedules, hours and directions. Many small businesses keep a person for the calls that need judgement and let the agent cover the rest, plus nights and weekends.'],
];

const toc = [
  ['what-it-does', 'What an AI phone agent does'],
  ['worth-it', 'Is it worth it for your business?'],
  ['cost', 'What it costs'],
  ['checks', 'Eight things to check before you buy'],
  ['roll-out', 'How to roll it out'],
  ['faq', 'Frequently asked questions'],
] as const;

const p = 'text-ink-2 text-base leading-[1.8]';
const h2 = 'text-white text-2xl md:text-3xl mb-6';
const a = 'text-amber hover:text-[#ffd000] transition-colors underline underline-offset-4 decoration-amber/30';

export default function BlogSmallBusinessGuide({ onCtaClick }: Props) {
  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead title={`${TITLE} | Glitchtune`} description={DESCRIPTION} canonical={URL} page={{ mainEntity: { '@id': `${URL}#article` } }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://glitchtune.com/blog' },
            { '@type': 'ListItem', position: 3, name: TITLE, item: URL },
          ],
        }) }}
      />

      <article className="lf">
        <Link reloadDocument
          to="/blog"
          className="inline-flex items-center gap-2 min-h-11 text-ink-2 hover:text-white transition-colors text-sm mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to the blog
        </Link>

        <header className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-amber text-xs font-medium uppercase tracking-wider">Buyer's guide</span>
            <span className="text-moon-dim text-xs">|</span>
            <time className="text-ink-3 text-xs" dateTime={PUBLISHED}>November 29, 2026</time>
            <span className="text-moon-dim text-xs">|</span>
            <span className="text-ink-3 text-xs">
              By <a className="underline underline-offset-2 hover:text-white" href="/about">Suriya</a>, founder
            </span>
          </div>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] mb-6" data-d="">
            {TITLE}
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed">
            What an AI phone agent can do for a small business, what it really costs, the questions to ask before you sign, and the cases where you should not buy one.
          </p>
        </header>

        <LongformToc items={toc} label="In this article" />

        <div className="prose-custom lf__body">
          <section className="mb-16">
            <h2 id="what-it-does" className={h2} data-d="">What an AI phone agent does</h2>
            <p className={`${p} mb-4`}>
              An AI phone agent answers your business line in a natural voice. It works out what the caller wants and handles the routine part: booking or moving an appointment, answering questions about hours, prices and location, taking a message or qualifying a new enquiry.
            </p>
            <p className={`${p} mb-4`}>
              A good one writes the result into the tools you already use, such as your calendar or customer list, while the caller is still on the line. When a call needs a person, it transfers the caller with a summary of the conversation so far.
            </p>
            <p className={p}>
              What it does not do is make judgement calls for you. Refunds, complaints, pricing exceptions and anything sensitive should follow rules you set, and usually end with a person.
            </p>
          </section>

          <section className="mb-16">
            <h2 id="worth-it" className={h2} data-d="">Is it worth it for your business?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-night-1 border border-line p-5">
                <p className="text-white text-sm font-medium mb-4">Likely a good fit if</p>
                <ul className="space-y-3">
                  {fits.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-ink-2 text-sm leading-relaxed">
                      <Check className="w-4 h-4 text-amber mt-0.5 shrink-0" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-night-1 border border-line p-5">
                <p className="text-white text-sm font-medium mb-4">Probably not worth it yet if</p>
                <ul className="space-y-3">
                  {notFits.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-ink-2 text-sm leading-relaxed">
                      <X className="w-4 h-4 text-ink-3 mt-0.5 shrink-0" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className={`${p} mt-6`}>
              If you are in the second column, a voicemail that sends you a text, or a{' '}
              <Link reloadDocument to="/compare/ai-receptionist-vs-answering-service" className={a}>human answering service</Link>, may serve you better for now.
            </p>
          </section>

          <section className="mb-16">
            <h2 id="cost" className={h2} data-d="">What it costs</h2>
            <p className={`${p} mb-4`}>
              Prices are usually made of three parts: a one-time setup fee for building and testing the agent, a monthly fee that includes a number of call minutes, and a per-minute rate for anything above that.
            </p>
            <p className={`${p} mb-4`}>
              As an example, Glitchtune's Starter plan is $297 a month with 1,000 minutes included, $0.42 for each extra minute and a $997 setup fee. If your calls average three minutes, 1,000 minutes covers roughly 330 calls a month. Growth and Scale plans include more minutes at a lower rate per extra minute; all of them are on the{' '}
              <Link reloadDocument to="/pricing" className={a}>pricing page</Link>.
            </p>
            <p className={p}>
              To judge the price, compare it with what you do today: the hours someone spends answering the phone, what an answering service charges you, or what a missed booking is worth to you. Use your own numbers, not a vendor's.
            </p>
          </section>

          <section className="mb-16">
            <h2 id="checks" className={h2} data-d="">Eight things to check before you buy</h2>
            <ol className="space-y-6">
              {checks.map(([title, text], i) => (
                <li key={title} className="flex gap-5 border-b border-line pb-6">
                  <span className="text-amber text-sm font-medium tabular-nums shrink-0" aria-hidden="true">{`0${i + 1}`}</span>
                  <div>
                    <h3 className="text-white text-base font-medium mb-2">{title}</h3>
                    <p className="text-ink-2 text-sm leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mb-16">
            <h2 id="roll-out" className={h2} data-d="">How to roll it out</h2>
            <p className={`${p} mb-4`}>
              Start small. Pick one kind of call, such as bookings or after-hours calls, and let the agent take only those. Read the transcripts in the first weeks and correct anything it gets wrong.
            </p>
            <p className={p}>
              Once it handles that kind of call well, add the next. Keep a clear way for callers to reach a person throughout. A slower rollout costs you little and catches problems before your customers do.
            </p>
            <p className={`${p} mt-4`}>
              For the full test plan, with the 12 calls to make and how to work out the real monthly cost, see{' '}
              <Link reloadDocument to="/blog/test-ai-receptionist-before-you-pay" className={a}>how to test an AI receptionist on real calls before you pay</Link>.
            </p>
          </section>

          <section className="mb-16">
            <h2 id="faq" className={`${h2} mb-8`} data-d="">Frequently asked questions</h2>
            <div className="space-y-6">
              {faqs.map(([q, ans]) => (
                <div key={q} className="border-b border-line pb-6">
                  <h3 className="text-white text-base font-medium mb-2">{q}</h3>
                  <p className="text-ink-2 text-sm leading-relaxed">{ans}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-night-1 border border-line rounded-none p-8 md:p-12 text-center">
            <p className="text-ink-2 text-sm uppercase tracking-wider mb-4">Check number one, done for you</p>
            <h2 className="text-white text-2xl md:text-3xl mb-4" data-d="">
              Test a free agent on your own calls
            </h2>
            <p className="text-ink-2 text-sm mb-8 max-w-md mx-auto">
              After a free consultation we build a test agent for your business. You try it on real calls before you pay for setup or a plan.
            </p>
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 min-h-11 bg-amber hover:bg-[#ffd000] text-black font-semibold px-8 py-3.5 rounded-full transition-all hover:scale-105"
            >
              Book a free consultation
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              '@id': `${URL}#article`,
              headline: TITLE,
              description: DESCRIPTION,
              author: { '@type': 'Person', '@id': 'https://glitchtune.com/about#suriya', name: 'Suriya', jobTitle: 'Founder', url: 'https://glitchtune.com/about' },
              publisher: { '@type': 'Organization', '@id': 'https://glitchtune.com/#organization', name: 'Glitchtune', logo: { '@type': 'ImageObject', url: 'https://glitchtune.com/apple-touch-icon.png', width: 180, height: 180 } },
              datePublished: PUBLISHED,
              dateModified: '2026-12-06',
              inLanguage: 'en',
              mainEntityOfPage: { '@id': `${URL}#webpage` },
              image: 'https://glitchtune.com/og.png',
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })),
            }),
          }}
        />
      </article>
    </div>
  );
}
