import { lazy, Suspense, useState } from 'react';
import { Check, Mic, PhoneForwarded } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { solutions } from '../data/solutions';
import { track } from '../lib/analytics';

const CallOverlay = lazy(() => import('../components/CallOverlay'));

// The demo page: one live agent you can talk to now, and scripted calls from the solution pages.
// The scripted calls are illustrative and labelled so on the page. Add real call recordings here only with each
// caller's and client's consent, personal data removed, and a label saying what they are.
const SCRIPTED = ['dental', 'home-services', 'legal'] as const;

const handoff: [who: 'agent' | 'caller', text: string][] = [
  ['caller', 'Hi, I had a filling yesterday and my face is quite swollen this morning. Is that normal?'],
  ['agent', 'I am sorry, that sounds uncomfortable. I cannot give medical advice, so I am putting you through to the practice now. I will pass on what you told me so you do not have to repeat it.'],
  ['agent', '(to the practice) Patient had a filling yesterday, reports facial swelling this morning, asking whether it is normal.'],
];

const p = 'text-ink-2 text-base leading-[1.8]';
const link = 'text-amber underline underline-offset-4 decoration-amber/30 hover:text-[#ffd000]';

function Talk({ lines }: { lines: [who: 'agent' | 'caller', text: string][] }) {
  return (
    <ol className="space-y-3">
      {lines.map(([who, text], i) => (
        <li key={i} className={`border-l-2 pl-4 ${who === 'agent' ? 'border-amber/70' : 'border-line'}`}>
          <span className="block text-xs uppercase tracking-wider text-ink-3 mb-1">{who === 'agent' ? 'Agent' : 'Caller'}</span>
          <p className={p}>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Demo({ onCtaClick }: { onCtaClick: () => void }) {
  const [callOpen, setCallOpen] = useState(false);
  const scripted = SCRIPTED.map((slug) => solutions.find((s) => s.slug === slug)).filter((s) => s !== undefined);

  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead simpleBreadcrumb
        title="Hear the AI Receptionist: Live Demo and Sample Calls | Glitchtune"
        description="Talk to a Glitchtune AI receptionist live in your browser or call the demo line, then read scripted calls showing what it books and when it hands over."
        canonical="https://glitchtune.com/demo"
      />
      <article className="max-w-3xl mx-auto px-6">
        <header className="mb-14">
          <span className="block text-amber text-xs font-medium uppercase tracking-wider mb-6">Demo</span>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl leading-[1.1] mb-6">
            Hear the agent before you talk to us
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed">
            Talk to a live agent in your browser now. Then read example calls that show what the agent does in your systems, and the moment it hands a call to a person.
          </p>
        </header>

        <section className="mb-14 border border-line bg-night-1 p-8" aria-labelledby="live-h">
          <h2 id="live-h" className="text-white text-2xl md:text-3xl mb-4">
            Talk to the agent live
          </h2>
          <p className={`${p} mb-6`}>
            A real-time voice agent, on the same engine as the agents we build. Your browser will ask for the microphone. Ask it anything a caller would, interrupt it, change your mind.
          </p>
          <button
            type="button"
            onClick={() => {
              track('demo_play', { place: 'demo_page' });
              setCallOpen(true);
            }}
            className="inline-flex items-center gap-2 bg-amber text-night-0 font-semibold px-6 py-3 hover:bg-[#ffd000] transition-colors"
          >
            <Mic size={18} aria-hidden="true" />
            Start a live call
          </button>
          <p className="text-ink-3 text-sm mt-4">
            Rather use your phone? Call the demo line on{' '}
            <a className={link} href="tel:+12059641201" onClick={() => track('click_to_call', { place: 'demo' })}>
              +1 (205) 964-1201
            </a>
            . To type a line and hear the five voices, use the <a className={link} href="/#voice">voice demo on the home page</a>.
          </p>
        </section>

        <section className="mb-14" aria-labelledby="handoff-h">
          <h2 id="handoff-h" className="text-white text-2xl md:text-3xl mb-3">
            When the agent should not answer
          </h2>
          <p className="text-ink-3 text-sm mb-6">Scripted example. Not a recording of a real call.</p>
          <p className={`${p} mb-6`}>
            An agent that guesses loses customers. This is what a hand-off looks like: the agent recognises a question it must not answer, says so, and passes the call on with what the caller said.
          </p>
          <div className="border border-line p-6">
            <Talk lines={handoff} />
            <p className="flex items-center gap-2 text-ink-2 text-sm mt-5">
              <PhoneForwarded size={16} className="text-amber" aria-hidden="true" />
              Transferred to the practice with a summary. Rules for clinical questions are set by the practice.
            </p>
          </div>
          <p className="text-ink-3 text-sm mt-4">
            You set these rules with us before launch: <a className={link} href="/how-it-works">how an agent goes live</a>.
          </p>
        </section>

        {scripted.map((s) => (
          <section className="mb-14" key={s.slug} aria-labelledby={`call-${s.slug}`}>
            <h2 id={`call-${s.slug}`} className="text-white text-2xl md:text-3xl mb-3">
              One call on the {s.desk.toLowerCase()}
            </h2>
            <p className="text-ink-3 text-sm mb-6">Scripted example from the <a className={link} href={s.path}>{s.name.toLowerCase()} page</a>. Not a recording of a real call.</p>
            <div className="border border-line p-6">
              <Talk lines={s.talk} />
              <div className="mt-6 pt-5 border-t border-line">
                <p className="text-xs uppercase tracking-wider text-ink-3 mb-3">Done before the call ended</p>
                <ul className="space-y-2">
                  {s.done.map(([system, change]) => (
                    <li key={system} className="flex gap-2 text-ink-2 text-sm">
                      <Check size={16} className="text-amber shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <span className="text-white">{system}:</span> {change}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-ink-3 text-sm mt-4">Goes to a person: {s.handoff}</p>
          </section>
        ))}

        <aside className="border border-line bg-night-1 p-8">
          <h2 className="text-white text-2xl mb-3">Hear it on your own calls</h2>
          <p className={`${p} mb-6`}>
            The best demo is your own line. We build a free test agent for your use case and you call it before you pay anything. See <a className={link} href="/free-test-agent">how the free test agent works</a>.
          </p>
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center bg-amber text-night-0 font-semibold px-6 py-3 hover:bg-[#ffd000] transition-colors"
          >
            Get a free test agent
          </button>
        </aside>
      </article>
      {callOpen && (
        <Suspense fallback={null}>
          <div className="tw">
            <CallOverlay onClose={() => setCallOpen(false)} />
          </div>
        </Suspense>
      )}
    </div>
  );
}
