import { useState, useEffect, useRef, useCallback } from "react";
import {
  Mic,
  MicOff,
  PhoneOff,
  RotateCcw,
  Waves,
  Volume2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import { useVoiceAgent } from "../hooks/useVoiceAgent";

const AGENT_PHONE = "+1 (240) 594-8535";

function formatTime(s: number) {
  return `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
}

const BAR_COUNT = 30;

function LiveWaveform({
  micLevel,
  speaking,
  listening,
}: {
  micLevel: number;
  speaking: boolean;
  listening: boolean;
}) {
  const barsRef = useRef<Array<HTMLDivElement | null>>([]);
  const levelRef = useRef(0);
  const stateRef = useRef({ micLevel, speaking, listening });
  stateRef.current = { micLevel, speaking, listening };

  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      const { micLevel: level, speaking: spk, listening: lsn } = stateRef.current;
      levelRef.current += (level - levelRef.current) * 0.12;
      const smoothLevel = levelRef.current;

      for (let i = 0; i < BAR_COUNT; i++) {
        const el = barsRef.current[i];
        if (!el) continue;
        const center = (BAR_COUNT - 1) / 2;
        const dist = Math.abs(i - center) / center || 0;
        const envelope = 1 - dist * 0.75;

        let h: number;
        let alpha: number;
        let gold: boolean;

        if (spk) {
          const wave =
            Math.sin(now * 0.006 + i * 0.62) * 0.55 +
            Math.sin(now * 0.011 + i * 0.23) * 0.45;
          h = 0.3 + (0.5 + 0.5 * wave) * 0.7 * envelope;
          alpha = 0.95 - dist * 0.35;
          gold = true;
        } else if (lsn) {
          const jitter = 0.7 + 0.3 * Math.sin(now * 0.008 + i * 1.7);
          h = 0.12 + smoothLevel * envelope * jitter * 1.6;
          alpha = 0.35 + smoothLevel * 0.6 - dist * 0.15;
          gold = false;
        } else {
          h = 0.14 + 0.08 * (0.5 + 0.5 * Math.sin(now * 0.003 + i * 0.45));
          alpha = 0.25;
          gold = false;
        }

        const heightPct = Math.min(1, Math.max(0.06, h)) * 100;
        el.style.height = `${heightPct}%`;
        el.style.backgroundColor = gold
          ? `rgba(255, 184, 0, ${Math.max(0.1, alpha)})`
          : `rgba(255, 255, 255, ${Math.max(0.08, alpha)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden
      className="flex items-center justify-center gap-[3px] h-12 w-full max-w-[280px] mx-auto"
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
          className="w-[3px] rounded-full"
          style={{ height: "10%", backgroundColor: "rgba(255,255,255,0.15)" }}
        />
      ))}
    </div>
  );
}

function TypewriterTranscript({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const prevRef = useRef("");

  useEffect(() => {
    if (text === prevRef.current) return;
    const base =
      text.startsWith(prevRef.current) && prevRef.current.length > 0
        ? prevRef.current
        : "";
    const newPart = base ? text.slice(base.length) : text;
    if (!base) setDisplayed("");
    let i = 0;
    prevRef.current = text;
    const interval = setInterval(() => {
      if (i < newPart.length) {
        i++;
        setDisplayed(base + newPart.slice(0, i));
      } else {
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [text]);

  if (!displayed) return null;

  const typing = displayed.length < (text?.length || 0);

  return (
    <div className="w-full mt-6 call-fade-in">
      <div className="flex items-start gap-2.5 bg-white/[0.05] border border-white/[0.07] rounded-2xl px-4 py-3">
        <Volume2 size={13} className="text-[#ffb800] flex-shrink-0 mt-[3px]" />
        <p className="text-white/75 text-[13px] leading-relaxed text-left">
          {displayed}
          {typing && (
            <span className="inline-block w-[2px] h-3 bg-[#ffb800] ml-0.5 animate-pulse align-middle" />
          )}
        </p>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
  variant = "dark",
  ariaLabel,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  variant?: "dark" | "danger" | "gold-outline";
  ariaLabel?: string;
}) {
  const base =
    "relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-250 active:scale-95";
  const styles = {
    dark: "bg-white/[0.07] text-white/80 hover:bg-white/[0.12] border border-white/[0.08]",
    danger:
      "bg-red-500 text-white hover:bg-red-600 shadow-[0_0_24px_rgba(239,68,68,0.28)] hover:shadow-[0_0_32px_rgba(239,68,68,0.4)]",
    "gold-outline":
      "bg-transparent text-[#ffb800] border border-[#ffb800]/35 hover:bg-[#ffb800]/10 hover:border-[#ffb800]/60",
  }[variant];

  return (
    <div className="flex flex-col items-center gap-2 w-[76px]">
      <button onClick={onClick} aria-label={ariaLabel ?? label} className={`${base} ${styles}`}>
        {icon}
      </button>
      <span className="text-[10px] text-[#aaa] font-medium tracking-[0.14em] uppercase select-none">
        {label}
      </span>
    </div>
  );
}

export default function CallOverlay({ onClose }: { onClose: () => void }) {
  const {
    state,
    isMuted,
    isAgentSpeaking,
    duration,
    transcript,
    micLevel,
    connect,
    disconnect,
    toggleMute,
  } = useVoiceAgent();

  const hasConnectedRef = useRef(false);

  const startCall = useCallback(async () => {
    if (hasConnectedRef.current) return;
    hasConnectedRef.current = true;
    await connect();
  }, [connect]);

  useEffect(() => {
    startCall();
  }, [startCall]);

  const handleHangUp = useCallback(() => {
    disconnect();
    setTimeout(onClose, 1100);
  }, [disconnect, onClose]);

  const handleRetry = useCallback(() => {
    connect();
  }, [connect]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (state === "active" || state === "connecting") {
        disconnect();
      }
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, disconnect, onClose]);

  const isTerminal = state === "ended" || state === "error" || state === "mic-denied";
  const listening = state === "active" && !isMuted && !isAgentSpeaking;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm call-overlay-in"
        onClick={isTerminal ? onClose : undefined}
      />
      {/* Ambient gold glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 420px 340px at 50% 46%, rgba(255,184,0,0.07), transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[360px] call-card-in">
        {/* Gold gradient border shell */}
        <div
          className="rounded-[28px] p-px"
          style={{
            background:
              "linear-gradient(160deg, rgba(255,184,0,0.35), rgba(255,255,255,0.07) 30%, rgba(255,255,255,0.04) 70%, rgba(255,184,0,0.15) 100%)",
          }}
        >
          <div
            className="rounded-[27px] overflow-hidden relative max-h-[calc(100dvh-32px)] overflow-y-auto custom-scrollbar"
            style={{
              background: "linear-gradient(180deg, #151515 0%, #0d0d0d 100%)",
              boxShadow:
                "0 24px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            {/* Top hairline shimmer */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#ffb800]/40 to-transparent" />

            {/* Encrypted chip */}
            <div className="flex justify-center pt-5">
              <div className="flex items-center gap-1.5 text-[10px] tracking-[0.14em] uppercase text-[#aaa] select-none">
                <Waves size={14} className="text-[#ffb800]" />
                GlitchTune · Voice experience
              </div>
            </div>

            <div className="flex flex-col items-center px-7 pt-6 pb-5">
              {/* Orb avatar */}
              <div className="relative w-[104px] h-[104px] mb-5">
                {/* Expanding pulse rings while connecting */}
                {state === "connecting" &&
                  [0, 1, 2].map((i) => (
                    <div
                      key={i}
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-[#ffb800]/25"
                      style={{ animation: `callRing 2.2s ease-out infinite ${i * 0.7}s` }}
                    />
                  ))}

                {/* Rotating gold arc while agent speaks */}
                {state === "active" && isAgentSpeaking && (
                  <div className="absolute -inset-[6px] rounded-full overflow-hidden">
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        background:
                          "conic-gradient(from 0deg, transparent 0%, rgba(255,184,0,0.9) 18%, transparent 40%, transparent 55%, rgba(255,184,0,0.4) 70%, transparent 92%)",
                        animation: "callSpin 2.6s linear infinite",
                        filter: "blur(2px)",
                      }}
                    />
                  </div>
                )}

                {/* Breathing halo */}
                <div
                  aria-hidden
                  className="absolute -inset-[6px] rounded-full bg-[#ffb800]/10 transition-transform duration-150"
                  style={{
                    transform: `scale(${
                      state === "active" && isAgentSpeaking
                        ? 1.08
                        : 1 + micLevel * 0.14
                    })`,
                    opacity: state === "active" ? 1 : state === "connecting" ? 0.7 : 0.35,
                  }}
                />

                {/* Ring + face */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ffc233] via-[#ffb800] to-[#8f6600] p-[2.5px]">
                  <div className="w-full h-full rounded-full bg-[#0f0f11] flex items-center justify-center relative overflow-hidden">
                    <span
                      className="text-[#ffb800] select-none"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      <Waves size={36} strokeWidth={1.5} aria-hidden />
                    </span>
                  </div>
                </div>

                {/* Status dot */}
                {(state === "active" || state === "ended") && (
                  <div className="absolute bottom-[3px] right-[3px] w-[18px] h-[18px] rounded-full bg-[#0f0f11] flex items-center justify-center">
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        state === "active" ? "bg-emerald-400 animate-pulse" : "bg-white/30"
                      }`}
                    />
                  </div>
                )}
              </div>

              {/* Identity */}
              <h3 className="text-white text-[32px] tracking-tight leading-[1.2] mb-2" style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontWeight: 400 }}>
                GlitchTune AI
              </h3>
              <p className="text-[#aaa] text-[12px] font-mono tracking-[0.12em] mb-3">
                {AGENT_PHONE}
              </p>

              {/* Status line */}
              <div className="flex items-center gap-1.5 min-h-[18px] mb-5">
                {state === "connecting" && (
                  <span className="text-[#ffb800]/90 text-[11px] font-medium tracking-[0.2em] uppercase animate-pulse">
                    Connecting
                  </span>
                )}
                {state === "active" && (
                  <>
                    <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-emerald-400/90">
                      {isMuted ? "Muted" : isAgentSpeaking ? "Agent speaking" : "Listening"}
                    </span>
                    <span className="text-white/15 mx-0.5">·</span>
                    <span className="text-white/50 text-[12px] font-mono tabular-nums">
                      {formatTime(duration)}
                    </span>
                  </>
                )}
                {state === "ended" && (
                  <span className="text-[#aaa] text-[11px] font-medium tracking-[0.2em] uppercase">
                    Call ended
                  </span>
                )}
                {state === "error" && (
                  <span className="text-red-400/90 text-[11px] font-medium tracking-[0.2em] uppercase">
                    Connection failed
                  </span>
                )}
                {state === "mic-denied" && (
                  <span className="text-amber-400/90 text-[11px] font-medium tracking-[0.2em] uppercase">
                    Microphone blocked
                  </span>
                )}
              </div>

              {/* Waveform */}
              {(state === "connecting" || state === "active") && (
                <LiveWaveform
                  micLevel={micLevel}
                  speaking={state === "active" && isAgentSpeaking}
                  listening={listening}
                />
              )}

              {/* Terminal states */}
              {state === "ended" && (
                <div className="flex flex-col items-center call-fade-in">
                  <CheckCircle2 size={30} className="text-emerald-400/80 mb-3" strokeWidth={1.6} />
                  <p className="text-[#aaa] text-[10px] uppercase tracking-[0.2em] mb-1">
                    Call duration
                  </p>
                  <p className="text-white text-[26px] font-light font-mono tabular-nums leading-none">
                    {formatTime(duration)}
                  </p>
                </div>
              )}

              {state === "error" && (
                <div className="flex flex-col items-center text-center call-fade-in">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/15 flex items-center justify-center mb-3">
                    <AlertCircle size={20} className="text-red-400" strokeWidth={1.7} />
                  </div>
                  <p className="text-white/60 text-[13px] leading-relaxed max-w-[240px]">
                    We couldn't reach the voice agent. Check your connection and try again.
                  </p>
                </div>
              )}

              {state === "mic-denied" && (
                <div className="flex flex-col items-center text-center call-fade-in">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/15 flex items-center justify-center mb-3">
                    <MicOff size={20} className="text-amber-400" strokeWidth={1.7} />
                  </div>
                  <p className="text-white/60 text-[13px] leading-relaxed max-w-[250px]">
                    Microphone access is blocked. Allow it in your browser settings, then try again.
                  </p>
                </div>
              )}

              {/* Transcript */}
              {state === "active" && transcript && (
                <TypewriterTranscript text={transcript} />
              )}
            </div>

            {/* Actions */}
            <div className="px-6 pb-7 pt-2">
              <div className="flex items-center justify-center gap-4">
                {state === "active" && (
                  <>
                    <ActionButton
                      icon={isMuted ? <MicOff size={19} /> : <Mic size={19} />}
                      label={isMuted ? "Unmute" : "Mute"}
                      onClick={toggleMute}
                      variant={isMuted ? "gold-outline" : "dark"}
                      ariaLabel={isMuted ? "Unmute microphone" : "Mute microphone"}
                    />
                    <ActionButton
                      icon={<PhoneOff size={20} />}
                      label="End"
                      onClick={handleHangUp}
                      variant="danger"
                      ariaLabel="End call"
                    />
                  </>
                )}
                {state === "connecting" && (
                  <ActionButton
                    icon={<PhoneOff size={20} />}
                    label="Cancel"
                    onClick={onClose}
                    variant="danger"
                    ariaLabel="Cancel call"
                  />
                )}
                {state === "ended" && (
                  <ActionButton
                    icon={<CheckCircle2 size={19} />}
                    label="Done"
                    onClick={onClose}
                    variant="dark"
                    ariaLabel="Close"
                  />
                )}
                {(state === "error" || state === "mic-denied") && (
                  <>
                    <ActionButton
                      icon={<RotateCcw size={18} />}
                      label="Retry"
                      onClick={handleRetry}
                      variant="gold-outline"
                      ariaLabel="Retry call"
                    />
                    <ActionButton
                      icon={<X size={19} />}
                      label="Close"
                      onClick={onClose}
                      variant="dark"
                      ariaLabel="Close"
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes callRing {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(1.55); opacity: 0; }
        }
        @keyframes callSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes callOverlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes callCardIn {
          from { opacity: 0; transform: translateY(14px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes callFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .call-overlay-in { animation: callOverlayIn 0.35s ease-out both; }
        .call-card-in { animation: callCardIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .call-fade-in { animation: callFadeIn 0.4s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .call-overlay-in, .call-card-in, .call-fade-in { animation: none; }
        }
      `}</style>
    </div>
  );
}
