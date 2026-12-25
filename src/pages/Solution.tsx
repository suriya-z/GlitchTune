import { useLocation } from 'react-router-dom';
import { Check, Phone, Rocket, User, Zap } from 'lucide-react';
import Btn from '../components/Btn';
import SEOHead from '../components/SEOHead';
import SolutionCard from '../components/SolutionCard';
import { overflow, useCaseLinks } from '../data/solutionLinks';
import { solutions } from '../data/solutions';
import { forSolution, trustLinks, type PageLink } from '../data/crossLinks';
import NotFound from './NotFound';

// The same on every solution page: what holds for any line the agent answers.
const always = [
  { icon: Zap, title: 'First ring, every time', text: 'At 3 AM, during the lunch rush and on holidays.' },
  { icon: Rocket, title: 'Live in two to four weeks', text: 'From kickoff to live calls, tested on real calls first.' },
  { icon: Phone, title: 'On your own numbers', text: 'Number porting, SIP trunking or direct carrier integration.' },
  { icon: User, title: 'A person when it matters', text: 'The call transfers with the full conversation so far.' },
];
const shared: [string, string][] = [
  ['How long until the agent is live?', 'Two to four weeks from kickoff to live calls. Appointment booking alone can go live in under a week.'],
  ['What does the agent connect to?', 'CRMs, calendars, helpdesks and telephony, including Salesforce, HubSpot, Calendly, Zendesk and Twilio. We check your account permissions and workflow before promising a connection.'],
  ['What does a test cost?', 'The one-week test on after-hours or overflow calls is free. Starter costs $297 a month for 1,000 inbound minutes plus $997 once for setup.'],
];

/** One solution: an industry or a use case, found by the address of the page. */
export default function Solution({ onCtaClick }: { onCtaClick: () => void }) {
  const path = useLocation().pathname.replace(/\/+$/, '');
  const at = solutions.findIndex((s) => s.path === path);
  if (at < 0) return <NotFound />;
  const s = solutions[at];
  const url = `https://glitchtune.com${s.path}`;
  // Keep the three existing card slots. Pair common buying decisions and
  // preserve the original rotation on pages without a specific next step.
  const related: Record<string, string[]> = {
    plumbing: ['hvac', 'home-services', 'automotive'],
    hvac: ['plumbing', 'home-services', 'automotive'],
    'home-services': ['plumbing', 'hvac', 'automotive'],
    'lead-qualification': ['inbound-calls', 'outbound-calls', 'appointment-scheduling'],
    'outbound-calls': ['lead-qualification', 'appointment-scheduling', 'inbound-calls'],
    'inbound-calls': [overflow.slug, 'after-hours', 'appointment-scheduling'],
    'after-hours': [overflow.slug, 'appointment-scheduling', 'inbound-calls'],
    'appointment-scheduling': ['lead-qualification', 'after-hours', overflow.slug],
    [overflow.slug]: ['after-hours', 'appointment-scheduling', 'lead-qualification'],
  };
  const kin = s.kind === 'industry' ? solutions.filter((x) => x.kind === s.kind) : useCaseLinks;
  const here = kin.findIndex((x) => x.slug === s.slug);
  const more = related[s.slug]?.map((slug) => solutions.find((x) => x.slug === slug)!)
    ?? [1, 2, 3].map((n) => kin[(here + n) % kin.length]);
  const rel = forSolution(s);
  const relGroups: [string, PageLink[]][] = [
    ['Services', rel.services],
    [s.kind === 'industry' ? 'Use cases' : 'Industries', rel.other],
    ['Read first', rel.posts.map((post) =>
      post.path === '/blog/ai-phone-agent-for-small-business' && rel.services.some((link) => link.path === '/ai-receptionist')
        ? { path: '/tools/missed-call-calculator', label: 'Missed call cost calculator' }
        : post
    )],
    ['Before you buy', trustLinks],
  ];
  // what the page offers: the agent for this industry (its audience) or for this kind of call (its service type)
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.title,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    serviceType: s.seoTitle ?? s.title,
    description: s.lead,
    url,
    provider: { '@id': 'https://glitchtune.com/#organization' },
    isRelatedTo: rel.services.map(({ path }) => ({ '@id': 'https://glitchtune.com' + path + '#service' })),
    ...(s.kind === 'industry' ? { audience: { '@type': 'BusinessAudience', audienceType: s.name } } : {}),
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://glitchtune.com/solutions' },
      { '@type': 'ListItem', position: 3, name: s.name, item: url },
    ],
  };

  return (
    <main id="main" className="s" tabIndex={-1}>
      <SEOHead title={`${s.seoTitle ?? s.title} | Glitchtune`} description={s.lead} canonical={url} ogTitle={s.seoTitle ?? s.title} ogDescription={s.lead} page={{
        mainEntity: { '@id': `${url}#service` },
        hasPart: {
          '@type': 'WebPageElement',
          url: url + '#sol-guide-h',
          name: s.guide.title,
          description: s.guide.paras[0],
        },
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      {/* The first screen: what it is for, and beside it this line's voiceprint with what one call left behind. */}
      <section className="sol-hero" data-theme="night" aria-labelledby="sol-h">
        <div className="sol-hero__in w g">
          <div className="sol-hero__copy">
            <p className="sol__crumb data">
              <a href="/solutions">Solutions</a>
              <span aria-hidden="true">/</span>
              {s.kind === 'industry' ? 'Industry' : 'Use case'}
            </p>
            <h1 className="sol-hero__title" id="sol-h" data-tune data-intro>
              {s.title}
            </h1>
            <p className="lead">{s.lead}</p>
            <div className="sol-hero__actions">
              <Btn label="Get a free test agent" onClick={onCtaClick} />
              <a className="link" href="/demo">
                Hear the agent
              </a>
            </div>
          </div>
          <div className="sol-hero__art" aria-hidden="true">
            <img
              className="sol-hero__img"
              src={`/solutions/${s.image ?? s.slug}.webp`}
              alt=""
              width={1200}
              height={1600}
              {...{ fetchpriority: 'high' }}
            />
            <div className="how-ui sol-ticket">
              <p className="how-ui__label data">
                <i className="how-dot" />
                {s.desk}, call ended
              </p>
              <ul className="how-ui__rows">
                {s.done.map(([system, change]) => (
                  <li key={system}>
                    {system}
                    <span className="how-tag">{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The calls on this line, as four tiles, and under them what holds for every line. */}
      <section className="sec sol-calls" data-theme="paper" aria-labelledby="sol-calls-h">
        <div className="w">
          <h2 className="h-xl" id="sol-calls-h" data-tune>
            {s.callsTitle}
          </h2>
          <ol className="sol-calls__grid">
            {s.calls.map(([label, text], i) => (
              <li className="sol-call" key={label}>
                <span className="data" aria-hidden="true">{`0${i + 1}`}</span>
                <h3>{label}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <ul className="how__small">
            {always.map((item, index) => (
              <li key={item.title}>
                <item.icon aria-hidden="true" />
                <h3>{s.slug === overflow.slug && index === 0 ? 'Your team answers first' : item.title}</h3>
                <p>{s.slug === overflow.slug && index === 0 ? 'Only busy or unanswered calls forward.' : item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* One call from start to finish: what was said, what it left behind, and when a person takes over. */}
      <section className="sec sol-talk" data-theme="night" aria-labelledby="sol-talk-h">
        <div className="w g">
          <div className="sol-talk__side">
            <h2 className="h-xl" id="sol-talk-h" data-tune>
              One call on the {s.desk.toLowerCase()}
            </h2>
            <p className="data">Scripted example, not a recording of a real call</p>
            <div className="sol-talk__rule">
              <p className="data">Goes to a person</p>
              <p>{s.handoff}</p>
            </div>
          </div>
          <div className="sol-talk__log">
            <ol>
              {s.talk.map(([who, text], i) => (
                <li className={`sol-say sol-say--${who}`} key={i}>
                  <span className="data">{who === 'agent' ? 'Agent' : 'Caller'}</span>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <div className="sol-done">
              <p className="data">Done before the call ended</p>
              <ul>
                {s.done.map(([system, change]) => (
                  <li key={system}>
                    <Check aria-hidden="true" />
                    <span>{system}</span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What is particular about this line, what we need before kickoff, and how to tell in the first month that it works. */}
      <section className="sec sol-guide" data-theme="paper" aria-labelledby="sol-guide-h">
        <div className="w g">
          <h2 className="h-xl sol-guide__title" id="sol-guide-h" data-tune>
            {s.guide.title}
          </h2>
          <div className="sol-guide__body">
            {s.guide.paras.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <h3 className="data">What to check in the first month</h3>
            <ul className="sol-guide__check">
              {s.guide.measure.map((m) => (
                <li key={m}>
                  <Check aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {s.systems && (
        <section className="sec sol-calls" data-theme="paper" aria-labelledby="sol-sys-h">
          <div className="w">
            <h2 className="h-xl" id="sol-sys-h" data-tune>
              {s.systems.title}
            </h2>
            <p className="lead sol-sys__lead">{s.systems.lead}</p>
            <ol className="sol-calls__grid sol-sys__grid">
              {s.systems.items.map(([name, how], i) => (
                <li className="sol-call" key={name}>
                  <span className="data" aria-hidden="true">{`0${i + 1}`}</span>
                  <h3>{name}</h3>
                  <p>{how}</p>
                </li>
              ))}
            </ol>
            <p className="sol-sys__note">{s.systems.note}</p>
          </div>
        </section>
      )}

      <section className="sec faq" data-theme="paper" aria-labelledby="sol-faq-h">
        <div className="w g">
          <div className="faq__side">
            <h2 className="h-xl" id="sol-faq-h" data-tune>
              Questions
            </h2>
            <p className="muted">Test a free agent on your own calls before you pay for setup or a plan.</p>
            <Btn label="Get a free test agent" onClick={onCtaClick} />
          </div>
          <div className="faq__list">
            {[...s.faq, ...shared].map(([q, a], i) => (
              <details className="faq__item" key={q} name="questions" open={i === 0}>
                <summary>
                  <h3>{q}</h3>
                  <span className="faq__mark" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sol-more" data-theme="night" aria-labelledby="sol-more-h">
        <div className="w">
          <div className="sol-more__head">
            <h2 className="h-xl" id="sol-more-h" data-tune>
              {s.kind === 'industry' ? 'More industries' : 'More use cases'}
            </h2>
            <a className="link" href="/solutions">
              See all solutions
            </a>
          </div>
          <ul className="sol-grid sol-grid--3">
            {more.map((item) => (
              <SolutionCard key={item.path} item={item} />
            ))}
          </ul>
          {/* the same calls from the other side: the services that run them, the other group, pricing and security */}
          <nav className="sol-rel" aria-label="Related pages">
            {relGroups.map(([name, links]) => (
              <div key={name}>
                <p className="sol-rel__name data">{name}</p>
                <ul>
                  {links.map((l) => (
                    <li key={l.path}>
                      <a href={l.path}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
