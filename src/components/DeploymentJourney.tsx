import { useEffect, useRef, useState, useCallback } from 'react';
import { ScanSearch, Bot, Network, PhoneCall } from 'lucide-react';

const steps = [
  {
    icon: ScanSearch,
    title: 'Analyze Your Workflow',
    desc: 'We map your call flows and identify automation opportunities.',
  },
  {
    icon: Bot,
    title: 'Build Your AI Agent',
    desc: 'Custom voice agent trained on your brand, tone, and protocols.',
  },
  {
    icon: Network,
    title: 'Integrate Your Systems',
    desc: 'Plug into your CRM, calendar, and telephony infrastructure.',
  },
  {
    icon: PhoneCall,
    title: 'Launch Live Calls',
    desc: 'Go live with real-time monitoring and continuous optimization.',
  },
];

const COMET_TRAVEL_MS = 1600;
const HOLD_AT_END_MS = 1400;
const RETRACT_MS = 1600;
const PAUSE_AT_START_MS = 600;
const FORWARD_TOTAL = COMET_TRAVEL_MS * 3;
const TOTAL_CYCLE = FORWARD_TOTAL + HOLD_AT_END_MS + RETRACT_MS + PAUSE_AT_START_MS;

type Phase = 'forward' | 'hold' | 'retract' | 'pause';

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function DeploymentJourney() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>('forward');
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  const animate = useCallback((timestamp: number) => {
    if (!startRef.current) startRef.current = timestamp;
    const elapsed = timestamp - startRef.current;
    const cyclePos = elapsed % TOTAL_CYCLE;

    if (cyclePos < FORWARD_TOTAL) {
      setPhase('forward');
      setProgress(cyclePos / FORWARD_TOTAL);
    } else if (cyclePos < FORWARD_TOTAL + HOLD_AT_END_MS) {
      setPhase('hold');
      setProgress(1);
    } else if (cyclePos < FORWARD_TOTAL + HOLD_AT_END_MS + RETRACT_MS) {
      setPhase('retract');
      const retractElapsed = cyclePos - FORWARD_TOTAL - HOLD_AT_END_MS;
      setProgress(easeOut(retractElapsed / RETRACT_MS));
    } else {
      setPhase('pause');
      setProgress(0);
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  // Forward: progress 0->1, head sweeps 0->3, tail stays at 0
  // Retract: progress 0->1, head stays at 3, tail sweeps 0->3 (erases from left)
  const headPos = phase === 'forward' ? progress * 3
    : phase === 'retract' ? 3 - progress * 3
    : phase === 'hold' ? 3 : 0;

  const getSegmentState = (segIndex: number) => {
    if (phase === 'pause') {
      return { cometPos: -1, trailStart: 0, trailEnd: 0 };
    }

    if (phase === 'hold') {
      return { cometPos: -1, trailStart: 0, trailEnd: 1 };
    }

    if (phase === 'forward') {
      const segStart = segIndex;
      const trailEnd = Math.max(0, Math.min(1, headPos - segStart));
      const cometPos = (headPos >= segStart && headPos <= segStart + 1) ? headPos - segStart : -1;
      return { cometPos, trailStart: 0, trailEnd };
    }

    // Retract: headPos goes from 3 down to 0 (trail shrinks from right)
    const segStart = segIndex;
    const trailEnd = Math.max(0, Math.min(1, headPos - segStart));
    return { cometPos: -1, trailStart: 0, trailEnd };
  };

  const getStepReached = (stepIndex: number) => {
    if (phase === 'pause') return stepIndex === 0;
    if (phase === 'hold') return true;

    if (phase === 'retract') {
      // Node stays lit until the retracting head passes below it
      return stepIndex < headPos;
    }

    // Forward: node lights up when the head reaches it
    if (stepIndex === 0) return true;
    return headPos >= stepIndex;
  };

  const getStepActive = (stepIndex: number) => {
    if (phase === 'pause') return stepIndex === 0;
    if (phase === 'hold') return stepIndex === 3;

    if (phase === 'retract') {
      // The rightmost still-lit node is active during retract
      const activeIdx = Math.max(0, Math.ceil(headPos) - 1);
      return stepIndex === activeIdx && headPos > stepIndex;
    }

    // Forward: the node the comet most recently reached
    if (headPos < 0.01) return stepIndex === 0;
    const reachedIdx = Math.min(3, Math.floor(headPos));
    return stepIndex === reachedIdx;
  };

  return (
    <section aria-label="4-step AI voice agent deployment process" className="relative bg-[#0d0d0d] pt-10 pb-20 lg:pt-12 lg:pb-24 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-[#ffb800]/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 lg:mb-14">
          <p
            className="text-[11px] tracking-[0.3em] uppercase text-[#ffb800] mb-4"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
          >
            From Setup to Live Calls
          </p>
          <h2
            className="text-white text-3xl md:text-4xl leading-[1.1] mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            Your AI Deployment Journey
          </h2>
          <p
            className="text-[#777] text-sm md:text-[15px] max-w-lg mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
          >
            From conversation design to live deployment — we handle the entire workflow.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
          {/* Connector lines with comet (desktop) */}
          <div className="hidden md:block absolute top-[60px] lg:top-[68px] left-0 right-0 pointer-events-none">
            {[0, 1, 2].map((segIndex) => {
              const segLeft = `calc(${12.5 + segIndex * 25}% + 40px)`;
              const segRight = `calc(${100 - 12.5 - (segIndex + 1) * 25}% + 40px)`;
              const { cometPos, trailStart, trailEnd } = getSegmentState(segIndex);

              return (
                <div
                  key={segIndex}
                  className="absolute h-px"
                  style={{ left: segLeft, right: segRight }}
                >
                  {/* Background track */}
                  <div className="absolute inset-0 bg-[#1a1a1a]" />
                  {/* Trail */}
                  {trailEnd > trailStart && (
                    <div
                      className="absolute top-0 h-full bg-[#ffb800]/25"
                      style={{ left: `${trailStart * 100}%`, width: `${(trailEnd - trailStart) * 100}%` }}
                    />
                  )}
                  {/* Comet */}
                  {cometPos >= 0 && (
                    <div
                      className="absolute top-1/2 -translate-y-1/2"
                      style={{ left: `calc(${cometPos * 100}% - 4px)` }}
                    >
                      <div className="relative">
                        <div className="w-2 h-2 rounded-full bg-[#ffb800] shadow-[0_0_8px_rgba(255,184,0,0.9),0_0_16px_rgba(255,184,0,0.5)]" />
                        <div className="absolute top-1/2 right-full -translate-y-1/2 w-8 h-[2px] bg-gradient-to-l from-[#ffb800]/80 to-transparent rounded-full" />
                        <div className="absolute top-1/2 right-full -translate-y-1/2 w-14 h-px bg-gradient-to-l from-[#ffb800]/30 to-transparent" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            const isActive = getStepActive(i);
            const isReached = getStepReached(i);

            return (
              <div
                key={i}
                className="relative flex flex-col items-center text-center px-4 py-8 lg:py-10"
              >
                {/* Mobile connector */}
                {i > 0 && (
                  <div className="md:hidden relative w-px h-8 -mt-6 mb-2">
                    <div className="absolute inset-0 bg-[#1a1a1a]" />
                    {isReached && (
                      <div className="absolute inset-0 bg-gradient-to-b from-[#ffb800]/50 to-[#ffb800]/30" />
                    )}
                  </div>
                )}

                {/* Step number badge */}
                <div
                  className={`
                    absolute -top-1 right-1/2 translate-x-[38px] md:translate-x-[34px]
                    text-[10px] font-mono tracking-wider
                    transition-colors duration-300
                    ${isReached ? 'text-[#ffb800]' : 'text-[#333]'}
                  `}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  0{i + 1}
                </div>

                {/* Icon container */}
                <div
                  className={`
                    relative w-[80px] h-[80px] lg:w-[92px] lg:h-[92px] rounded-2xl border flex items-center justify-center
                    transition-all duration-500 ease-out mb-6 z-10
                    ${isActive
                      ? 'border-[#ffb800]/50 bg-[#0d0d0d] shadow-[0_0_40px_rgba(255,184,0,0.15)] scale-105'
                      : isReached
                        ? 'border-[#ffb800]/30 bg-[#0d0d0d] shadow-[0_0_20px_rgba(255,184,0,0.08)]'
                        : 'border-[#1a1a1a] bg-[#0d0d0d]'
                    }
                  `}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    className={`
                      transition-all duration-500
                      ${isActive ? 'text-[#ffb800]' : isReached ? 'text-[#ffb800]/70' : 'text-[#444]'}
                    `}
                  />
                  {/* Glow dot */}
                  <div
                    className={`
                      absolute -bottom-1.5 left-1/2 -translate-x-1/2
                      w-2.5 h-2.5 rounded-full
                      transition-all duration-500
                      ${isActive
                        ? 'bg-[#ffb800] shadow-[0_0_14px_rgba(255,184,0,0.7)] scale-110'
                        : isReached
                          ? 'bg-[#ffb800]/70 shadow-[0_0_8px_rgba(255,184,0,0.4)]'
                          : 'bg-[#1a1a1a] border border-[#333]'
                      }
                    `}
                  />
                </div>

                {/* Text */}
                <h3
                  className={`
                    text-sm lg:text-base font-medium mb-2 transition-colors duration-500
                    ${isReached ? 'text-white' : 'text-[#666]'}
                  `}
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[12px] lg:text-[13px] leading-relaxed text-[#555] max-w-[200px]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
