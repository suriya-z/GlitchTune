import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Mail, Zap, Check, ShieldCheck, Gauge, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const HEADING_FONT = "'Playfair Display', serif";
const BODY_FONT = "'Inter', sans-serif";

interface PricingProps {
  onCtaClick: () => void;
}

type Industry = 'Healthcare' | 'Ecom' | 'Real Estate' | 'Call Center' | 'Other';

interface Plan {
  id: string;
  name: string;
  setup: number | null;
  monthly: number | null;
  minutes: number | null;
  overage: number | null;
  bestFor: string;
  gets: string;
  tagline: string;
  blurb: string;
  featured?: boolean;
}

const PLANS: Plan[] = [
  {
    id: 'static-fix',
    name: 'Static Fix',
    setup: 997,
    monthly: 297,
    minutes: 1000,
    overage: 0.42,
    bestFor: 'Solo operators, clinics, coaches',
    gets: 'Inbound-only agent + calendar booking + basic training',
    tagline: 'For those who just need the human glitches fixed.',
    blurb: 'Perfect first blood. Clean inbound. Calendar locked. Revenue starts flowing.',
  },
  {
    id: 'full-glitch',
    name: 'Full Glitch',
    setup: 2497,
    monthly: 697,
    minutes: 4000,
    overage: 0.28,
    bestFor: 'Growing businesses, ecom, real estate',
    gets: 'Inbound + Outbound + full sales agent + CRM sync + priority support',
    tagline: 'The sweet spot where most empires begin.',
    blurb: 'Inbound. Outbound. Full sales flow. Your competitors will think you hired an entire team.',
    featured: true,
  },
  {
    id: 'system-overdrive',
    name: 'System Overdrive',
    setup: 4997,
    monthly: 1497,
    minutes: 10000,
    overage: 0.19,
    bestFor: 'Call centers, high-volume teams',
    gets: 'Multi-agent system + custom flows + white-glove optimization + dedicated success manager',
    tagline: 'When call volume becomes a feature, not a bug.',
    blurb: 'We build a whole army of agents. You just watch the dashboard go green.',
  },
  {
    id: 'empire-mode',
    name: 'Empire Mode',
    setup: null,
    monthly: null,
    minutes: null,
    overage: null,
    bestFor: 'Big players who want world domination',
    gets: 'Full custom multi-language, multi-channel, white-label, unlimited everything',
    tagline: 'You already know who you are.',
    blurb: 'Custom everything. Unlimited scale. Let\u2019s rewrite the rules together.',
  },
];

const NUMERIC_PLANS = PLANS.filter(
  (p): p is Plan & { setup: number; monthly: number; minutes: number; overage: number } =>
    p.monthly !== null && p.minutes !== null && p.overage !== null && p.setup !== null
);

const currency = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function recommendPlan(minutes: number) {
  if (minutes > 10000) {
    return { plan: PLANS.find((p) => p.id === 'empire-mode')!, overageCost: 0, monthlyTotal: null as number | null };
  }
  const scored = NUMERIC_PLANS.map((plan) => {
    const overageMinutes = Math.max(0, minutes - plan.minutes);
    const overageCost = overageMinutes * plan.overage;
    return { plan, overageCost, monthlyTotal: plan.monthly + overageCost };
  });
  scored.sort((a, b) => a.monthlyTotal - b.monthlyTotal);
  return scored[0];
}

const INDUSTRIES: Industry[] = ['Healthcare', 'Ecom', 'Real Estate', 'Call Center', 'Other'];

export default function Pricing({ onCtaClick }: PricingProps) {
  const location = useLocation();
  const canonicalUrl = `https://glitchtune.com${location.pathname}`;

  const [minutes, setMinutes] = useState(2000);
  const [industry, setIndustry] = useState<Industry>('Other');
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const result = useMemo(() => recommendPlan(minutes), [minutes]);

  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-12 bg-[#0d0d0d] min-h-screen">
      <SEOHead
        title="AI Voice Agent Pricing & Plans | Glitchtune"
        description="Simple, predictable pricing for AI voice agents. Use the call volume calculator to find your perfect plan and lock in transparent monthly minutes with no surprise bills."
        canonical={canonicalUrl}
        ogTitle="Glitch Your Call Costs Into Pure Profit"
        ogDescription="Tell us your volume. We tell you exactly how much money you\u2019re about to print."
      />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white hover:text-[#ffb800] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium" style={{ fontFamily: BODY_FONT }}>Glitchtune</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/ai-voice-agent-services" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>Services</Link>
            <Link to="/pricing" className="text-[#ffb800] text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>Pricing</Link>
            <Link to="/faq" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>FAQ</Link>
          </div>
          <button
            onClick={onCtaClick}
            className="flex items-center gap-2 bg-[#ffb800] text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#e5a600] transition-colors"
            style={{ fontFamily: BODY_FONT }}
          >
            <Phone size={14} />
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative pt-28 pb-14 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#ffb800]/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-[#ffb800] mb-6 font-semibold" style={{ fontFamily: BODY_FONT }}>
            Pricing
          </span>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6"
            style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}
          >
            Glitch Your Call Costs Into Pure Profit
          </h1>
          <p className="text-[#999] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-4" style={{ fontFamily: BODY_FONT }}>
            Human-like AI voice agents that never sleep, never complain, and never inflate your budget.
          </p>
          <p className="text-[#777] text-base leading-relaxed max-w-2xl mx-auto mb-10" style={{ fontFamily: BODY_FONT }}>
            Tell us your volume. We tell you exactly how much money you&rsquo;re about to print.
          </p>
          <button
            onClick={scrollToCalculator}
            className="inline-flex items-center justify-center gap-2 bg-[#ffb800] text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-[#e5a600] transition-all hover:shadow-[0_0_30px_rgba(255,184,0,0.25)]"
            style={{ fontFamily: BODY_FONT }}
          >
            <Zap size={16} />
            Jump to the Calculator
          </button>
        </div>
      </header>

      {/* Calculator */}
      <section id="calculator" className="px-6 md:px-12 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-white text-3xl md:text-4xl mb-3" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
              Call Volume Calculator &mdash; Find Your Perfect Glitch
            </h2>
            <p className="text-[#999] text-base md:text-lg" style={{ fontFamily: BODY_FONT }}>
              Drag the slider. Watch the magic. No sales call required to know your number.
            </p>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="md:col-span-2">
                <label className="block text-[#ccc] text-sm mb-3 font-medium" style={{ fontFamily: BODY_FONT }}>
                  Expected monthly call minutes
                </label>
                <input
                  type="range"
                  min={100}
                  max={20000}
                  step={100}
                  value={minutes}
                  onChange={(e) => { setMinutes(Number(e.target.value)); setShowResult(false); }}
                  className="w-full accent-[#ffb800] cursor-pointer"
                  aria-label="Expected monthly call minutes slider"
                />
                <div className="flex justify-between text-[#555] text-xs mt-2" style={{ fontFamily: BODY_FONT }}>
                  <span>100</span>
                  <span>20,000+</span>
                </div>
              </div>
              <div>
                <label className="block text-[#ccc] text-sm mb-3 font-medium" style={{ fontFamily: BODY_FONT }}>
                  Minutes
                </label>
                <input
                  type="number"
                  min={0}
                  value={minutes}
                  onChange={(e) => { setMinutes(Math.max(0, Number(e.target.value) || 0)); setShowResult(false); }}
                  className="w-full bg-[#111] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white text-lg focus:border-[#ffb800] focus:outline-none transition-colors"
                  style={{ fontFamily: BODY_FONT }}
                  aria-label="Expected monthly call minutes"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-[#ccc] text-sm mb-3 font-medium" style={{ fontFamily: BODY_FONT }}>
                Industry <span className="text-[#555]">(optional)</span>
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as Industry)}
                className="w-full md:w-1/2 bg-[#111] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white focus:border-[#ffb800] focus:outline-none transition-colors"
                style={{ fontFamily: BODY_FONT }}
                aria-label="Industry"
              >
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setShowResult(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ffb800] text-black px-8 py-4 rounded-full text-base font-bold hover:bg-[#e5a600] transition-all hover:shadow-[0_0_35px_rgba(255,184,0,0.35)]"
              style={{ fontFamily: BODY_FONT }}
            >
              <Zap size={18} />
              Glitch My Price
            </button>

            {showResult && (
              <div className="mt-8 border-t border-[#1a1a1a] pt-8 animate-[fadeIn_0.4s_ease]">
                <div className="bg-gradient-to-br from-[#ffb800]/10 to-transparent border border-[#ffb800]/30 rounded-xl p-6 md:p-8">
                  <div className="text-[11px] tracking-[0.25em] uppercase text-[#ffb800] mb-2 font-semibold" style={{ fontFamily: BODY_FONT }}>
                    Your Recommended Plan
                  </div>
                  <div className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
                    {result.plan.name}
                  </div>

                  {result.plan.id === 'empire-mode' ? (
                    <p className="text-[#ccc] text-base mb-6" style={{ fontFamily: BODY_FONT }}>
                      Your volume is off the charts. Empire Mode is fully custom &mdash; unlimited minutes,
                      multi-language, multi-channel, white-label. Let&rsquo;s build your war machine.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <Stat label="Monthly" value={currency(result.plan.monthly!)} />
                      <Stat label="Setup" value={currency(result.plan.setup!)} />
                      <Stat label="Included" value={`${result.plan.minutes!.toLocaleString()} min`} />
                      <Stat
                        label="Est. overage"
                        value={result.overageCost > 0 ? `${currency(result.overageCost)}/mo` : 'None'}
                        highlight={result.overageCost > 0}
                      />
                    </div>
                  )}

                  <button
                    onClick={onCtaClick}
                    className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-sm font-bold hover:bg-[#f0f0f0] transition-colors"
                    style={{ fontFamily: BODY_FONT }}
                  >
                    {result.plan.id === 'empire-mode'
                      ? 'Book Your Custom Build Call'
                      : `Lock This Plan \u2192 Book Implementation Call`}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
          <p className="text-center text-[#666] text-sm mt-4" style={{ fontFamily: BODY_FONT }}>
            &ldquo;Most businesses stay under their included minutes. We make damn sure of it.&rdquo;
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4">
            <h2 className="text-white text-3xl md:text-4xl mb-3" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
              Choose Your Weapon of Mass Conversion
            </h2>
            <p className="text-[#999] text-base md:text-lg" style={{ fontFamily: BODY_FONT }}>
              Three ways to glitch the system. One way to stay broke. Pick wisely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl p-6 border transition-all ${
                  plan.featured
                    ? 'border-[#ffb800]/50 bg-gradient-to-b from-[#ffb800]/[0.07] to-[#0a0a0a] shadow-[0_0_40px_rgba(255,184,0,0.08)]'
                    : 'border-[#1a1a1a] bg-[#0a0a0a] hover:border-[#333]'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ffb800] text-black text-[10px] tracking-[0.15em] uppercase font-bold px-3 py-1 rounded-full" style={{ fontFamily: BODY_FONT }}>
                    Most Popular
                  </span>
                )}
                <h3 className="text-white text-2xl mb-1" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
                  {plan.name}
                </h3>
                <p className="text-[#888] text-xs italic mb-5 min-h-[32px]" style={{ fontFamily: BODY_FONT }}>
                  {plan.tagline}
                </p>

                <div className="mb-5">
                  {plan.monthly !== null ? (
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-white text-4xl" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
                          {currency(plan.monthly)}
                        </span>
                        <span className="text-[#666] text-sm" style={{ fontFamily: BODY_FONT }}>/mo</span>
                      </div>
                      <div className="text-[#777] text-xs mt-1" style={{ fontFamily: BODY_FONT }}>
                        {currency(plan.setup!)} one-time setup
                      </div>
                    </>
                  ) : (
                    <div className="text-white text-4xl" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
                      Custom
                    </div>
                  )}
                </div>

                <ul className="space-y-2.5 mb-6 text-sm" style={{ fontFamily: BODY_FONT }}>
                  <li className="flex items-start gap-2 text-[#ccc]">
                    <Check size={15} className="text-[#ffb800] mt-0.5 shrink-0" />
                    <span>{plan.minutes !== null ? `${plan.minutes.toLocaleString()} included minutes` : 'Unlimited* minutes'}</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#ccc]">
                    <Check size={15} className="text-[#ffb800] mt-0.5 shrink-0" />
                    <span>{plan.overage !== null ? `$${plan.overage.toFixed(2)}/min overage` : 'Custom overage'}</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#ccc]">
                    <Check size={15} className="text-[#ffb800] mt-0.5 shrink-0" />
                    <span>{plan.gets}</span>
                  </li>
                </ul>

                <p className="text-[#888] text-xs mb-6 leading-relaxed" style={{ fontFamily: BODY_FONT }}>
                  {plan.blurb}
                </p>
                <p className="text-[#666] text-[11px] mb-5" style={{ fontFamily: BODY_FONT }}>
                  Best for: {plan.bestFor}
                </p>

                <button
                  onClick={onCtaClick}
                  className={`mt-auto w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-[#ffb800] text-black hover:bg-[#e5a600]'
                      : 'border border-[#333] text-white hover:border-[#ffb800]'
                  }`}
                  style={{ fontFamily: BODY_FONT }}
                >
                  {plan.monthly !== null ? `Start with ${currency(plan.setup!)} Setup` : 'Talk to Us'}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Overage rate note */}
          <p className="text-center text-[#666] text-xs mt-8" style={{ fontFamily: BODY_FONT }}>
            Overage rates: Static Fix $0.42/min &middot; Full Glitch $0.28/min &middot; System Overdrive $0.19/min &middot; Empire Mode custom.
          </p>
        </div>
      </section>

      {/* Why our pricing doesn't glitch */}
      <section className="px-6 md:px-12 py-16 bg-[#080808] border-t border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white text-2xl md:text-3xl mb-10 text-center" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
            Why Our Pricing Doesn&rsquo;t Glitch
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: ShieldCheck, text: 'Transparent minutes. No \u201csurprise\u201d bills.' },
              { icon: Sparkles, text: 'We get paid more when you succeed \u2014 retainers plus overage only when you grow.' },
              { icon: Gauge, text: 'Every agent is optimized like a Formula 1 car \u2014 shorter calls mean lower cost for you.' },
              { icon: Check, text: 'Setup fee is once. Results are forever.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-5">
                <item.icon size={20} className="text-[#ffb800] mt-0.5 shrink-0" />
                <p className="text-[#ccc] text-sm leading-relaxed" style={{ fontFamily: BODY_FONT }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Glitch Guarantee */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-[#ffb800] mb-5 font-semibold" style={{ fontFamily: BODY_FONT }}>
            <ShieldCheck size={16} /> The Glitch Guarantee
          </div>
          <h2 className="text-white text-2xl md:text-3xl mb-5 leading-snug" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
            If your agent doesn&rsquo;t start handling real conversations within 72 hours of kickoff, we work for free until it does.
          </h2>
          <p className="text-[#999] text-lg" style={{ fontFamily: BODY_FONT }}>No excuses. No static.</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#060606] border-t border-[#1a1a1a] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-white text-3xl md:text-4xl mb-8" style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}>
            Ready to stop losing calls and start glitching profit?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 bg-[#ffb800] text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-[#e5a600] transition-all"
              style={{ fontFamily: BODY_FONT }}
            >
              Book Your Free System Audit Call
              <ArrowRight size={16} />
            </button>
            <button
              onClick={scrollToCalculator}
              className="inline-flex items-center gap-2 border border-[#333] text-white px-8 py-4 rounded-full text-base font-medium hover:border-[#ffb800] transition-colors"
              style={{ fontFamily: BODY_FONT }}
            >
              Jump to Pricing Calculator
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060606] border-t border-[#111] py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <span className="text-[#666] text-sm" style={{ fontFamily: BODY_FONT }}>Glitchtune</span>
            <div className="flex gap-6 flex-wrap justify-center">
              <Link to="/" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>Home</Link>
              <Link to="/pricing" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>Pricing</Link>
              <Link to="/ai-voice-agent-services" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>Services</Link>
              <Link to="/faq" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>FAQ</Link>
            </div>
          </div>
          <div className="border-t border-[#151515] pt-5 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:+12059641201" className="flex items-center gap-2 text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>
              <Phone size={13} className="text-[#ffb800]" />
              +1 (205) 964-1201
            </a>
            <a href="mailto:303suriya@gmail.com" className="flex items-center gap-2 text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: BODY_FONT }}>
              <Mail size={13} className="text-[#ffb800]" />
              303suriya@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <div className="text-[#888] text-[11px] tracking-[0.15em] uppercase mb-1" style={{ fontFamily: BODY_FONT }}>
        {label}
      </div>
      <div
        className={`text-xl ${highlight ? 'text-[#ffb800]' : 'text-white'}`}
        style={{ fontFamily: HEADING_FONT, fontWeight: 400, fontStyle: 'italic' }}
      >
        {value}
      </div>
    </div>
  );
}
