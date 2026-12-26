import { lazy, Suspense, useState } from 'react';
import { Check } from 'lucide-react';
import Btn from '../components/Btn';
import SEOHead from '../components/SEOHead';
import { solutions } from '../data/solutions';
import { track } from '../lib/analytics';

const CallOverlay = lazy(() => import('../components/CallOverlay'));

// The dental agent runs on its own server. This page only links to it.
const dentalAgentUrl = 'https://8787-agrlgqr6r6lq7eqsqvgdwxgazu.instabox.tech/?agent=dental';

// The demo page: one live agent you can talk to now, and scripted calls from the solution pages.
// The scripted calls are illustrative and labelled so on the page. Add real call recordings here only with each
// caller's and client's consent, personal data removed, and a label saying what they are.
const SCRIPTED = ['dental', 'home-services', 'legal'] as const;

type Line = [who: 'agent' | 'caller', text: string, label?: string];

const handoff: Line[] = [
  ['caller', 'Hi, I had a filling yesterday and my face is quite swollen this morning. Is that normal?'],
  ['agent', 'I am sorry, that sounds uncomfortable. I cannot give medical advice, so I am putting you through to the practice now. I will pass on what you told me so you do not have to repeat it.'],
  ['agent', 'Patient had a filling yesterday, reports facial swelling this morning, asking whether it is normal.', 'Agent, to the practice'],
];

function Talk({ lines }: { lines: Line[] }) {
  return (
    <ol>
      {lines.map(([who, text, label], i) => (
        <li className={`sol-say sol-say--${who}`} key={i}>
          <span className="data">{label ?? (who === 'agent' ? 'Agent' : 'Caller')}</span>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Demo({ onCtaClick }: { onCtaClick: () => void }) {
  const [callOpen, setCallOpen] = useState(false);
  const scripted = SCRIPTED.map((slug) => solutions.find((s) => s.slug === slug)).filter((s) => s !== undefined);

  return (
    <>
      <main id="main" className="s" tabIndex={-1}>
        <SEOHead simpleBreadcrumb
          title="Hear the AI Receptionist: Live Demo and Sample Calls | Glitchtune"
          description="Talk to a Glitchtune AI receptionist live in your browser or call the demo line, then read scripted calls showing what it books and when it hands over."
          canonical="https://glitchtune.com/demo"
        />

        {/* The first screen: one agent to call, and beside it the diary it writes in. */}
        <section className="sol-hero" data-theme="night" aria-labelledby="demo-h">
          <div className="w">
            <h1 className="hear__title" id="demo-h" data-tune data-intro>
              Hear the agent before you talk to us
            </h1>
            <div className="hear__first g">
              <div className="hear__copy">
                <h2 className="hear__h">Call a dental front desk</h2>
                <p className="lead">
                  Book, move or cancel a visit by voice and watch the diary change as you talk. The clinic and its patients are made up. The bookings are saved for real, in a private copy of the clinic that only you see.
                </p>
                <Btn label="Call the front desk" href={dentalAgentUrl} onClick={() => track('demo_play', { place: 'dental_agent' })} />
                <p className="hear__note">Your browser will ask for the microphone.</p>
              </div>
              <figure className="hear__shot">
                <img
                  src="/images/dental-diary.webp"
                  alt="The made-up clinic's diary: an afternoon of visits for two dentists and two hygienists, with the visit the agent just booked marked in amber."
                  width={1616}
                  height={698}
                  {...{ fetchpriority: 'high' }}
                />
                <figcaption className="data">In amber: a visit the agent moved during a sample call</figcaption>
              </figure>
            </div>
            <ul className="hear__ways">
              <li>
                <h2 className="hear__h">Talk to the agent live</h2>
                <p>A real-time voice agent, on the same engine as the agents we build. Ask it anything a caller would, interrupt it, change your mind.</p>
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    track('demo_play', { place: 'demo_page' });
                    setCallOpen(true);
                  }}
                >
                  Start a live call
                </button>
              </li>
              <li>
                <h2 className="hear__h">Rather use your phone?</h2>
                <p>Call the demo line from any phone.</p>
                <a className="link" href="tel:+12059641201" onClick={() => track('click_to_call', { place: 'demo' })}>
                  +1 (205) 964-1201
                </a>
              </li>
              <li>
                <h2 className="hear__h">Hear the five voices</h2>
                <p>Type a line and hear it read in each voice.</p>
                <a className="link" href="/#voice">
                  Voice demo on the home page
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="sec sol-talk" data-theme="paper" aria-labelledby="handoff-h">
          <div className="w g">
            <div className="sol-talk__side">
              <h2 className="h-xl" id="handoff-h" data-tune>
                When the agent should not answer
              </h2>
              <p className="lead">
                An agent that guesses loses customers. This is what a hand-off looks like: the agent recognises a question it must not answer, says so, and passes the call on with what the caller said.
              </p>
              <div className="sol-talk__rule">
                <p className="data">Your rules</p>
                <p>You set these rules with us before launch.</p>
                <p>
                  <a className="link" href="/how-it-works">
                    How an agent goes live
                  </a>
                </p>
              </div>
            </div>
            <div className="sol-talk__log">
              <Talk lines={handoff} />
              <div className="sol-done hear__passed">
                <p className="data">Transferred to the practice with a summary</p>
                <p>Rules for clinical questions are set by the practice.</p>
              </div>
              <p className="hear__label data">Scripted example, not a recording of a real call</p>
            </div>
          </div>
        </section>

        <section className="sec" data-theme="night" aria-labelledby="calls-h">
          <div className="w">
            <div className="sol-more__head">
              <h2 className="h-xl" id="calls-h" data-tune>
                Three calls, start to finish
              </h2>
              <p className="data muted">Scripted examples, not recordings of real calls</p>
            </div>
            <ul className="hear__calls">
              {scripted.map((s) => (
                <li key={s.slug}>
                  <div className="hear__call-head">
                    <h3 className="hear__h">One call on the {s.desk.toLowerCase()}</h3>
                    <a className="link" href={s.path}>
                      {s.name}
                    </a>
                  </div>
                  <Talk lines={s.talk} />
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
                  <p className="hear__person">
                    <span className="data">Goes to a person</span>
                    {s.handoff}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" data-theme="paper" aria-labelledby="own-h">
          <div className="w g">
            <h2 className="h-xl hear__own" id="own-h" data-tune>
              Hear it on your own calls
            </h2>
            <div className="hear__own-copy">
              <p>The best demo is your own line. We build a free test agent for your use case and you call it before you pay anything.</p>
              <Btn label="Get a free test agent" onClick={onCtaClick} />
              <a className="link" href="/free-test-agent">
                How the free test agent works
              </a>
            </div>
          </div>
        </section>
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
