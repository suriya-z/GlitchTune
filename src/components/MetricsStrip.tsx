import { useEffect, useRef, useState } from 'react';

const metrics = [
  { value: 2.4, suffix: 'M+', label: 'Calls Processed', prefix: '' },
  { value: 98.7, suffix: '%', label: 'Satisfaction Rate', prefix: '' },
  { value: 340, suffix: 'ms', label: 'Avg Latency', prefix: '' },
  { value: 50, suffix: '+', label: 'Languages Supported', prefix: '' },
];

function AnimatedNumber({ value, suffix, prefix, finalText }: { value: number; suffix: string; prefix: string; finalText: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(eased * value);
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  const formatted = value >= 100
    ? Math.round(display).toLocaleString()
    : display.toFixed(1);

  return (
    <div ref={ref}>
      <span aria-label={finalText} className="text-white text-3xl md:text-4xl font-bold tabular-nums" style={{ fontFamily: "'Barlow', sans-serif" }}>
        {prefix}{formatted}{suffix}
      </span>
    </div>
  );
}

export default function MetricsStrip() {
  return (
    <section aria-label="Glitchtune performance metrics" className="relative bg-[#080808] py-16 px-6 overflow-hidden">
      <div className="gt-gradient-border-top absolute top-0 left-0 right-0 h-[1px]" />
      <div className="gt-gradient-border-bottom absolute bottom-0 left-0 right-0 h-[1px]" />
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {metrics.map((m, i) => (
            <div key={m.label} className="text-center gt-metric-item" style={{ animationDelay: `${i * 100}ms` }}>
              <AnimatedNumber value={m.value} suffix={m.suffix} prefix={m.prefix} finalText={`${m.prefix}${m.value}${m.suffix} ${m.label}`} />
              <p className="text-[#808080] text-sm mt-2 tracking-wide">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
