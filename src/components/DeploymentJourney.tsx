import { useEffect, useRef, useState } from 'react';
import { ScanSearch, Bot, Network, PhoneCall } from 'lucide-react';

const steps = [
  { icon: ScanSearch, title: 'Analyze Your Workflow', desc: 'We map your call flows and identify automation opportunities.', patch: 'A1' },
  { icon: Bot, title: 'Build Your AI Agent', desc: 'Custom voice agent trained on your brand, tone, and protocols.', patch: 'B2' },
  { icon: Network, title: 'Integrate Your Systems', desc: 'Plug into your CRM, calendar, and telephony infrastructure.', patch: 'C3' },
  { icon: PhoneCall, title: 'Launch Live Calls', desc: 'Go live with real-time monitoring and continuous optimization.', patch: 'D4' },
];

const CABLE = 'M125 30 C 200 118, 300 118, 375 30 C 450 118, 550 118, 625 30 C 700 118, 800 118, 875 30';

export default function DeploymentJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const cableRef = useRef<SVGPathElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height * 0.7)));
      if (cableRef.current) cableRef.current.style.strokeDashoffset = String(1 - p);
      if (railRef.current) railRef.current.style.transform = `scaleY(${p})`;
      const idx = Math.min(steps.length, Math.floor(p * (steps.length - 1) + 1.0001));
      setReached((prev) => (prev === idx ? prev : idx));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="4-step AI voice agent deployment process"
      className="relative bg-[#0b0b0b] border-y border-[#1c1c1c] py-20 lg:py-28 px-6 lg:px-12 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.5]"
        aria-hidden="true"
        style={{
          backgroundImage: 'linear-gradient(#161616 1px, transparent 1px), linear-gradient(90deg, #161616 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
          <div className="lg:col-span-7">
            <p className="gt-kicker text-[#ffb800] mb-4">Wiring diagram / From setup to live calls</p>
            <h2 className="gt-serif text-white text-[clamp(36px,5vw,72px)] leading-[1.02] tracking-[-0.02em]">
              Your AI deployment journey
            </h2>
          </div>
          <p className="lg:col-span-5 text-[#8a8a8a] text-[15px] leading-[1.6] max-w-md lg:justify-self-end">
            From conversation design to live deployment, we handle the entire workflow. Four patches, one live line.
          </p>
        </div>

        <div className="relative">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="hidden md:block absolute left-0 right-0 top-0 w-full h-[120px] pointer-events-none" aria-hidden="true">
            <path d={CABLE} stroke="#232323" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
            <path
              ref={cableRef}
              d={CABLE}
              pathLength={1}
              stroke="#ffb800"
              strokeWidth="2"
              fill="none"
              strokeDasharray="1"
              strokeDashoffset="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="md:hidden absolute left-[22px] top-4 bottom-4 w-px bg-[#232323]" aria-hidden="true">
            <div ref={railRef} className="absolute inset-0 bg-[#ffb800] origin-top" style={{ transform: 'scaleY(0)' }} />
          </div>

          <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-0">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const on = i < reached;
              return (
                <li key={step.title} className="relative grid grid-cols-[44px_1fr] md:grid-cols-1 md:content-start gap-5 md:gap-0 md:px-6 md:text-center">
                  <div className="md:flex md:justify-center md:h-[60px] md:items-center">
                    <span
                      className={`relative z-10 flex items-center justify-center w-11 h-11 md:w-[44px] md:h-[44px] rounded-[3px] border transition-colors duration-500 ${
                        on ? 'border-[#ffb800] bg-[#ffb800] text-black' : 'border-[#2e2e2e] bg-[#0b0b0b] text-[#555]'
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.5} />
                      <span className={`absolute -right-1.5 -top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#0b0b0b] transition-colors duration-500 ${on ? 'bg-[#ff2d6f]' : 'bg-[#2e2e2e]'}`} />
                    </span>
                  </div>
                  <div className="md:mt-16">
                    <p className={`gt-kicker mb-3 transition-colors duration-500 ${on ? 'text-[#ffb800]' : 'text-[#4a4a4a]'}`}>
                      Step 0{i + 1} / Patch {step.patch}
                    </p>
                    <h3 className={`gt-serif text-[26px] lg:text-[30px] leading-[1.15] mb-3 transition-colors duration-500 ${on ? 'text-white' : 'text-[#666]'}`}>
                      {step.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#808080] md:max-w-[240px] md:mx-auto">{step.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
