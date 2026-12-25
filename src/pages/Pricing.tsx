import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Zap, Check, ShieldCheck, Gauge, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { track } from '../lib/analytics';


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
    name: 'Starter',
    setup: 997,
    monthly: 297,
    minutes: 1000,
    overage: 0.42,
    bestFor: 'Solo operators, clinics, coaches',
    gets: 'Inbound-only agent + calendar booking + basic training',
    tagline: 'One agent that answers your calls and books appointments.',
    blurb: 'Every inbound call answered and booked straight into your calendar.',
  },
  {
    id: 'full-glitch',
    name: 'Growth',
    setup: 2497,
    monthly: 697,
    minutes: 4000,
    overage: 0.28,
    bestFor: 'Growing businesses, ecom, real estate',
    gets: 'Inbound + Outbound + full sales agent + CRM sync + priority support',
    tagline: 'Answers calls, makes calls and keeps your CRM up to date.',
    blurb: 'Inbound and outbound calls, a full sales flow and every call logged in your CRM.',
    featured: true,
  },
  {
    id: 'system-overdrive',
    name: 'Scale',
    setup: 4997,
    monthly: 1497,
    minutes: 10000,
    overage: 0.19,
    bestFor: 'Call centers, high-volume teams',
    gets: 'Multi-agent system + custom flows + white-glove optimization + dedicated success manager',
    tagline: 'Several agents for a busy line, with a dedicated success manager.',
    blurb: 'Several agents share a busy line, and a success manager keeps tuning them.',
  },
  {
    id: 'empire-mode',
    name: 'Custom',
    setup: null,
    monthly: null,
    minutes: null,
    overage: null,
    bestFor: 'Large teams with custom requirements',
    gets: 'Multi-language, multi-channel or white-label, built to your requirements',
    tagline: 'Multi-language, multi-channel or white-label, priced to your volume.',
    blurb: 'Languages, channels and volume shaped around your operation.',
  },
];

const NUMERIC_PLANS = PLANS.filter(
  (p): p is Plan & { setup: number; monthly: number; minutes: number; overage: number } =>
    p.monthly !== null && p.minutes !== null && p.overage !== null && p.setup !== null
);

const currency = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 });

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

  const [minutes, setMinutes] = useState(800);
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
    <div className="pt-12 bg-night-0 min-h-screen">
      <SEOHead simpleBreadcrumb
        title="AI Receptionist Pricing and Plan Calculator | Glitchtune"
        description="Compare AI receptionist plans and calculate your bill. Starter includes 1,000 inbound minutes for $297 a month plus $997 setup after a free one-week test."
        canonical={canonicalUrl}
        page={{
          about: { '@id': 'https://glitchtune.com/#service' },
          mainEntity: {
            '@type': 'OfferCatalog',
            name: 'Managed voice agent plans with published prices',
            itemListElement: NUMERIC_PLANS.map((plan) => ({
              '@id': canonicalUrl + '#' + plan.name.toLowerCase(),
            })),
          },
        }}
        ogTitle="AI receptionist and voice agent pricing: from $297 a month plus $997 setup"
        ogDescription="Plans from $297 a month with minutes included, plus a one-time setup from $997. Test a free agent on real calls before you pay for setup or a plan."
      />


      {/* Hero */}
      <header className="relative pt-28 pb-14 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-amber mb-6 font-semibold">
            Pricing
          </span>
          <h1 data-tune="" data-intro=""
            className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6"
            data-d=""
          >
            AI receptionist and voice agent pricing: from $297 a month, plus $997 setup
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-4">
            Published prices for a managed service: we build the agent, connect it and keep it working. You test a free agent on real calls before you pay for setup or a plan.
          </p>
          <p className="text-ink-3 text-base leading-relaxed max-w-2xl mx-auto mb-10">
            Compare monthly costs with overage. For outbound calls or CRM sync, start with Growth.
          </p>
          <button
            onClick={scrollToCalculator}
            className="inline-flex items-center justify-center gap-2 bg-amber text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-amber-hot transition-all hover:shadow-[0_0_30px_rgba(255,184,0,0.25)]"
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
            <h2 className="text-white text-3xl md:text-4xl mb-3" data-d="">
              Call volume calculator: find your lowest monthly cost
            </h2>
            <p className="text-ink-2 text-base md:text-lg">
              Enter your monthly minutes to compare plans by usage before setup fees.
            </p>
          </div>

          <div className="bg-night-1 border border-line rounded-none p-6 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="md:col-span-2">
                <label className="block text-ink-2 text-sm mb-3 font-medium">
                  Expected monthly call minutes
                </label>
                <input
                  type="range"
                  min={100}
                  max={20000}
                  step={100}
                  value={minutes}
                  onChange={(e) => { setMinutes(Number(e.target.value)); setShowResult(false); }}
                  className="w-full h-11 accent-amber cursor-pointer"
                  aria-label="Expected monthly call minutes slider"
                />
                <div className="flex justify-between text-ink-3 text-xs mt-2">
                  <span>100</span>
                  <span>20,000+</span>
                </div>
              </div>
              <div>
                <label className="block text-ink-2 text-sm mb-3 font-medium">
                  Minutes
                </label>
                <input
                  type="number"
                  min={0}
                  value={minutes}
                  onChange={(e) => { setMinutes(Math.max(0, Number(e.target.value) || 0)); setShowResult(false); }}
                  className="w-full bg-night-1 border border-line rounded-none px-4 py-3 text-white text-lg focus:border-amber focus:outline-none transition-colors"
                  aria-label="Expected monthly call minutes"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-ink-2 text-sm mb-3 font-medium">
                Industry <span className="text-ink-3">(optional)</span>
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as Industry)}
                className="w-full md:w-1/2 bg-night-1 border border-line rounded-none px-4 py-3 text-white focus:border-amber focus:outline-none transition-colors"
                aria-label="Industry"
              >
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => { setShowResult(true); track('calculator_use', { calculator: 'plan', plan: result.plan.id }); }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber text-black px-8 py-4 rounded-full text-base font-bold hover:bg-amber-hot transition-all hover:shadow-[0_0_35px_rgba(255,184,0,0.35)]"
            >
              <Zap size={18} />
              Glitch My Price
            </button>

            {showResult && (
              <div className="mt-8 border-t border-line pt-8 animate-[fadeIn_0.4s_ease]">
                <div className="bg-gradient-to-br from-amber/10 to-transparent border border-amber/30 rounded-none p-6 md:p-8">
                  <div className="text-[11px] tracking-[0.25em] uppercase text-amber mb-2 font-semibold">
                    Lowest monthly cost
                  </div>
                  <div className="text-white text-3xl md:text-4xl mb-6" data-d="">
                    {result.plan.name}
                  </div>

                  {result.plan.id === 'empire-mode' ? (
                    <p className="text-ink-2 text-base mb-6">
                      Your volume is above the published plans. The Custom plan is priced to your volume, with
                      multi-language, multi-channel or white-label options.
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
                  >
                    {result.plan.id === 'empire-mode'
                      ? 'Book Your Custom Build Call'
                      : 'Get your free test agent on this plan'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
          <p className="text-center text-ink-3 text-sm mt-4">
            {showResult && result.monthlyTotal !== null
              ? `Estimated first year: ${currency(result.monthlyTotal * 12 + result.plan.setup!)} including setup at this volume every month.`
              : 'Example for 800 inbound minutes on Starter: $297 a month plus $997 setup, or $1,294 for setup and month one.'}
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4">
            <h2 className="text-white text-3xl md:text-4xl mb-3" data-d="">
              Choose your plan
            </h2>
            <p className="text-ink-2 text-base md:text-lg">
              Every plan includes building your agent and a monthly bundle of minutes. You test a free agent before you pay for either.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                id={plan.name.toLowerCase()}
                className={`relative flex flex-col rounded-none p-6 border transition-all ${
                  plan.featured
                    ? 'border-amber/50 bg-gradient-to-b from-amber/[0.07] to-night-1 shadow-[0_0_40px_rgba(255,184,0,0.08)]'
                    : 'border-line bg-night-1 hover:border-line-2'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber text-black text-[10px] tracking-[0.15em] uppercase font-bold px-3 py-1 rounded-full">
                    Recommended
                  </span>
                )}
                <h3 className="text-white text-2xl mb-1" data-d="">
                  {plan.name}
                </h3>
                <p className="text-ink-2 text-xs italic mb-5 min-h-[32px]">
                  {plan.tagline}
                </p>

                <div className="mb-5">
                  {plan.monthly !== null ? (
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-white text-4xl" data-d="">
                          {currency(plan.monthly)}
                        </span>
                        <span className="text-ink-3 text-sm">/mo</span>
                      </div>
                      <div className="text-ink-3 text-xs mt-1">
                        {currency(plan.setup!)} one-time setup
                      </div>
                    </>
                  ) : (
                    <div className="text-white text-4xl" data-d="">
                      Custom
                    </div>
                  )}
                </div>

                <ul className="space-y-2.5 mb-6 text-sm">
                  <li className="flex items-start gap-2 text-ink-2">
                    <Check size={15} className="text-amber mt-0.5 shrink-0" />
                    <span>{plan.minutes !== null ? `${plan.minutes.toLocaleString()} included minutes` : 'Minutes priced to your volume'}</span>
                  </li>
                  <li className="flex items-start gap-2 text-ink-2">
                    <Check size={15} className="text-amber mt-0.5 shrink-0" />
                    <span>{plan.overage !== null ? `$${plan.overage.toFixed(2)}/min overage` : 'Custom overage'}</span>
                  </li>
                  <li className="flex items-start gap-2 text-ink-2">
                    <Check size={15} className="text-amber mt-0.5 shrink-0" />
                    <span>{plan.gets}</span>
                  </li>
                </ul>

                <p className="text-ink-2 text-xs mb-6 leading-relaxed">
                  {plan.blurb}
                </p>
                <p className="text-ink-3 text-[11px] mb-5">
                  Best for: {plan.bestFor}
                </p>

                <button
                  onClick={onCtaClick}
                  className={`mt-auto w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-amber text-black hover:bg-amber-hot'
                      : 'border border-line-2 text-white hover:border-amber'
                  }`}
                >
                  {plan.monthly !== null ? 'Get your free test agent' : 'Talk to us'}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* The same plans as one plain table: easy to compare, and easy for search and AI answers to read. */}
          <div className="mt-14 overflow-x-auto" tabIndex={0} role="region" aria-label="Plans at a glance">
            <table className="w-full text-left text-sm border-collapse min-w-[640px]">
              <caption className="text-left text-white text-xl mb-4">Plans at a glance (US dollars)</caption>
              <thead>
                <tr className="border-b border-line-2">
                  <th scope="col" className="text-ink-3 text-xs uppercase tracking-wider py-3 pr-4">Plan</th>
                  <th scope="col" className="text-ink-3 text-xs uppercase tracking-wider py-3 px-4">Monthly</th>
                  <th scope="col" className="text-ink-3 text-xs uppercase tracking-wider py-3 px-4">One-time setup</th>
                  <th scope="col" className="text-ink-3 text-xs uppercase tracking-wider py-3 px-4">Minutes included</th>
                  <th scope="col" className="text-ink-3 text-xs uppercase tracking-wider py-3 px-4">Each extra minute</th>
                  <th scope="col" className="text-ink-3 text-xs uppercase tracking-wider py-3 pl-4">Best for</th>
                </tr>
              </thead>
              <tbody>
                {PLANS.map((plan) => (
                  <tr key={plan.id} className="border-b border-line">
                    <th scope="row" className="text-white font-semibold py-3 pr-4">{plan.name}</th>
                    <td className="text-ink-2 py-3 px-4">{plan.monthly !== null ? currency(plan.monthly) : 'Quoted'}</td>
                    <td className="text-ink-2 py-3 px-4">{plan.setup !== null ? currency(plan.setup) : 'Quoted'}</td>
                    <td className="text-ink-2 py-3 px-4">{plan.minutes !== null ? plan.minutes.toLocaleString('en-US') : 'To your volume'}</td>
                    <td className="text-ink-2 py-3 px-4">{plan.overage !== null ? `$${plan.overage.toFixed(2)}` : 'Quoted'}</td>
                    <td className="text-ink-2 py-3 pl-4">{plan.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-ink-2 text-sm mt-6 leading-relaxed">
            What the plans run:{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30 inline-block py-2" href="/ai-receptionist">AI receptionist</a>,{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30 inline-block py-2" href="/ai-phone-agent">AI phone agent</a>,{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30 inline-block py-2" href="/ai-call-automation">call automation</a> and the{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30 inline-block py-2" href="/solutions">industries we work with</a>. How call data is protected on every plan is on the{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30 inline-block py-2" href="/security">security page</a>.
          </p>
        </div>
      </section>

      {/* Why our pricing doesn't glitch */}
      <section className="px-6 md:px-12 py-16 bg-night-0 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white text-2xl md:text-3xl mb-10 text-center" data-d="">
            Why Our Pricing Doesn&rsquo;t Glitch
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: ShieldCheck, text: 'Transparent minutes. No \u201csurprise\u201d bills.' },
              { icon: Sparkles, text: 'We get paid more when you succeed: a monthly plan, plus overage only when you grow.' },
              { icon: Gauge, text: 'We tune every agent to keep calls short, and shorter calls cost you less.' },
              { icon: Check, text: 'The setup fee is paid once. Ongoing tuning is part of your monthly plan.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-night-0 border border-line rounded-none p-5">
                <item.icon size={20} className="text-amber mt-0.5 shrink-0" />
                <p className="text-ink-2 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What the setup fee pays for, and how billing works */}
      <section id="setup-fee" className="px-6 md:px-12 py-16 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white text-2xl md:text-3xl mb-4 text-center" data-d="">
            What the setup fee covers
          </h2>
          <p className="text-ink-2 text-base leading-relaxed text-center max-w-2xl mx-auto mb-10">
            The one-time setup fee pays for building your agent and getting it live. You only pay it after you have tested a free agent on real calls.
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line">
            {[
              ['Agent design', 'Your call flows, questions, answers and hand-off rules.'],
              ['Integration', 'Connecting the agent to your calendar, CRM and phone line.'],
              ['Voice setup', 'The voice, greeting and way of speaking that fit your business.'],
              ['Testing', 'Real test calls before any customer hears the agent.'],
              ['Onboarding', 'Showing your team the transcripts, hand-offs and how to ask for changes.'],
            ].map(([title, text], i) => (
              <li key={title} className="bg-night-1 p-5">
                <span className="text-amber text-xs font-semibold tabular-nums" aria-hidden="true">{`0${i + 1}`}</span>
                <h3 className="text-white text-base font-semibold mt-3 mb-2">{title}</h3>
                <p className="text-ink-2 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {[
              ['When you pay it', 'Once, when you go ahead after testing the free agent. It is not charged again each month.'],
              ['What the monthly plan covers', 'Your included minutes, hosting of the agent and ongoing tuning as your business changes.'],
              ['Busy months', `Minutes above your plan are billed at your plan\u2019s overage rate. The calculator above shows the estimate.`],
            ].map(([term, text]) => (
              <div key={term} className="border-l-2 border-amber/60 pl-4">
                <dt className="text-white text-sm font-semibold mb-1">{term}</dt>
                <dd className="text-ink-2 text-sm leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The billing questions buyers ask. Each answer repeats what this page, the FAQ or the terms already state. */}
      <section id="billing" className="px-6 md:px-12 py-16 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white text-2xl md:text-3xl mb-8 text-center" data-d="">
            Billing questions, answered up front
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {[
              ['Is there a setup fee?', 'Yes, and it is published: $997 on Starter, $2,497 on Growth and $4,997 on Scale. You pay it once, only after you have tested a free agent and decided to go ahead.'],
              ['What does a first year cost?', 'At 800 inbound minutes a month, Starter costs $4,561 in year one ($380.08 a month on average). Growth includes 4,000 minutes a month and costs $10,861 in year one.'],
              ['What if I go over my minutes?', 'Extra minutes are billed at your plan\u2019s published rate: $0.42 on Starter, $0.28 on Growth and $0.19 on Scale. We tell you before a busy month takes you over.'],
              ['Is there a contract?', 'The term, billing and cancellation terms are set out in a written service agreement, which you read before you sign anything. Ask for it on the first call.'],
              ['Who keeps the phone number?', 'You do. Ask your carrier to forward busy or unanswered calls during the free one-week test. Check forwarding charges with your carrier.'],
              ['What if the test agent does not fit?', 'Then you owe nothing. The setup fee and the plan start only if you decide to go ahead.'],
            ].map(([q, a]) => (
              <div key={q}>
                <dt className="text-white text-base font-semibold mb-2">{q}</dt>
                <dd className="text-ink-2 text-sm leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
          <p className="text-ink-2 text-sm mt-10 leading-relaxed text-center">
            How these prices compare with self-serve apps and human answering services is in our{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30 inline-block py-2" href="/ai-receptionist-cost">AI receptionist cost guide</a>.
          </p>
        </div>
      </section>

      {/* Before you pay: the free test agent */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-amber mb-5 font-semibold">
            <ShieldCheck size={16} /> Before you pay
          </div>
          <h2 className="text-white text-2xl md:text-3xl mb-5 leading-snug" data-d="">
            You test a free agent on real calls before you pay for setup or a plan.
          </h2>
          <p className="text-ink-2 text-lg">Setup is planned to take two to four weeks. Appointment booking alone can go live in under a week.</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-night-0 border-t border-line py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-white text-3xl md:text-4xl mb-8" data-d="">
            Ready to hear it on your own calls?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 bg-amber text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-amber-hot transition-all"
            >
              Get a free test agent
              <ArrowRight size={16} />
            </button>
            <button
              onClick={scrollToCalculator}
              className="inline-flex items-center gap-2 border border-line-2 text-white px-8 py-4 rounded-full text-base font-medium hover:border-amber transition-colors"
            >
              Jump to Pricing Calculator
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <div className="text-ink-2 text-[11px] tracking-[0.15em] uppercase mb-1">
        {label}
      </div>
      <div
        className={`text-xl ${highlight ? 'text-amber' : 'text-white'}`}
        data-d=""
      >
        {value}
      </div>
    </div>
  );
}
