import { CALLS } from '../motion/scene';
import { lazy, memo, Suspense, useCallback, useState } from 'react';
import Btn from '../components/Btn';
import HowItWorks from '../components/HowItWorks';
import { industries } from '../data/industries';

const DemoBox = lazy(() => import('../components/DemoBox'));
const BookingSection = lazy(() => import('../components/booking/BookingSection'));
const CallOverlay = lazy(() => import('../components/CallOverlay'));

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' }],
};

const byLine = (slug: string) => industries.find((i) => i.slug === slug)!;
// The sample calls were written with dashes; the page sets them with commas.
const plain = (s: string) => s.replace(/\s*—\s*/g, ', ');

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
];

const plans = [
  {
    name: 'Starter',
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
    name: 'Growth',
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
    name: 'Scale',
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
    q: 'What is Glitchtune?',
    a: "Glitchtune is a done-for-you AI voice agent service. We build, connect and run AI voice agents that answer a business's inbound calls and make its outbound calls: booking appointments, qualifying and following up on leads, sending reminders and handling routine support, then handing harder calls to a person. Plans start at $297 a month plus a one-time $997 setup.",
  },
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
    a: 'Yes. After a free consultation we build a test agent for your use case. It takes your after-hours or overflow calls for one week, you keep your number, and if you decide not to go ahead you owe nothing.',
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
            <p className="data hero__live" data-reveal data-intro>
              <span className="hero__live-dot" aria-hidden="true" />
              Line open, answering 24/7
            </p>
            <h1 className="hero__title" id="hero-h" data-tune data-intro>
              Every call
              <br /> answered.
              <br /> Every lead
              <br /> called.
              <br /> <span className="hero__hot">By AI voice</span>
              <br /> <span className="hero__hot">agents.</span>
            </h1>
            <p className="lead hero__lead" data-reveal data-intro data-delay="0.35">
              The done-for-you voice system that books, sells and supports for your business, around the clock.
            </p>
            <div className="hero__actions" data-reveal data-intro data-delay="0.5">
              <Btn label="CALL NOW" onClick={onStartCall} />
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
      <canvas className="signal divider" data-signal="divider" aria-hidden="true" />

      {/* The voice itself: Glitchtune's own text-to-speech demo, live. The line under it speaks up while it plays. */}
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
        <div className="w g">
          <div className="voice__box">
            <Suspense fallback={<div className="wait" />}>
              <DemoBox />
            </Suspense>
          </div>
        </div>
      </section>
      <canvas className="signal divider" data-signal="voice" aria-hidden="true" />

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
      <canvas className="signal divider" data-signal="divider" aria-hidden="true" />

      {/* Prices, as published. */}
      <section className="sec plans" id="pricing" data-theme="paper" aria-labelledby="pricing-h" tabIndex={-1}>
        <div className="plans__head w g">
          <h2 className="h-xl" id="pricing-h" data-tune>
            Prices, published
          </h2>
          <div>
            <p className="muted">A monthly plan with minutes included, plus a one-time setup. You test a free agent before you pay either.</p>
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
      <canvas className="signal divider" data-signal="divider" aria-hidden="true" />

      {/* How it goes live: the four steps as tabs, each with its own cards. */}
      <section className="sec how" id="setup" data-theme="paper" aria-labelledby="setup-h" tabIndex={-1}>
        <div className="w">
          <div className="how__head">
            <p className="how__eyebrow data">How Glitchtune works</p>
            <h2 className="h-xl" id="setup-h" data-tune>
              Live on your line in four steps
            </h2>
            <p className="muted">We build it, connect it and test it with you. Most agents are live in two to four weeks.</p>
          </div>
          <HowItWorks />
        </div>
      </section>
      <canvas className="signal divider" data-signal="divider" aria-hidden="true" />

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
      <canvas className="signal divider" data-signal="divider" aria-hidden="true" />

      {/* The main action. */}
      <section className="sec book" id="booking" data-theme="night" aria-labelledby="booking-h" tabIndex={-1}>
        <div className="w g">
          <div className="book__side">
            <h2 className="h-xl" id="booking-h" data-tune>
              Book a free 30-minute demo
            </h2>
            <p className="muted">
              Thirty minutes, free. We look at the calls you get and tell you which plan fits. If it suits you, we build
              your free test agent next.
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
