import { useRef, useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';

interface SlideToAnswerProps {
  onAnswer: () => void;
  label?: string;
}

const THUMB = 52;

export default function SlideToAnswer({ onAnswer, label = 'Slide to call now' }: SlideToAnswerProps) {
  const trackRef = useRef<HTMLButtonElement>(null);
  const drag = useRef({ startX: 0, moved: 0, active: false });
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  const maxOffset = () => (trackRef.current ? trackRef.current.clientWidth - THUMB - 8 : 200);

  const finish = (answered: boolean) => {
    drag.current.active = false;
    setDragging(false);
    if (answered) {
      setOffset(maxOffset());
      window.setTimeout(() => { onAnswer(); setOffset(0); }, 220);
    } else {
      setOffset(0);
    }
  };

  return (
    <button
      ref={trackRef}
      type="button"
      aria-label="Call now"
      data-dragging={dragging}
      className="gt-answer-track group relative flex items-center h-[60px] w-full max-w-[320px] rounded-full border border-[#2a2a2a] bg-[#111] hover:border-[#ffb800]/60 transition-colors select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffb800]"
      onPointerDown={(e) => {
        drag.current = { startX: e.clientX, moved: 0, active: true };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current.active) return;
        const dx = Math.max(0, Math.min(maxOffset(), e.clientX - drag.current.startX));
        drag.current.moved = Math.max(drag.current.moved, Math.abs(e.clientX - drag.current.startX));
        if (drag.current.moved > 4) setDragging(true);
        setOffset(dx);
      }}
      onPointerUp={() => {
        if (!drag.current.active) return;
        const wasClick = drag.current.moved <= 4;
        finish(wasClick || offset > maxOffset() * 0.7);
      }}
      onPointerCancel={() => finish(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onAnswer();
        }
      }}
    >
      <span
        className="absolute left-1 top-1 bottom-1 rounded-full bg-[#ffb800]/10"
        style={{ width: offset + THUMB }}
        aria-hidden="true"
      />
      <span
        className="gt-answer-thumb absolute left-1 top-1 flex items-center justify-center rounded-full bg-[#ffb800] text-black"
        style={{ width: THUMB, height: THUMB, transform: `translateX(${offset}px)` }}
        aria-hidden="true"
      >
        <Phone size={18} className="gt-btn-phone-ring" />
      </span>
      <span className="relative flex-1 pl-[68px] pr-5 flex items-center justify-between gap-3" aria-hidden="true">
        <span className="gt-answer-hint text-[12px] tracking-[0.16em] uppercase font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
          {label}
        </span>
        <ArrowRight size={14} className="text-[#555] group-hover:text-[#ffb800] transition-colors" />
      </span>
    </button>
  );
}
