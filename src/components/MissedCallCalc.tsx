import { useState } from 'react';
import { track } from '../lib/analytics';

// The missed-call calculator itself: three numbers in, the monthly and yearly loss out. The calculator page and
// the cost guide both show it. Nothing typed here leaves the browser.
const STARTER = 297;
const SETUP = 997;
const FIRST_YEAR = STARTER * 12 + SETUP;
const WEEKS_PER_MONTH = 52 / 12;

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const num = (n: number) => (n < 10 ? n.toFixed(1).replace(/\.0$/, '') : Math.round(n).toLocaleString('en-US'));

const fields = [
  {
    id: 'missed',
    label: 'Calls you miss in a week',
    hint: 'From your phone system’s missed-call log, or your best estimate.',
    min: 0,
    max: 500,
    step: 1,
    unit: '',
  },
  {
    id: 'rate',
    label: 'Missed callers who would have become customers',
    hint: 'Of every ten callers who reach you, how many book or buy? Use that share.',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  {
    id: 'value',
    label: 'What a new customer is worth to you',
    hint: 'Revenue from one customer: one job, or a year of visits if they come back.',
    min: 0,
    max: 100000,
    step: 10,
    unit: '$',
  },
] as const;
type Id = (typeof fields)[number]['id'];

export default function MissedCallCalc({ onCtaClick }: { onCtaClick: () => void }) {
  const [v, setV] = useState<Record<Id, number>>({
    missed: 15,
    rate: 30,
    value: 600,
  });
  const [touched, setTouched] = useState(false);
  const set = (id: Id, raw: string) => {
    const f = fields.find((x) => x.id === id)!;
    const n = Math.min(f.max, Math.max(f.min, Number(raw) || 0));
    setV((old) => ({ ...old, [id]: n }));
    if (!touched) {
      setTouched(true);
      track('calculator_use', { tool: 'missed_call' });
    }
  };

  const customersMonth = v.missed * WEEKS_PER_MONTH * (v.rate / 100);
  const lostMonth = customersMonth * v.value;
  const lostYear = lostMonth * 12;
  const breakEven = v.value > 0 ? Math.ceil(FIRST_YEAR / v.value) : null;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <form className="bg-night-1 border border-line p-6 md:p-8 space-y-7" onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={`mc-${f.id}`} className="block text-white text-sm font-medium mb-1">
              {f.label}
            </label>
            <p id={`mc-${f.id}-hint`} className="text-ink-3 text-xs leading-relaxed mb-3">
              {f.hint}
            </p>
            <div className="flex items-center gap-2">
              {f.unit === '$' && (
                <span className="text-ink-2" aria-hidden="true">
                  $
                </span>
              )}
              <input
                id={`mc-${f.id}`}
                type="number"
                inputMode="numeric"
                min={f.min}
                max={f.max}
                step={f.step}
                value={v[f.id]}
                aria-describedby={`mc-${f.id}-hint`}
                onChange={(e) => set(f.id, e.target.value)}
                className="w-full min-h-11 bg-night-0 border border-line px-3 text-white text-lg tabular-nums focus:border-amber outline-none"
              />
              {f.unit === '%' && (
                <span className="text-ink-2" aria-hidden="true">
                  %
                </span>
              )}
            </div>
          </div>
        ))}
      </form>

      <div className="border border-amber/40 p-6 md:p-8 flex flex-col" aria-live="polite">
        <p className="text-ink-3 text-xs uppercase tracking-wider mb-2">Revenue at risk</p>
        <p className="text-white text-5xl md:text-6xl font-black tabular-nums mb-1">{usd(lostMonth)}</p>
        <p className="text-ink-2 text-sm mb-8">a month, or {usd(lostYear)} a year</p>
        <dl className="space-y-3 text-sm border-t border-line pt-6 mb-8">
          <div className="flex justify-between gap-4">
            <dt className="text-ink-2">Missed calls a month</dt>
            <dd className="text-white tabular-nums">{num(v.missed * WEEKS_PER_MONTH)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-2">Potential customers</dt>
            <dd className="text-white tabular-nums">{num(customersMonth)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-2">Glitchtune Starter plan</dt>
            <dd className="text-white tabular-nums">{usd(STARTER)} a month + {usd(SETUP)} setup</dd>
          </div>
        </dl>
        <p className="text-ink-2 text-sm leading-relaxed mb-6">
          {breakEven === null
            ? 'Enter the revenue per customer to compare with the first year of Starter.'
            : `At this value, ${breakEven} extra ${breakEven === 1 ? 'customer' : 'customers'} would cover ${usd(FIRST_YEAR)} in year-one fees before job costs or overages.`}
        </p>
        <button
          type="button"
          onClick={onCtaClick}
          className="mt-auto self-start min-h-11 px-6 bg-amber text-night-0 font-semibold hover:bg-[#ffd000] transition-colors"
        >
          Get your free test agent
        </button>
      </div>
    </div>
  );
}
