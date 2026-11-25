import { useEffect, useRef } from 'react';
import { formatTimecode } from '../../lib/motion';

const CALL_LENGTH_SECONDS = 4 * 60 + 12;

export default function TimecodeRail() {
  const fillRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
      if (codeRef.current) codeRef.current.textContent = formatTimecode(p * CALL_LENGTH_SECONDS);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hidden xl:flex fixed left-0 top-0 bottom-0 w-14 z-[15] pointer-events-none flex-col items-center pt-28 pb-10">
      <span className="gt-kicker text-[#4a4a4a] [writing-mode:vertical-rl] rotate-180 mb-4">Line 01</span>
      <div className="relative flex-1 w-px bg-[#1c1c1c]">
        <div ref={fillRef} className="absolute inset-0 origin-top bg-[#ffb800]" style={{ transform: 'scaleY(0)' }} />
      </div>
      <span ref={codeRef} className="gt-mono text-[10px] text-[#ffb800] mt-4 [writing-mode:vertical-rl] rotate-180 tabular-nums">
        00:00:00
      </span>
    </div>
  );
}
