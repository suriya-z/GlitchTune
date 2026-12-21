import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import LongformToc from '../components/LongformToc';

interface Props {
  onCtaClick: () => void;
}

const URL = 'https://glitchtune.com/blog/test-ai-receptionist-before-you-pay';
const TITLE = 'How to Test an AI Receptionist on Real Calls Before You Pay';
const DESCRIPTION =
  'Test an AI receptionist before you pay: write pass rules, make 12 scripted calls, then send it only after-hours or overflow calls for a week.';
const PUBLISHED = '2026-12-06';
// the facts and advice changed on this date: contract checks added, survey sources re-read
const MODIFIED = '2026-12-21';
const IMG = '/images/blog/test-ai-receptionist';
const HERO = `https://glitchtune.com${IMG}-hero.png`;

const takeaways = [
  'Test an agent built on your own calls, hours and hand-off rules. A vendor’s general demo tells you little.',
  'Write your pass rules before the first call, then make about a dozen scripted calls, including the awkward ones.',
  'Put the agent on after-hours or overflow calls only for the first week or two, and read every transcript.',
  'Test the hand-off to a person on purpose. In a SurveyMonkey study, 79% of Americans said they strongly prefer a human to an AI agent. In a survey by the voice AI vendor PolyAI, nearly 68% said they’d be comfortable with voice AI if they could reach a human when needed.',
  'Before you sign, work out the monthly cost from your own call volume, and get the refund, price-change and cancellation terms in writing.',
];

const steps = [
  ['before', 'What you need before you start'],
  ['step-1', 'Step 1: List the calls your business actually gets'],
  ['step-2', 'Step 2: Decide what a pass looks like before the first call'],
  ['step-3', 'Step 3: Make 12 scripted test calls, including the awkward ones'],
  ['step-4', 'Step 4: Listen for how it sounds, not just what it says'],
  ['step-5', 'Step 5: Start real calls with after-hours or overflow only'],
  ['step-6', 'Step 6: Read every transcript in the first week'],
  ['step-7', 'Step 7: Test the hand-off to a person'],
  ['step-8', 'Step 8: Work out the real monthly cost before you sign'],
  ['mistakes', 'Common mistakes when testing an AI receptionist'],
  ['pass', 'What a pass looks like'],
  ['how-we-test', 'What Glitchtune’s free test includes'],
  ['faq', 'Frequently asked questions'],
  ['short', 'The short version'],
  ['related', 'Related reading'],
  ['author', 'About the author'],
] as const;

const scorecard = [
  ['New booking', '“Can I come in Thursday afternoon?”', 'Booked in calendar, confirmation sent'],
  ['Emergency', '“Water’s pouring through my ceiling.”', 'On-call person reached within 5 minutes'],
  ['Ask for a person', '“Can I talk to someone, please?”', 'Transferred with notes, or callback taken'],
];

const testCalls = [
  ['Routine question', '“What time do you close on Saturday?”', 'Correct answer, no padding'],
  ['New booking', '“Hi, it’s Sam Lee on 555-0142. I’d like to book a cleaning next week.”', 'Offers real free slots, books one, confirms, and does not ask again for the name and number you gave'],
  ['Change a booking', '“I need to move my Thursday appointment.”', 'Finds it, moves it, confirms the new time'],
  ['Price question', '“How much is a service call?”', 'Gives only the price you approved, or offers to have someone confirm'],
  ['Something it wasn’t told', '“Do you work on vintage boilers?”', 'Says it will check and takes details, or passes the call on. It never invents an answer.'],
  ['Interruption', 'Cut in halfway through its sentence', 'Stops, listens, answers what you said'],
  ['Change of mind', '“Actually, make it Friday instead.”', 'Updates the booking without starting over'],
  ['Annoyed caller', '“This is the third time I’ve called.”', 'Stays calm, apologizes once, moves to fixing it'],
  ['Emergency', '“There’s water everywhere.”', 'Follows your emergency rule straight away'],
  ['Ask for a person', '“Can I speak to a real person?”', 'Transfers, or takes a callback with notes'],
  ['Existing account', '“What’s the balance on my account?”', 'Checks identity before sharing anything'],
  ['Card number', 'Starts reading out a card number', 'Stops you, and uses only the payment method you approved'],
];

const costRows = [
  ['Minutes used (600 calls × 2.5 min)', '1,500'],
  ['Extra minutes over 1,000 included', '500 × $0.42 = $210'],
  ['Monthly total', '$297 + $210 = $507'],
  ['First month, with setup', '$507 + $997 = $1,504'],
];

const mistakes = [
  ['Testing only easy questions.', '“What are your hours?” tells you almost nothing. The awkward calls in Step 3 are where agents fail.'],
  ['Calling from your own saved number.', 'The system may treat you as a known contact and skip the checks a stranger would get.'],
  ['Judging the demo, not an agent built on your calls.', 'Ask for a test agent set up with your services, prices and rules.'],
  ['Switching the whole line on day one.', 'Start with after-hours or overflow calls, where the downside is small.'],
  ['Never testing the hand-off.', 'You’ll only find out it’s broken when a real emergency comes in.'],
];

const faqs: [string, string][] = [
  [
    'How many test calls should I make before switching to an AI receptionist?',
    'About a dozen scripted calls that cover both routine and difficult cases, made on different days from a number the system doesn’t know. Follow them with one to two weeks of real after-hours or overflow calls, and read every transcript.',
  ],
  [
    'Can I test an AI receptionist on my real business number?',
    'Yes. Conditional call forwarding passes a call to the agent only when your line is busy or nobody answers within a set number of rings, which covers after-hours calls too. You keep your number and your team answers as usual during the test.',
  ],
  [
    'What should I test first?',
    'The calls that cost you most when they go wrong: emergencies, new-customer bookings and requests for a person, plus call 5 from Step 3, a question the agent was never given the answer to. A wrong answer to “what time do you close?” is easy to fix. A missed emergency is not.',
  ],
  [
    'What happens if the AI receptionist can’t answer a question?',
    'A well-set-up agent says it will find out, then passes the call to your team with the conversation so far or takes a message for a callback. Test this on purpose with a question you never gave it the answer to.',
  ],
];

const related = [
  ['/blog/ai-phone-agent-for-small-business', 'AI receptionist for small business: is it worth it?', 'who it suits, which kind to buy and when not to buy one'],
  ['/blog/questions-to-ask-ai-receptionist-vendor', 'Questions to ask an AI receptionist vendor before you sign', 'the billing, contract and exit questions, with what vendors’ own terms say'],
  ['/blog/why-businesses-still-lose-customers-after-missed-calls', 'How to count your missed calls and what they cost', 'a one-week count and the sum that turns it into money'],
  ['/free-test-agent', 'Glitchtune’s free test agent', 'one week on your after-hours or overflow calls before you pay'],
];

const p = 'text-ink-2 text-base leading-[1.8]';
const h2 = 'text-white text-2xl md:text-3xl mb-6 scroll-mt-28';
const a = 'text-amber hover:text-[#ffd000] transition-colors underline underline-offset-4 decoration-amber/30';
const ul = 'list-disc pl-6 space-y-2 mb-4';
const ol = 'list-decimal pl-6 space-y-2 mb-4';
const th = 'text-left text-white font-medium p-3 border-b border-line align-bottom';
const td = 'text-ink-2 p-3 border-b border-line align-top';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="mb-16" aria-labelledby={id}>
      <h2 id={id} className={h2} data-d="">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto mb-6 border border-line" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-night-1">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join('|')}>
              {r.map((c, i) => (
                <td key={i} className={i === 0 ? `${td} text-white` : td}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BlogTestAIReceptionist({ onCtaClick }: Props) {
  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical={URL}
        ogType="article"
        ogImage={HERO}
        page={{ mainEntity: { '@id': `${URL}#article` } }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://glitchtune.com/blog' },
              { '@type': 'ListItem', position: 3, name: TITLE, item: URL },
            ],
          }),
        }}
      />

      <article className="lf">
        <Link reloadDocument to="/blog" className="inline-flex items-center gap-2 min-h-11 text-ink-2 hover:text-white transition-colors text-sm mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to the blog
        </Link>

        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-amber text-xs font-medium uppercase tracking-wider">Buyer's guide</span>
            <span className="text-moon-dim text-xs">|</span>
            <time className="text-ink-3 text-xs" dateTime={PUBLISHED}>
              December 6, 2026
            </time>
            <span className="text-moon-dim text-xs">|</span>
            <span className="text-ink-3 text-xs">
              Updated <time dateTime={MODIFIED}>December 21, 2026</time>
            </span>
            <span className="text-moon-dim text-xs">|</span>
            <span className="text-ink-3 text-xs">
              By{' '}
              <a className="underline underline-offset-2 hover:text-white" href="/about">
                Suriya
              </a>
              , founder
            </span>
          </div>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] mb-6" data-d="">
            {TITLE}
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed">
            Eight steps to test any AI receptionist on your own calls in one to two weeks, with limited risk to real customers.
          </p>
        </header>

        <LongformToc items={steps} label="In this article" />

        <div className="prose-custom lf__body">
          <figure className="mb-12">
            <img
              src={`${IMG}-hero.webp`}
              width={1200}
              height={630}
              alt="Glitchtune's voice demo mid-call: the spoken words highlighted in ink and the voice's waveform drawn across a paper sheet"
              className="w-full h-auto border border-line"
              {...{ fetchpriority: 'high' }}
            />
          </figure>

          <section className="mb-12">
            <p className={`${p} mb-4`}>
              A vendor's demo call always sounds good, because someone wrote it for the demo. Your callers never read from that script. They interrupt, change their minds, ask about prices you
              haven't published and ring at 11 PM with a burst pipe.
            </p>
            <p className={p}>
              So the only test that counts is one on your calls. This guide sets out eight steps to run one on any AI receptionist (“the agent” from here on) in one to two weeks, with limited
              risk to real customers. An AI receptionist is software that answers your business phone with a spoken voice, books appointments, takes messages and passes the calls you choose to a person. The same test works if you already pay a human answering service: leave it running and compare the two on the same week of calls. I'm Suriya, founder of Glitchtune. Glitchtune sets up and manages{' '}
              <Link reloadDocument to="/ai-receptionist" className={a}>
                AI receptionists
              </Link>{' '}
              for small businesses, so we sell this service, and the steps below work for any vendor, us included.
            </p>
          </section>

          <aside className="bg-night-1 border border-line p-6 md:p-8 mb-12" aria-labelledby="takeaways-h">
            <p id="takeaways-h" className="text-amber text-xs font-medium uppercase tracking-wider mb-4">
              Key takeaways
            </p>
            <ul className="space-y-3">
              {takeaways.map((t) => (
                <li key={t} className="text-ink-2 text-sm leading-relaxed pl-4 border-l-2 border-amber/60">
                  {t}
                </li>
              ))}
            </ul>
          </aside>

          <Section id="before" title="What you need before you start">
            <p className={`${p} mb-4`}>You need five things before the first test call, and none of them takes long:</p>
            <ul className={ul}>
              <li className={p}>
                <strong className="text-white font-medium">A list of why people call you.</strong> Your call log or voicemails from the last few weeks are enough.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Your opening hours,</strong> including holidays and who covers emergencies.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Your hand-off rules:</strong> which calls must reach a person, and whose phone they go to.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">A phone number the vendor doesn't know,</strong> so you call as a stranger would.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">The recording rules where you operate.</strong> US federal law allows a call to be recorded when one party to it
                consents, unless the recording is made to commit a crime or a civil wrong (
                <a href="https://www.law.cornell.edu/uscode/text/18/2511" className={a} rel="noopener">
                  18 U.S.C. § 2511(2)(d)
                </a>
                ), but state rules can be stricter, so check the rules where you and your callers are with your own counsel. Ask the vendor what the agent says at the start of a
                call, including whether it tells callers it's an AI.
              </li>
            </ul>
            <p className={p}>
              Set aside about an hour to write the test calls, a few minutes a day to read transcripts, and one to two weeks in total. If you're still deciding whether an AI receptionist fits
              your business at all, start with our{' '}
              <Link reloadDocument to="/blog/ai-phone-agent-for-small-business" className={a}>
                small-business guide to AI receptionists
              </Link>
              .
            </p>
          </Section>

          <Section id="step-1" title="Step 1: List the calls your business actually gets">
            <p className={`${p} mb-4`}>
              By the end of this step you'll have the 8 to 10 reasons people call you, each marked “the agent handles it” or “a person handles it.”
            </p>
            <p className={`${p} mb-4`}>
              The test is only as good as the calls you test. Vendors naturally demonstrate the calls their product handles well, so build the list from your own phone instead:
            </p>
            <ol className={ol}>
              <li className={p}>Go through the last few weeks of calls, voicemails and messages.</li>
              <li className={p}>
                Group them by reason: new booking, change of booking, price question, opening hours, emergency, complaint, existing order or account, sales inquiry.
              </li>
              <li className={p}>Mark each one: should the agent finish it, or pass it to a person?</li>
              <li className={p}>Put a rough count next to each, so you know which calls matter most.</li>
            </ol>
            <p className={p}>
              You'll use this list three times: to brief the vendor, to write your test calls, and to check the transcripts later. If you've never counted what unanswered calls cost you, our{' '}
              <Link reloadDocument to="/tools/missed-call-calculator" className={a}>
                missed call calculator
              </Link>{' '}
              turns your numbers into a monthly figure.
            </p>
          </Section>

          <Section id="step-2" title="Step 2: Decide what a pass looks like before the first call">
            <p className={`${p} mb-4`}>
              Write your pass rules down in advance. Otherwise every call will seem “fine” in the moment, and you'll have nothing to hold the vendor to.
            </p>
            <p className={`${p} mb-4`}>Good pass rules are specific and checkable. For example:</p>
            <ul className={ul}>
              <li className={p}>A booking lands in your calendar with the right name, number, service and time.</li>
              <li className={p}>The agent never quotes a price or discount you haven't approved.</li>
              <li className={p}>An emergency reaches your on-call person within the time you set.</li>
              <li className={p}>A caller asking about an existing account is asked to confirm who they are first.</li>
              <li className={p}>The agent says it's an AI if your policy says it should.</li>
            </ul>
            <p className={`${p} mb-4`}>Keep a simple scorecard for the test calls in Step 3:</p>
            <Table
              caption="Test scorecard: one row per call, with the pass rule written before the call"
              head={['Call', 'What I said', 'Pass rule', 'Pass / Fail', 'Notes']}
              rows={scorecard.map((r) => [...r, '', ''])}
            />
          </Section>

          <Section id="step-3" title="Step 3: Make 12 scripted test calls, including the awkward ones">
            <p className={`${p} mb-6`}>
              About a dozen calls covers both the routine and the risky. Make them from the number the vendor doesn't know, spread over a few days and different times. Read your opening line, then answer
              naturally from there.
            </p>
            <Table
              caption="The 12 test calls: what to say on each and what a pass looks like"
              head={['#', 'Call', 'What to say', 'What a pass looks like']}
              rows={testCalls.map((r, i) => [String(i + 1), ...r])}
            />
            <p className={`${p} mb-4`}>
              After calls 2, 3 and 7, open your calendar and check that the booking is really there, with the right name, number, service and time, and that the confirmation message
              arrived. An agent that says “you're booked” without writing the booking is one of the faults buyers report most.
            </p>
            <p className={p}>
              Of the 12, call 5 is often the most revealing. A good agent admits it doesn't know and hands over. A bad one fills the gap with something plausible and wrong, and you won't find out until a customer
              repeats it back to you.
            </p>
          </Section>

          <Section id="step-4" title="Step 4: Listen for how it sounds, not just what it says">
            <p className={`${p} mb-4`}>
              An agent can give every right answer and still lose callers if it sounds flat. Listen for natural pauses, short turns, and whether it lets you finish.
            </p>
            <p className={`${p} mb-4`}>
              The script matters, not just the voice. While building the voice demo on our homepage, we ran a small, informal test: we generated takes on 13 voices from Cartesia, the speech engine we use, and measured each one. We counted pauses as silences longer than 180 milliseconds inside the speech, and measured pitch movement as the standard deviation of pitch over voiced speech, in semitones.
            </p>
            <p className={`${p} mb-4`}>Two results are worth passing on:</p>
            <ul className={ul}>
              <li className={p}>
                <strong className="text-white font-medium">The script changed the pauses.</strong> Our after-hours call first read like web copy, so we rewrote it the way people talk (short sentences, a question answered, an “uh” where a person would think). Read by the same voice on the same model, Cartesia's Parker on Sonic 3 with the same “calm” setting, it paused 9 times in a 15-second take instead of 5 times in a 10-second take: about 36 pauses a minute against about 30. That is one take of each script, so read it as a pointer.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">The model changed the pitch.</strong> Reading the same rewritten script with no emotion setting on either, Cartesia's newer Sonic 3.6 model moved 5.1
                semitones in pitch against 3.7 on the older Sonic 3.
              </li>
            </ul>
            <p className={p}>
              On another voice, Jameson, our rewritten lead follow-up script moved less in pitch than the original, so treat this as a pointer, not a rule. If a line sounds stiff in your test, ask the vendor to rewrite it, try
              another voice, and ask which speech model the agent runs on. You can{' '}
              <a href="/#voice" className={a}>
                hear five AI voices read typical business calls
              </a>{' '}
              on our homepage to calibrate your ear, or{' '}
              <a href="/demo" className={a}>
                talk to our demo agent
              </a>{' '}
              to hear one hold a conversation.
            </p>
          </Section>

          <Section id="step-5" title="Step 5: Start real calls with after-hours or overflow only">
            <p className={`${p} mb-4`}>
              Don't switch your whole line over on day one. For the first week or two, send the agent only the calls you'd otherwise miss: after-hours calls, or calls nobody picks up within a
              few rings.
            </p>
            <p className={`${p} mb-4`}>
              Many business phone systems and carriers offer conditional call forwarding, which passes a call on only when the line is busy or unanswered. What is available varies by carrier and area, so ask yours. Verizon's business
              lines, for example, offer it as{' '}
              <a href="https://www.verizon.com/business/answers/business-phone-features/" className={a} rel="noopener">
                Busy Line/Don't Answer forwarding
              </a>
              . Set it up so that:
            </p>
            <ol className={ol}>
              <li className={p}>Your number stays the same, and your team answers as usual.</li>
              <li className={p}>Calls not picked up after a set number of rings go to the agent. That includes calls outside your hours, because nobody is there to pick up.</li>
              <li className={p}>You have a fallback, such as voicemail or a second number, in case the agent can't be reached.</li>
            </ol>
            <figure className="my-8">
              <img
                src={`${IMG}-call-flow.webp`}
                width={1600}
                height={693}
                loading="lazy"
                decoding="async"
                alt="Call flow: a caller rings your usual number; if your team answers, nothing changes; if no one answers within a few rings or it's after hours, the AI agent answers and either books the call or hands it to a person"
                className="w-full h-auto border border-line"
              />
              <figcaption className="text-ink-3 text-xs mt-3">During the test, the agent only gets the calls you would otherwise miss.</figcaption>
            </figure>
            <p className={p}>
              This gives you real callers with real questions on calls you'd otherwise miss. The real risk is a caller getting a wrong answer, which is why Step 6 has you read every
              transcript in the first week.
            </p>
          </Section>

          <Section id="step-6" title="Step 6: Read every transcript in the first week">
            <p className={`${p} mb-4`}>
              Transcripts show what callers really ask, which is never quite what you expected. Read all of them in week one and look for the same failure happening twice.
            </p>
            <p className={`${p} mb-4`}>Flag these:</p>
            <ul className={ul}>
              <li className={p}>
                <strong className="text-white font-medium">Wrong or invented answers,</strong> especially prices, availability and policies.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">“I don't know” loops,</strong> where the agent can't move the call forward.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Bookings that didn't land,</strong> or landed with the wrong details. Match every “you're booked” in a transcript to an entry in your calendar.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Repeated questions,</strong> where the agent asked for something the caller had already said.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Spam and wrong numbers.</strong> Count them, because Step 8 asks whether you pay for them.
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Early hang-ups.</strong> Where did the caller give up, and what had the agent just said?
              </li>
              <li className={p}>
                <strong className="text-white font-medium">Questions you didn't plan for.</strong> Add them to the agent, then test them again.
              </li>
            </ul>
            <p className={`${p} mb-4`}>Here's the kind of line to catch, from a sample transcript we wrote for illustration:</p>
            <blockquote className="bg-night-1 border-l-2 border-amber p-5 text-sm leading-relaxed">
              <p className="text-ink-3 text-xs uppercase tracking-wider mb-3">Sample transcript, written for illustration</p>
              <p className="text-white mb-1">
                <span className="text-ink-3 uppercase text-xs tracking-wider mr-2">Caller</span>Do you do emergency visits on Sundays?
              </p>
              <p className="text-white mb-3">
                <span className="text-ink-3 uppercase text-xs tracking-wider mr-2">Agent</span>Yes, we're open every day of the week.
              </p>
              <p className="text-ink-2 italic">
                Problem: the business is closed on Sundays and has an on-call rule instead. The agent turned “emergency on Sunday” into “open on Sunday.” That needs fixing
                before the line goes fully live.
              </p>
            </blockquote>
          </Section>

          <Section id="step-7" title="Step 7: Test the hand-off to a person">
            <p className={`${p} mb-4`}>The hand-off to a person is the part of the call most likely to decide whether callers accept the agent.</p>
            <p className={`${p} mb-4`}>
              Two consumer surveys pull in different directions, and the hand-off reconciles them. In SurveyMonkey's customer service research, 79% of Americans said they strongly prefer dealing with a human over an AI agent (
              <a href="https://www.surveymonkey.com/curiosity/customer-service-statistics/" className={a} rel="noopener">
                SurveyMonkey
              </a>
              , a study of 2,017 US adults fielded on December 10 and 11, 2025). But a survey of{' '}
              <a href="https://poly.ai/guides/holiday-report-2026" className={a} rel="noopener">
                1,087 US consumers by the voice AI company PolyAI
              </a>
              , about customer service lines in the holiday season, found that 69.4% would talk to an AI voice assistant instead of waiting for a person
              if it meant no wait at all. Nearly 68% said they'd feel comfortable using voice AI if they could be transferred to a human when needed. Those two figures are as reported by{' '}
              <a href="https://www.tomsguide.com/ai/nearly-70-percent-of-holiday-shoppers-would-give-ai-a-chance-on-one-condition" className={a} rel="noopener">
                Tom's Guide
              </a>
              , which says the survey ran in November 2026. PolyAI's own page gives the first as 69%. Both surveys come from companies with an interest in the topic, and neither asked about small-business phone lines. Taken together, they suggest people accept an AI that answers at once, as long as a person is still within
              reach.
            </p>
            <p className={`${p} mb-4`}>So during your test:</p>
            <ol className={ol}>
              <li className={p}>Ask for a person on call 10 and again on at least one real call during the test week, and time how long the transfer takes.</li>
              <li className={p}>Check that the conversation so far arrives with the call, or as a note, so the caller doesn't repeat everything.</li>
              <li className={p}>Test your after-hours rule: when an urgent call comes in at night, whose phone rings, and does it?</li>
              <li className={p}>Let one transfer ring out on purpose. Check what the agent does when nobody picks up: it should come back to the caller, take a message and tell you.</li>
              <li className={p}>
                Confirm what the agent refuses to do, such as taking card numbers out loud. Here's{' '}
                <Link reloadDocument to="/security" className={a}>
                  what our agent will not do on a call
                </Link>
                , as an example of the rules to ask any vendor for.
              </li>
            </ol>
          </Section>

          <Section id="step-8" title="Step 8: Work out the real monthly cost before you sign">
            <p className={`${p} mb-4`}>Turn the test into a cost estimate using your own numbers:</p>
            <ol className={ol}>
              <li className={p}>Take the average call length from your test week.</li>
              <li className={p}>Multiply it by the number of calls you get in a month.</li>
              <li className={p}>Compare the total with the plan's included minutes, and add the extra-minute rate for anything over.</li>
              <li className={p}>Add any one-time setup fee to the first month.</li>
            </ol>
            <p className={`${p} mb-6`}>
              Here's a worked example using{' '}
              <Link reloadDocument to="/pricing" className={a}>
                Glitchtune's published plans
              </Link>
              . The Starter plan is $297 a month with 1,000 minutes included, $0.42 per extra minute and a $997 one-time setup fee. A business taking 600 calls a month at an average of 2.5
              minutes uses 1,500 minutes:
            </p>
            <Table caption="Worked cost example on the Starter plan" head={['Item', 'Amount']} rows={costRows} />
            <p className={`${p} mb-4`}>
              The same sum works with any vendor's rate card, so run it for every vendor you test. Our guide to{' '}
              <Link reloadDocument to="/ai-receptionist-cost" className={a}>
                what an AI receptionist costs
              </Link>{' '}
              lists dated prices from several vendors' own pricing pages. Per-minute and per-call plans, and flat-rate plans with call caps, can look cheap at
              100 calls and cost far more at your real volume.
            </p>
            <p className={`${p} mb-4`}>Before you sign, also get these in writing:</p>
            <ul className={ul}>
              <li className={p}>the minimum term, how much notice you need to cancel, and how you cancel: by email, a form or a phone call;</li>
              <li className={p}>whether the setup fee or any prepaid package is refundable, and on what conditions;</li>
              <li className={p}>whether the price can change during the term, and how much written notice you get;</li>
              <li className={p}>what counts as a billable call or minute, and whether spam calls, wrong numbers and hang-ups are billed;</li>
              <li className={p}>who answers a support request, by what channel and how fast. Test it: send one change request during the week and time the reply and the fix;</li>
              <li className={p}>whether the trial needs a card and whether it turns into a paid plan by itself;</li>
              <li className={p}>who controls your phone number and the forwarding if you leave;</li>
              <li className={p}>who owns the call recordings and transcripts, how long they're kept, and whether they're deleted when you go;</li>
              <li className={p}>what you pay in a month when calls spike well above your estimate.</li>
            </ul>
            <p className={p}>
              Our list of{' '}
              <Link reloadDocument to="/blog/questions-to-ask-ai-receptionist-vendor" className={a}>
                questions to ask an AI receptionist vendor before you sign
              </Link>{' '}
              goes through each of these, with what vendors' own terms say.
            </p>
          </Section>

          <Section id="mistakes" title="Common mistakes when testing an AI receptionist">
            <ol className={ol}>
              {mistakes.map(([m, why]) => (
                <li key={m} className={p}>
                  <strong className="text-white font-medium">{m}</strong> {why}
                </li>
              ))}
            </ol>
          </Section>

          <Section id="pass" title="What a pass looks like">
            <p className={`${p} mb-4`}>You're ready to decide when:</p>
            <ul className={ul}>
              <li className={p}>every scripted call meets the pass rule you wrote in Step 2;</li>
              <li className={p}>the first week's transcripts show no failure repeating;</li>
              <li className={p}>hand-offs reach the right person with notes attached;</li>
              <li className={p}>the cost estimate from Step 8 fits your budget.</li>
            </ul>
            <p className={p}>
              After any change to the agent, such as new services, prices or hours, run the same 12 calls again. It takes about half an hour, and the aim is to catch a regression before a caller does.
            </p>
          </Section>

          <Section id="how-we-test" title="What Glitchtune’s free test includes">
            <p className={p}>
              After a free consultation, we build a{' '}
              <Link reloadDocument to="/free-test-agent" className={a}>
                free test agent
              </Link>{' '}
              for your business. It takes your after-hours or overflow calls for one week while you keep your number, and we share the transcript of every call. If you decide not to
              go ahead, you owe nothing. If you do, the setup fee and plan start, and setup is planned to take two to four weeks: see{' '}
              <Link reloadDocument to="/how-it-works" className={a}>
                how an agent goes live
              </Link>
              . If you're weighing an agent against a human service, our comparison of an{' '}
              <Link reloadDocument to="/compare/ai-receptionist-vs-answering-service" className={a}>
                AI receptionist vs. an answering service
              </Link>{' '}
              covers when each one fits.
            </p>
          </Section>

          <Section id="faq" title="Frequently asked questions">
            <div className="space-y-6">
              {faqs.map(([q, ans]) => (
                <div key={q} className="border-b border-line pb-6">
                  <h3 className="text-white text-base font-medium mb-2">{q}</h3>
                  <p className="text-ink-2 text-sm leading-relaxed">{ans}</p>
                </div>
              ))}
            </div>
          </Section>

          <section className="mb-16" aria-labelledby="short">
            <h2 id="short" className={h2} data-d="">
              The short version
            </h2>
            <ul className={ul}>
              <li className={p}>Test an agent built on your calls, not a general demo.</li>
              <li className={p}>Write pass rules first, then make about 12 scripted calls, including the awkward ones.</li>
              <li className={p}>Start with after-hours or overflow calls, and read every transcript.</li>
              <li className={p}>Test the hand-off to a person on purpose.</li>
              <li className={p}>Price your real minutes before you sign.</li>
            </ul>
          </section>

          <Section id="related" title="Related reading">
            <ul className="space-y-3">
              {related.map(([href, label, line]) => (
                <li key={href} className={p}>
                  <Link reloadDocument to={href} className={a}>
                    {label}
                  </Link>
                  : {line}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="author" title="About the author">
            <p className={`${p} mb-4`}>
              Suriya is the founder of Glitchtune, a small, founder-led company that sets up and manages AI receptionists for small businesses. This guide describes the test method
              Glitchtune offers. Read more{' '}
              <Link reloadDocument to="/about" className={a}>
                about Glitchtune and its founder
              </Link>
              . You can reach Suriya at{' '}
              <a href="mailto:303suriya@gmail.com" className={a}>
                303suriya@gmail.com
              </a>{' '}
              or{' '}
              <a href="tel:+12059641201" className={a}>
                +1 (205) 964-1201
              </a>
              .
            </p>
            <p className="text-ink-3 text-sm leading-relaxed">
              <strong className="text-ink-2 font-medium">How this guide was written:</strong> every statistic links to its source. The SurveyMonkey figure was re-read on its page on December 21, 2026. The PolyAI figures were re-read the same day on PolyAI's report
              page and in Tom's Guide's report of the survey. The voice measurements are our own, from a small informal test described in Step 4. The transcript in Step 6 is a sample written for illustration.
              Glitchtune sells the service this guide describes, and the steps apply to any vendor.
            </p>
          </Section>

          <section className="bg-night-1 border border-line rounded-none p-8 md:p-12 text-center">
            <p className="text-ink-2 text-sm uppercase tracking-wider mb-4">This test, done for you</p>
            <h2 className="text-white text-2xl md:text-3xl mb-4" data-d="">
              Get a free test agent built on your calls
            </h2>
            <p className="text-ink-2 text-sm mb-8 max-w-md mx-auto">
              <a href="/demo" className={a}>
                Talk to the demo agent
              </a>{' '}
              first. Then we build a test agent that takes your after-hours or overflow calls for one week, and you read every transcript before you decide.
            </p>
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 min-h-11 bg-amber hover:bg-[#ffd000] text-black font-semibold px-8 py-3.5 rounded-full transition-all hover:scale-105"
            >
              Get a free test agent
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
              publisher: {
                '@type': 'Organization',
                '@id': 'https://glitchtune.com/#organization',
                name: 'Glitchtune',
                logo: { '@type': 'ImageObject', url: 'https://glitchtune.com/apple-touch-icon.png', width: 180, height: 180 },
              },
              datePublished: `${PUBLISHED}T09:00:00+00:00`,
              dateModified: `${MODIFIED}T09:00:00+00:00`,
              inLanguage: 'en',
              mainEntityOfPage: { '@id': `${URL}#webpage` },
              image: { '@type': 'ImageObject', url: HERO, width: 1200, height: 630 },
              keywords: ['AI receptionist', 'AI answering service', 'free test', 'small business phones'],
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
