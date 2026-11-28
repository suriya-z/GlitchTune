import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  Award,
  CalendarCheck,
  Check,
  FlaskConical,
  GitFork,
  Headphones,
  LifeBuoy,
  Mic,
  PhoneCall,
  PhoneIncoming,
  Plug,
  RefreshCw,
  Target,
  User,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';

type Big = { title: string; text: string; tone: 'lamp' | 'stone'; visual: ReactNode };
type Small = { icon: LucideIcon; title: string; text: string };
type Step = { id: string; name: string; big: [Big, Big]; small: Small[] };

// The pictures: small stills of what each step produces. They are drawings of the work, so every
// one is hidden from assistive technology; the card's own heading and line say what it shows.
const Label = ({ children }: { children: ReactNode }) => <p className="how-ui__label data">{children}</p>;

const FlowMap = () => (
  <div className="how-flow">
    <span className="how-pill">
      <PhoneIncoming />
      Incoming call
    </span>
    <ul>
      {[
        ['Book a visit', 'Agent books it', ''],
        ['Opening hours', 'Agent answers', ''],
        ['Complaint', 'Goes to a person', ' how-tag--person'],
      ].map(([reason, outcome, mod]) => (
        <li key={reason}>
          <span className="how-pill">{reason}</span>
          <i />
          <span className={`how-tag${mod}`}>{outcome}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Sorted = () => (
  <div className="how-ui">
    <Label>Calls on this line</Label>
    <ul className="how-ui__rows">
      {[
        ['Booking and rescheduling', 'Agent', ''],
        ['Order status', 'Agent', ''],
        ['Prices and hours', 'Agent', ''],
        ['Billing dispute', 'Person', ' how-tag--person'],
      ].map(([kind, who, mod]) => (
        <li key={kind}>
          {kind}
          <span className={`how-tag${mod}`}>{who}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Script = () => (
  <div className="how-ui">
    <Label>Front desk agent</Label>
    <ul className="how-ui__talk">
      <li>
        <span className="data">Agent</span>
        Good evening, Mr. Park. Your room is ready, upgraded to ocean view.
      </li>
      <li>
        <span className="data">Caller</span>
        Wonderful. Can I get late checkout Sunday?
      </li>
      <li>
        <span className="data">Agent</span>
        Done, checkout extended to 2 PM.
      </li>
    </ul>
  </div>
);

const BARS = [22, 38, 64, 48, 82, 100, 70, 44, 58, 90, 66, 36, 52, 78, 46, 28, 60, 84, 50, 30, 42, 68, 34, 20];
const Voice = () => (
  <div className="how-ui">
    <Label>Voice</Label>
    <div className="how-bars">
      {BARS.map((h, i) => (
        <i key={i} style={{ height: `${h}%` }} />
      ))}
    </div>
    <p className="how-ui__chips">
      <span className="how-tag how-tag--lamp">Your brand</span>
      <span className="how-tag how-tag--person">Your tone</span>
      <span className="how-tag how-tag--person">Your protocols</span>
    </p>
  </div>
);

const TOOLS = [
  { id: 'salesforce', x: 12, y: 22 },
  { id: 'hubspot', x: 14, y: 80 },
  { id: 'calendly', x: 50, y: 10 },
  { id: 'zendesk', x: 88, y: 22 },
  { id: 'twilio', x: 86, y: 80 },
];
const Hub = () => (
  <div className="how-hub">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      {TOOLS.map((t) => (
        <line key={t.id} x1="50" y1="52" x2={t.x} y2={t.y} />
      ))}
    </svg>
    {TOOLS.map((t) => (
      <span key={t.id} className="how-hub__tool" style={{ left: `${t.x}%`, top: `${t.y}%` }}>
        <img src={`/icons/${t.id}.svg`} alt="" />
      </span>
    ))}
    <span className="how-hub__agent">
      <Zap />
      Agent
    </span>
  </div>
);

const Numbers = () => (
  <div className="how-ui">
    <Label>Your numbers</Label>
    <ul className="how-ui__rows">
      {['Number porting', 'SIP trunking', 'Direct carrier integration'].map((way) => (
        <li key={way}>
          {way}
          <Check />
        </li>
      ))}
    </ul>
  </div>
);

const Weeks = () => (
  <div className="how-ui">
    <Label>Kickoff to live calls</Label>
    <div className="how-weeks">
      <span />
    </div>
    <p className="how-weeks__scale data">
      <span>Week 1</span>
      <span>Week 2</span>
      <span>Week 3</span>
      <span>Week 4</span>
    </p>
    <p className="how-ui__chips">
      <span className="how-tag how-tag--lamp">Live calls: weeks 2 to 4</span>
      <span className="how-tag how-tag--person">Booking only: under a week</span>
    </p>
  </div>
);

const Monitor = () => (
  <div className="how-ui">
    <Label>
      <i className="how-dot" />
      Live calls
    </Label>
    <ul className="how-ui__rows">
      {[
        ['Visit moved to Thursday, 3 PM', 'Booked', ''],
        ['Order sent to the kitchen', 'Done', ''],
        ['Caller asked for a person', 'Transferred', ' how-tag--person'],
      ].map(([what, state, mod]) => (
        <li key={what}>
          {what}
          <span className={`how-tag${mod}`}>{state}</span>
        </li>
      ))}
    </ul>
  </div>
);

const steps: Step[] = [
  {
    id: 'analyze',
    name: 'Analyze',
    big: [
      { title: 'Call flow map', text: 'We map your call flows: who rings, what they ask, and where each call should end.', tone: 'lamp', visual: <FlowMap /> },
      { title: 'What to automate', text: 'Every kind of call is sorted: the agent takes it, or a person does.', tone: 'stone', visual: <Sorted /> },
    ],
    small: [
      { icon: PhoneCall, title: 'Free consultation', text: 'It starts with a free consultation about the calls you get.' },
      { icon: GitFork, title: 'Escalation rules', text: 'You set the rules and thresholds for handing a call to a person.' },
      { icon: Target, title: 'One job per agent', text: 'Each agent is trained for one job on the phone.' },
      { icon: FlaskConical, title: 'Proof of concept', text: 'We build a test agent for your use case before you commit.' },
    ],
  },
  {
    id: 'build',
    name: 'Build',
    big: [
      { title: 'Conversation design', text: 'The agent’s side of the call is written for your callers and the way you work.', tone: 'stone', visual: <Script /> },
      { title: 'A voice of your own', text: 'A custom voice trained on your brand, tone and protocols.', tone: 'lamp', visual: <Voice /> },
    ],
    small: [
      { icon: PhoneIncoming, title: 'Inbound and outbound', text: 'The agent answers calls and makes them.' },
      { icon: Workflow, title: 'Custom call flows', text: 'Flows built around how your business handles a call.' },
      { icon: Mic, title: 'Tested on real calls', text: 'You test the agent on real calls before it goes live.' },
      { icon: Users, title: 'Multi-agent systems', text: 'Several agents on one system, one for each job.' },
    ],
  },
  {
    id: 'integrate',
    name: 'Integrate',
    big: [
      { title: 'Your tools', text: 'CRMs, calendars, helpdesks and telephony, including Salesforce, HubSpot, Calendly, Zendesk and Twilio.', tone: 'stone', visual: <Hub /> },
      { title: 'Your phone numbers', text: 'The agent works on the numbers and telephony you already have.', tone: 'lamp', visual: <Numbers /> },
    ],
    small: [
      { icon: CalendarCheck, title: 'Calendar booking', text: 'The new slot lands in your calendar before the call ends.' },
      { icon: RefreshCw, title: 'CRM sync', text: 'Leads reach your team with the notes attached.' },
      { icon: Headphones, title: 'Helpdesk', text: 'Connects to the helpdesk your team already uses.' },
      { icon: Plug, title: 'Any API', text: 'If your system has an API, we can connect to it.' },
    ],
  },
  {
    id: 'launch',
    name: 'Launch',
    big: [
      { title: 'Live in two to four weeks', text: 'Two to four weeks from kickoff to live calls. Appointment booking alone can go live in under a week.', tone: 'lamp', visual: <Weeks /> },
      { title: 'Real-time monitoring', text: 'We go live with real-time monitoring and keep tuning the agent.', tone: 'stone', visual: <Monitor /> },
    ],
    small: [
      { icon: Zap, title: 'First ring, every time', text: 'At 3 AM, during the lunch rush and on holidays.' },
      { icon: User, title: 'Handoff to a person', text: 'The call transfers with the full conversation so far.' },
      { icon: LifeBuoy, title: 'Priority support', text: 'Included from the Full Glitch plan.' },
      { icon: Award, title: 'Success manager', text: 'A dedicated one on System Overdrive.' },
    ],
  },
];

/** How it goes live: the four steps as tabs. Each opens two pictured cards and four short ones. */
export default function HowItWorks() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const move = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const next = (at + move + steps.length) % steps.length;
    setAt(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="how__tabs" role="tablist" aria-label="The four steps">
        {steps.map((step, i) => (
          <button
            key={step.id}
            ref={(el) => (tabs.current[i] = el)}
            className="how__tab"
            type="button"
            role="tab"
            id={`how-tab-${step.id}`}
            aria-selected={i === at}
            aria-controls={`how-panel-${step.id}`}
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
            onKeyDown={onKey}
          >
            <span className="data" aria-hidden="true">
              {i + 1}
            </span>
            {step.name}
          </button>
        ))}
      </div>
      {steps.map((step, i) => (
        <div key={step.id} className="how__panel" role="tabpanel" id={`how-panel-${step.id}`} aria-labelledby={`how-tab-${step.id}`} hidden={i !== at}>
          <div className="how__big">
            {step.big.map((card) => (
              <article key={card.title} className={`how-card how-card--${card.tone}`}>
                <div className="how-card__visual" aria-hidden="true">
                  {card.visual}
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <ul className="how__small">
            {step.small.map((card) => (
              <li key={card.title}>
                <card.icon aria-hidden="true" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
