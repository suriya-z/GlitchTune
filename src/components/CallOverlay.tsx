import { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, PhoneOff, RotateCcw, CheckCircle2, X } from "lucide-react";
import { useVoiceAgent } from "../hooks/useVoiceAgent";
import VoiceSculpture from "./signal/VoiceSculpture";

const AGENT_PHONE = "+1 (240) 594-8535";

function formatTime(s: number) {
  return `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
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
    <div className="w-full call-fade-in">
      <div className="grid grid-cols-[56px_1fr] gap-3 border-t border-[#1f1f1f] pt-4">
        <span className="gt-kicker text-[#ffb800] pt-1">Agent</span>
        <p className="gt-serif text-white text-[17px] leading-[1.45] text-left">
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
    "gt-btn-glow relative w-14 h-14 rounded-full flex items-center justify-center";
  const styles = {
    dark: "bg-[#161616] text-white border border-[#2a2a2a] hover:border-[#444]",
    danger: "bg-[#ff2d6f] text-white hover:bg-[#ff4a83]",
    "gold-outline": "bg-transparent text-[#ffb800] border border-[#ffb800]/50 hover:border-[#ffb800]",
  }[variant];

  return (
    <div className="flex flex-col items-center gap-2 w-[76px]">
      <button onClick={onClick} aria-label={ariaLabel ?? label} className={`${base} ${styles}`}>
        {icon}
      </button>
      <span className="gt-kicker text-[10px] text-[#8a8a8a] select-none">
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

  const intensity =
    state === "active"
      ? isAgentSpeaking
        ? 0.8
        : 0.15 + Math.min(1, micLevel * 2.2) * 0.65
      : state === "connecting"
        ? 0.3
        : 0.08;

  const status =
    state === "connecting"
      ? { text: "Ringing", color: "text-[#ffb800]" }
      : state === "active"
        ? { text: isMuted ? "Muted" : isAgentSpeaking ? "Agent speaking" : "Listening", color: "text-white" }
        : state === "ended"
          ? { text: "Call ended", color: "text-[#8a8a8a]" }
          : state === "error"
            ? { text: "Line dropped", color: "text-[#ff2d6f]" }
            : { text: "Microphone blocked", color: "text-[#ff2d6f]" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Live call with GlitchTune AI">
      <div
        className="absolute inset-0 bg-[#0a0a0a]/95 call-overlay-in"
        onClick={isTerminal ? onClose : undefined}
      />

      <div className="relative z-10 w-full max-w-[380px] call-card-in">
        <div className="relative bg-[#0d0d0d] border border-[#262626] rounded-[6px] max-h-[calc(100dvh-32px)] overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between px-5 h-11 border-b border-[#1f1f1f] gt-kicker text-[#6b6b6b]">
            <span className="flex items-center gap-2">
              <span className={state === "active" ? "gt-onair" : "w-1.5 h-1.5 rounded-full bg-[#333]"} />
              <span className={state === "active" ? "text-white" : ""}>{state === "active" ? "On air" : "Line 01"}</span>
            </span>
            <span className="gt-mono tabular-nums text-white/80">
              {state === "active" || state === "ended" ? formatTime(duration) : "--:--"}
            </span>
          </div>

          <div className="relative h-[180px] border-b border-[#1f1f1f] overflow-hidden" aria-hidden>
            <div className={`absolute inset-x-[-10%] inset-y-0 transition-opacity duration-700 ${isTerminal ? "opacity-30" : "opacity-100"}`}>
              <VoiceSculpture intensity={intensity} />
            </div>
            <div className="absolute left-5 bottom-3 right-5 flex justify-between gt-kicker text-[10px] text-[#555]">
              <span>Voice / live</span>
              <span>{state === "active" && isAgentSpeaking ? "Out" : "In"}</span>
            </div>
          </div>

          <div className="flex flex-col px-6 pt-6 pb-5 gap-5">
            <div>
              <p className={`gt-kicker mb-2 ${status.color} ${state === "connecting" ? "animate-pulse" : ""}`} aria-live="polite">
                {status.text}
              </p>
              <h3 className="gt-serif text-white text-[34px] leading-[1.1] tracking-[-0.01em]">GlitchTune AI</h3>
              <p className="gt-mono text-[#7a7a7a] text-[12px] tracking-[0.08em] mt-1">{AGENT_PHONE}</p>
            </div>

            {state === "ended" && (
              <div className="call-fade-in border-t border-[#1f1f1f] pt-4 flex items-baseline justify-between">
                <span className="gt-kicker text-[#6b6b6b]">Call duration</span>
                <span className="gt-mono text-white text-[26px] tabular-nums leading-none">{formatTime(duration)}</span>
              </div>
            )}

            {state === "error" && (
              <p className="call-fade-in border-t border-[#1f1f1f] pt-4 text-[#9a9a9a] text-[14px] leading-[1.6]">
                We couldn't reach the voice agent. Check your connection and try again.
              </p>
            )}

            {state === "mic-denied" && (
              <p className="call-fade-in border-t border-[#1f1f1f] pt-4 text-[#9a9a9a] text-[14px] leading-[1.6]">
                Microphone access is blocked. Allow it in your browser settings, then try again.
              </p>
            )}

            {state === "active" && transcript && <TypewriterTranscript text={transcript} />}
          </div>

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

      <style>{`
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
