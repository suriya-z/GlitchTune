import type { CSSProperties } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

type Variant = 'pulse' | 'break' | 'flat';

const PATHS: Record<Variant, string> = {
  pulse: 'M0 20 H560 l10 -14 l12 28 l10 -22 l8 8 H1200',
  break: 'M0 20 H540 M560 14 l8 12 l6 -18 l8 14 M600 20 H1200',
  flat: 'M0 20 H1200',
};

interface SignalRuleProps {
  variant?: Variant;
  left?: string;
  right?: string;
  className?: string;
}

export default function SignalRule({ variant = 'pulse', left, right, className = '' }: SignalRuleProps) {
  const { ref, isVisible } = useScrollReveal(0.4);

  return (
    <div ref={ref} aria-hidden="true" className={`relative px-6 lg:px-12 ${isVisible ? 'is-in' : ''} ${className}`}>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-10 block">
        <path d="M0 20 H1200" stroke="#1f1f1f" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path
          d={PATHS[variant]}
          pathLength={1}
          className="gt-draw"
          style={{ '--len': 1 } as CSSProperties}
          stroke="#ffb800"
          strokeWidth="1.25"
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>
      {(left || right) && (
        <div className="flex justify-between gt-kicker text-[#5c5c5c] -mt-1">
          <span>{left}</span>
          <span>{right}</span>
        </div>
      )}
    </div>
  );
}
