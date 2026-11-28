import { CALLS } from '../motion/scene';
import { lazy, memo, Suspense, useCallback, useState } from 'react';
import Btn from '../components/Btn';
import { industries } from '../data/industries';

const DemoBox = lazy(() => import('../components/DemoBox'));
const BookingSection = lazy(() => import('../components/booking/BookingSection'));
const CallOverlay = lazy(() => import('../components/CallOverlay'));

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' }],
};

const byLine = (slug: string) => industries.find((i) => i.slug === slug)!;
// The sample calls were written with dashes; the page sets them with commas.
const plain = (s: string) => s.replace(/\s*—\s*/g, ', ');

// One sample call, played by the scroll: a guest ringing a hotel's front desk.
const callLog = [
  { t: '00:00.00', kind: 'is-event', who: 'Hotel line', text: 'Incoming call. The front desk is checking in a coach party.' },
  { t: '00:00.34', kind: 'is-agent', who: 'Agent', text: 'Good evening, Mr. Park. Your room is ready, upgraded to ocean view.' },
  { t: '00:06.20', kind: '', who: 'Caller', text: 'Wonderful. Can I get late checkout Sunday?' },
  { t: '00:10.80', kind: 'is-agent', who: 'Agent', text: 'Done, checkout extended to 2 PM. Spa menu sent to your room tablet.' },
  { t: '00:15.10', kind: 'is-event', who: 'Logged', text: 'Late checkout set for Sunday, 2 PM, on the booking.' },
];

const jobs = [
  {
    id: 'book',
    label: 'Book appointments',
    call: byLine('healthcare'),
    done: 'Visit moved to Thursday, 3 PM. Confirmation sent by text.',
    text: 'The agent calls patients about tomorrow’s visit and moves the ones who cannot come. The new slot lands in the clinic calendar before the call ends.',
    link: { href: '/ai-receptionist', label: 'See the AI receptionist' },
  },
  {
    id: 'qualify',
    label: 'Qualify buyers',
    call: byLine('realestate'),
    done: 'Two viewings booked for Saturday. Lead passed to the listing agent.',
    text: 'It asks about budget and area, matches the listings that fit and books the viewings. Your agents pick up a warm lead with the notes attached.',
    link: { href: '/ai-phone-agent', label: 'See the AI phone agent' },
  },
  {
    id: 'orders',
    label: 'Take orders',
    call: byLine('restaurants'),
    done: 'Order sent to the kitchen. Pickup in 18 minutes.',
    text: 'Regulars get their usual, new callers get the menu, and the order goes to the kitchen with a pickup time. Nobody leaves the pass to answer the phone.',
    link: { href: '/ai-call-automation', label: 'See call automation' },
  },
  {
    id: 'service',
    label: 'Schedule service',
    call: byLine('automotive'),
    done: 'Service booked for Thursday, 8 AM. Loaner car reserved.',
    text: 'The agent rings customers whose service is due, offers the open mornings and reserves the loaner car in the same call.',
    link: { href: '/ai-voice-agent-services', label: 'See AI voice agents' },
  },
  {
    id: 'fraud',
    label: 'Stop card fraud',
    call: byLine('finance'),
    done: 'Card frozen and dispute opened. Replacement card ordered.',
    text: 'It checks an unusual charge with the cardholder, freezes the card and opens the dispute. A person takes over when the caller asks for one.',
    link: { href: '/conversational-ai-services', label: 'See conversational AI' },
  },
];

const steps = [
  { name: 'Analyze your workflow', line: 'We map your call flows and find what to automate.' },
  { name: 'Build your agent', line: 'A custom voice trained on your brand, tone and protocols.' },
  { name: 'Integrate your systems', line: 'It plugs into your CRM, calendar and telephony.' },
  { name: 'Launch live calls', line: 'We go live with real-time monitoring and keep tuning.' },
];

const plans = [
  {
    name: 'Static Fix',
    forWho: 'Solo operators, clinics and coaches',
    price: '$297',
    rows: [
      ['Minutes included', '1,000'],
      ['Each extra minute', '$0.42'],
      ['One-time setup', '$997'],
      ['Agent', 'Inbound'],
      ['Also included', 'Calendar booking, basic training'],
    ],
  },
  {
    name: 'Full Glitch',
    featured: true,
    forWho: 'Growing businesses, e-commerce and real estate',
    price: '$697',
    rows: [
      ['Minutes included', '4,000'],
      ['Each extra minute', '$0.28'],
      ['One-time setup', '$2,497'],
      ['Agent', 'Inbound and outbound'],
      ['Also included', 'Full sales agent, CRM sync, priority support'],
    ],
  },
  {
    name: 'System Overdrive',
    forWho: 'Call centers and high-volume teams',
    price: '$1,497',
    rows: [
      ['Minutes included', '10,000'],
      ['Each extra minute', '$0.19'],
      ['One-time setup', '$4,997'],
      ['Agent', 'Multi-agent system'],
      ['Also included', 'Custom call flows, dedicated success manager'],
    ],
  },
];

// Tools named in the integrations answer, shown as their own marks.
const tools = [
  { id: 'salesforce', name: 'Salesforce', w: 40, h: 28 },
  { id: 'hubspot', name: 'HubSpot', w: 40, h: 12 },
  { id: 'calendly', name: 'Calendly', w: 28, h: 28 },
  { id: 'twilio', name: 'Twilio', w: 28, h: 28 },
  { id: 'zendesk', name: 'Zendesk', w: 34, h: 26 },
];

const questions = [
  {
    q: 'How long until the agent is live?',
    a: 'Two to four weeks from kickoff to live calls. Appointment booking alone can go live in under a week.',
  },
  {
    q: 'What if the agent cannot handle a call?',
    a: 'It transfers the call to a person with the full conversation so far. You set the escalation rules and thresholds.',
  },
  {
    q: 'Can the agent use my phone numbers?',
    a: 'Yes. Glitchtune works with your numbers and telephony, with number porting, SIP trunking and direct carrier integration.',
  },
  {
    q: 'What does the agent connect to?',
    a: 'CRMs, calendars, helpdesks and telephony, including Salesforce, HubSpot, Calendly, Zendesk and Twilio. If your system has an API, we can connect to it.',
  },
  {
    q: 'Is there a free trial of the agent?',
    a: 'Yes. After a free consultation we build a proof-of-concept agent for your use case, and you test it on real calls before committing.',
  },
];

/** The page itself never re-renders after mount: the motion engine owns its text once it is on screen. */
const heroCall = CALLS[0];

const Page = memo(function Page({ onStartCall }: { onStartCall: () => void }) {
  return (
    <>
      {/* The first screen: the headline, and beside it one call played live. The line rings, the
          agent picks up, the conversation types out, the calendar books the slot and the call lands
          in the CRM. As rendered here it shows a finished call; the scene module plays it. */}
      <section className="hero" data-hero data-theme="night" aria-labelledby="hero-h">
        <div className="hero__stage w g">
          <div className="hero__copy">
            <h1 className="hero__title" id="hero-h" data-tune data-intro>
              AI voice
              <br /> agents that
              <br /> <span className="hero__hot">answer every</span>
              <br /> business call
            </h1>
            <p className="lead hero__lead" data-reveal data-intro data-delay="0.35">
              Glitchtune builds a voice agent for your phone line. It picks up on the first ring, books the
              appointment and logs the call in your CRM.
            </p>
            <div className="hero__actions" data-reveal data-intro data-delay="0.5">
              <Btn href="#booking" label="Book an intro call" />
              <Btn variant="ghost" label="Talk to the agent" onClick={onStartCall} arrow={false} />
            </div>
          </div>

          <div className="hero__scene">
            <div className="scene" data-scene data-state="done" data-who="none">
              <div
                className="scene__stage"
                data-scene-stage
                role="img"
                aria-label="Animated example of a call: a caller asks for an appointment, the agent offers two times, books one and logs the call in the CRM."
              >
                <span className="scene__glow" />
                <span className="scene__wire scene__wire--cal">
                  <i data-scene-pulse />
                </span>
                <span className="scene__wire scene__wire--crm">
                  <i data-scene-pulse />
                </span>

                <div className="card card--phone" data-card="phone">
                  <div className="phone__top">
                    <span className="phone__status data" data-scene-status>
                      Call ended, logged
                    </span>
                    <span className="phone__clock data" data-scene-clock>
                      0:12
                    </span>
                  </div>
                  <div className="phone__who">
                    <span className="phone__mark" data-scene-rings>
                      <i />
                      <i />
                      <i />
                      <b className="data" data-scene-initials>
                        {heroCall.initials}
                      </b>
                    </span>
                    <span>
                      <strong data-scene-name>{heroCall.name}</strong>
                      <span className="phone__line" data-scene-line>
                        {heroCall.line}
                      </span>
                    </span>
                  </div>
                  <div className="phone__wave" data-scene-wave>
                    {Array.from({ length: 36 }, (_, i) => (
                      <i key={i} style={{ transform: `scaleY(${(0.2 + 0.6 * Math.abs(Math.sin(i * 1.7))).toFixed(2)})` }} />
                    ))}
                  </div>
                  <ol className="phone__talk" data-scene-talk>
                    {heroCall.talk.map((line, i) => (
                      <li key={line} className={i % 2 ? 'is-agent' : undefined}>
                        <span className="data">{i % 2 ? 'Agent' : 'Caller'}</span>
                        <p data-scene-say>{line}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="card card--cal" data-card="cal">
                  <div className="card__head">
                    <span className="data">Calendar</span>
                    <strong data-scene-day>{heroCall.day}</strong>
                  </div>
                  <ul className="cal__slots data" data-scene-slots>
                    {heroCall.slots.map((slot, i) => (
                      <li key={slot} className={i === heroCall.pick ? 'is-booked' : undefined}>
                        {slot}
                      </li>
                    ))}
                  </ul>
                  <span className="cal__stamp data" data-scene-stamp>
                    Booked
                  </span>
                </div>

                <div className="card card--crm" data-card="crm">
                  <div className="card__head">
                    <span className="data">CRM</span>
                    <strong>Call log</strong>
                  </div>
                  <ul className="crm__rows" data-scene-log>
                    {[heroCall, CALLS[2], CALLS[1]].map((call) => (
                      <li key={call.name}>
                        <span data-log-name>{call.name}</span>
                        <em className="data">Logged</em>
                        <span className="crm__what" data-log-what>
                          {call.log}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button className="scene__pause data" type="button" aria-pressed="false" data-scene-pause>
                Pause
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* The voice itself: Glitchtune's own text-to-speech demo, live. Its line speaks up while it plays. */}
      <section className="sec voice" id="voice" data-theme="night" aria-labelledby="voice-h" tabIndex={-1}>
        <div className="voice__head w g">
          <h2 className="h-xl" id="voice-h" data-tune>
            Hear the voice your callers get
          </h2>
          <div>
            <p className="muted">
              Type a line, pick one of five voices and press play. The audio is generated on the spot by the engine
              that runs the phone agent.
            </p>
            <button className="link" type="button" onClick={onStartCall}>
              Talk to the agent live
            </button>
          </div>
        </div>
        <canvas className="signal voice__line" data-signal="voice" aria-hidden="true" />
        <div className="w g">
          <div className="voice__box tw">
            <Suspense fallback={<div className="wait" />}>
              <DemoBox />
            </Suspense>
          </div>
        </div>
      </section>

      {/* One call, played by the scroll: static while it rings, a voice once the agent answers. */}
      <section className="sec call" id="calls" data-call data-theme="night" aria-labelledby="calls-h" tabIndex={-1}>
        <div className="call__stage">
          <div className="call__body w g">
            <div className="call__meter">
              <h2 className="h-xl" id="calls-h" data-tune>
                One call, start to finish
              </h2>
              <p className="call__clock" data-call-clock aria-hidden="true">
                00:15.10
              </p>
              <ol className="call__marks data">
                <li data-call-mark="0">Ringing</li>
                <li data-call-mark="1">Answered in 340&nbsp;ms</li>
                <li data-call-mark="3">Request handled</li>
                <li data-call-mark="4">Logged on the booking</li>
              </ol>
            </div>
            <div className="call__side">
              <p className="muted">A sample call on a hotel line. Scroll to play it.</p>
              <ol className="call__log">
                {callLog.map((row) => (
                  <li key={row.t} className={row.kind} data-call-step data-t={row.t}>
                    <time className="data">{row.t}</time>
                    <p>
                      <span className="who data">{row.who}</span>
                      {row.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <canvas className="signal call__line" data-signal="call" aria-hidden="true" />
        </div>
      </section>

      {/* The promise, in tune: the ground turns to the dial lamp. */}
      <section className="sec say" id="rule" data-theme="amber" aria-labelledby="rule-h">
        <h2 className="say__type w" id="rule-h" data-tune>
          Never miss
          <br /> a call
        </h2>
        <canvas className="signal say__line" data-signal="say" aria-hidden="true" />
        <div className="w g">
          <p className="lead say__sub">
            The agent picks up on the first ring at 3 AM, during the lunch rush and on holidays. Nobody waits on hold
            and nothing goes to voicemail.
          </p>
        </div>
      </section>

      {/* What it does: an index of jobs. The row in hand puts its call on the screen beside it. */}
      <section className="sec jobs" id="jobs" data-theme="paper" aria-labelledby="jobs-h" tabIndex={-1}>
        <div className="jobs__head w g">
          <h2 className="h-xl" id="jobs-h" data-tune>
            One agent for each job on the phone
          </h2>
          <p className="muted">
            Each agent is trained for one job and writes the result where your team already works.
          </p>
        </div>
        <div className="w">
          <ul className="jobs__list">
            {jobs.map((job, i) => (
              <li key={job.id} className={`job${i === 0 ? ' is-active' : ''}`} data-job>
                <a className="job__link" href={job.link.href}>
                  <span className="job__name" data-label={job.label}>
                    <span>{job.label}</span>
                  </span>
                  <span className="job__text">{job.text}</span>
                  <span className="job__go link">{job.link.label}</span>
                </a>
                <div className="job__call">
                  {job.call.transcript.map((line, n) => (
                    <p key={n}>
                      <span className="who data">{line.role === 'ai' ? 'Agent' : 'Caller'}</span>
                      {plain(line.text)}
                    </p>
                  ))}
                  <p className="done">{job.done}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prices, as published. */}
      <section className="sec plans" id="pricing" data-theme="paper" aria-labelledby="pricing-h" tabIndex={-1}>
        <div className="plans__head w g">
          <h2 className="h-xl" id="pricing-h" data-tune>
            Pricing
          </h2>
          <div>
            <p className="muted">Priced by minutes of conversation, billed monthly.</p>
            <a className="link" href="/pricing">
              Compare all plans
            </a>
          </div>
        </div>
        <div className="w">
          <div className="plans__grid">
            {plans.map((plan) => (
              <article key={plan.name} className={`plan${plan.featured ? ' is-featured' : ''}`}>
                <div className="plan__top">
                  <h3>{plan.name}</h3>
                  {plan.featured && <span className="plan__tag data">Most popular</span>}
                </div>
                <p className="muted">{plan.forWho}</p>
                <p className="plan__price">
                  {plan.price}
                  <span>a month</span>
                </p>
                <dl>
                  {plan.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <Btn href="#booking" label={`Ask about ${plan.name}`} variant={plan.featured ? 'solid' : 'ghost'} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it goes live: scrolling tunes the line step by step, from static on the left to a
          voice across the whole width. On the fourth step the screen goes live. */}
      <section className="sec setup" id="setup" data-setup data-theme="night" aria-labelledby="setup-h" tabIndex={-1}>
        <div className="setup__stage">
          <div className="setup__head w g">
            <h2 className="h-xl" id="setup-h" data-tune>
              Live on your line in four steps
            </h2>
            <div>
              <p className="muted">From conversation design to live deployment, we handle the entire workflow.</p>
              <p className="setup__status data" aria-hidden="true">
                <span data-setup-status>Step 1 of 4</span>
              </p>
            </div>
          </div>
          <div className="setup__track">
            <canvas className="signal setup__line" data-signal="setup" aria-hidden="true" />
            <span className="setup__needle" data-setup-needle aria-hidden="true" />
          </div>
          <div className="w">
            <ol className="setup__steps">
              {steps.map((step, i) => (
                <li key={step.name} data-setup-step>
                  <span className="setup__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.name}</h3>
                  <p>{step.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* The buyer's last questions. */}
      <section className="sec faq" id="questions" data-theme="night" aria-labelledby="questions-h" tabIndex={-1}>
        <div className="w g">
          <div className="faq__side">
            <h2 className="h-xl" id="questions-h" data-tune>
              Questions
            </h2>
            <p className="muted">Setup, hand-offs, phone numbers, integrations.</p>
            <a className="link" href="/faq">
              Read all 21 answers
            </a>
            <ul className="faq__tools" aria-label="Tools the agent connects to">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <img src={`/icons/${tool.id}.svg`} alt={tool.name} width={tool.w} height={tool.h} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div className="faq__list">
            {questions.map((item, i) => (
              <details className="faq__item" key={item.q} name="questions" open={i === 0}>
                <summary>
                  <h3>{item.q}</h3>
                  <span className="faq__mark" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The main action. */}
      <section className="sec book" id="booking" data-theme="night" aria-labelledby="booking-h" tabIndex={-1}>
        <div className="w g">
          <div className="book__side">
            <h2 className="h-xl" id="booking-h" data-tune>
              Book a free intro call
            </h2>
            <p className="muted">
              Thirty minutes to see whether a voice agent fits your phone line. Pick a weekday and a time; we confirm
              by email.
            </p>
            <dl className="book__facts">
              <div>
                <dt>Length</dt>
                <dd>30 minutes</dd>
              </div>
              <div>
                <dt>Cost</dt>
                <dd>Free</dd>
              </div>
              <div>
                <dt>Days</dt>
                <dd>Monday to Friday</dd>
              </div>
            </dl>
          </div>
          <div className="book__box tw">
            <Suspense fallback={<div className="wait" />}>
              <BookingSection />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
});

export default function HomePage() {
  const [callOpen, setCallOpen] = useState(false);
  const startCall = useCallback(() => setCallOpen(true), []);

  return (
    <>
      <main id="main" className="s" tabIndex={-1}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <Page onStartCall={startCall} />
      </main>
      {callOpen && (
        <Suspense fallback={null}>
          <div className="tw">
            <CallOverlay onClose={() => setCallOpen(false)} />
          </div>
        </Suspense>
      )}
    </>
  );
}
