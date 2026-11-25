import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { prefersReducedMotion } from '../lib/motion';

const W = 1200;
const H = 260;
const BASE = 236;

// Relative call volume per hour, 00:00 to 24:00.
const VOLUME = [0.18, 0.14, 0.12, 0.16, 0.12, 0.15, 0.24, 0.42, 0.66, 0.84, 0.95, 0.9, 0.74, 0.8, 0.88, 0.96, 0.86, 0.7, 0.58, 0.5, 0.44, 0.38, 0.3, 0.24, 0.18];

const point = (h: number) => ({ x: (h / 24) * W, y: BASE - VOLUME[h] * 200 });

function buildPath() {
  const pts = VOLUME.map((_, h) => point(h));
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
  }
  return d;
}

const LINE = buildPath();

const metrics = [
  { hour: 3, value: 340, decimals: 0, suffix: 'ms', label: 'Avg answer time', note: '03:00. Still answered.', below: false, right: false },
  { hour: 10, value: 2.4, decimals: 1, suffix: 'M+', label: 'Calls processed', note: '10:00. Morning rush.', below: true, right: false },
  { hour: 15, value: 98.7, decimals: 1, suffix: '%', label: 'Satisfaction rate', note: '15:00. Peak hold, zero queue.', below: true, right: true },
  { hour: 21, value: 50, decimals: 0, suffix: '+', label: 'Languages supported', note: '21:00. Overseas callers.', below: false, right: true },
];

function RollingNumber({ value, decimals, suffix, start, delay }: { value: number; decimals: number; suffix: string; start: boolean; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !start) return;
    const final = `${value.toFixed(decimals)}${suffix}`;
    if (prefersReducedMotion()) { el.textContent = final; return; }
    let raf = 0;
    let t0 = 0;
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / 1400);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = `${(eased * value).toFixed(decimals)}${suffix}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [value, decimals, suffix, start, delay]);

  return <span ref={ref}>{`${value.toFixed(decimals)}${suffix}`}</span>;
}

export default function MetricsStrip() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.3);
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      aria-label="Glitchtune performance metrics"
      className={`relative bg-[#0b0b0b] border-y border-[#1c1c1c] py-16 md:py-20 px-6 lg:px-12 overflow-hidden ${isVisible ? 'is-in' : ''}`}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="gt-kicker text-[#ffb800] mb-3">The ledger / 24 hours on the line</p>
            <h2 className="gt-serif text-white text-[clamp(28px,3.4vw,44px)] leading-[1.15] max-w-xl">
              Every hour of the night, accounted for.
            </h2>
          </div>
          <p className="gt-kicker text-[#555]">Fig. 01 / Call volume, local time</p>
        </div>

        <div className="relative hidden md:block mb-8">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full h-[260px] block" aria-hidden="true">
            {Array.from({ length: 25 }).map((_, h) => (
              <line key={h} x1={(h / 24) * W} x2={(h / 24) * W} y1={BASE} y2={BASE + (h % 6 === 0 ? 14 : 6)} stroke="#2e2e2e" vectorEffect="non-scaling-stroke" />
            ))}
            <line x1="0" x2={W} y1={BASE} y2={BASE} stroke="#262626" vectorEffect="non-scaling-stroke" />
            <path
              d={LINE}
              pathLength={1}
              className="gt-draw"
              style={{ '--len': 1 } as CSSProperties}
              stroke="#ffb800"
              strokeWidth="1.5"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {metrics.map((m, i) => {
              const p = point(m.hour);
              return (
                <line
                  key={m.label}
                  x1={p.x} x2={p.x} y1={p.y} y2={BASE}
                  stroke={hover === i ? '#ffb800' : '#3a3a3a'}
                  strokeDasharray="3 4"
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: 'stroke 0.3s' }}
                />
              );
            })}
          </svg>

          {metrics.map((m, i) => {
            const p = point(m.hour);
            return (
              <div
                key={m.label}
                className="absolute"
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <span className={`absolute -left-[5px] -top-[5px] w-[10px] h-[10px] rounded-full border-2 border-[#ffb800] bg-[#0b0b0b] transition-transform duration-300 ${hover === i ? 'scale-150' : ''}`} />
                <div
                  className={`absolute w-[210px] transition-all duration-700 ${m.below ? 'top-10' : 'bottom-4'} ${m.right ? 'right-3 text-right' : 'left-3'} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
                  style={{ transitionDelay: `${600 + i * 180}ms` }}
                >
                  <div className="text-white text-[44px] leading-none tracking-[-0.03em] tabular-nums" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                    <RollingNumber value={m.value} decimals={m.decimals} suffix={m.suffix} start={isVisible} delay={600 + i * 180} />
                  </div>
                  <p className="text-[#bdbdbd] text-[13px] mt-2">{m.label}</p>
                  <p className="gt-mono text-[10px] text-[#666] mt-1 uppercase tracking-[0.12em]">{m.note}</p>
                </div>
              </div>
            );
          })}

          <div className="absolute left-0 right-0 top-full flex justify-between gt-mono text-[10px] text-[#555] mt-3">
            {['00:00', '06:00', '12:00', '18:00', '24:00'].map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>

        <dl className="md:hidden grid grid-cols-2 border-t border-l border-[#1f1f1f]">
          {metrics.map((m) => (
            <div key={m.label} className="border-r border-b border-[#1f1f1f] p-4">
              <dd className="text-white text-[32px] leading-none tracking-[-0.03em] tabular-nums" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                <RollingNumber value={m.value} decimals={m.decimals} suffix={m.suffix} start={isVisible} delay={200} />
              </dd>
              <dt className="text-[#bdbdbd] text-[13px] mt-2">{m.label}</dt>
              <p className="gt-mono text-[10px] text-[#666] mt-1 uppercase tracking-[0.12em]">{m.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
