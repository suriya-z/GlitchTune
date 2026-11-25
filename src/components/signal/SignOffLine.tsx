import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

const POINTS = 160;

export default function SignOffLine() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glitchRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    const glitch = glitchRef.current;
    if (!wrap || !path || !glitch || prefersReducedMotion()) return;

    let raf = 0;
    let target = -1;
    let cursor = -1;
    let strength = 0;
    let goal = 0;

    const render = (time: number) => {
      strength += (goal - strength) * 0.12;
      if (target >= 0) cursor = cursor < 0 ? target : cursor + (target - cursor) * 0.25;
      let main = '';
      let broken = '';
      let penDown = false;
      for (let i = 0; i <= POINTS; i++) {
        const x = (i / POINTS) * 1000;
        const d = cursor >= 0 ? Math.abs(x - cursor) : 9999;
        const near = Math.max(0, 1 - d / 90) * strength;
        const n = Math.sin(i * 12.9898 + time * 0.03) * 43758.5453;
        const jitter = (n - Math.floor(n) - 0.5) * 2;
        const y = 20 + jitter * near * 16;
        if (near > 0.55) {
          broken += `${broken ? 'L' : 'M'}${x.toFixed(1)} ${(y + jitter * 4).toFixed(1)} `;
          penDown = false;
          continue;
        }
        main += `${penDown ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `;
        penDown = true;
      }
      path.setAttribute('d', main);
      glitch.setAttribute('d', broken);
      if (strength > 0.01 || goal > 0) raf = requestAnimationFrame(render);
      else { path.setAttribute('d', 'M0 20 H1000'); glitch.setAttribute('d', ''); raf = 0; }
    };

    const kick = () => { if (!raf) raf = requestAnimationFrame(render); };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      target = ((e.clientX - r.left) / r.width) * 1000;
      goal = 1;
      kick();
    };
    const onLeave = () => { goal = 0; kick(); };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    return () => {
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className="relative py-6 cursor-crosshair">
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="w-full h-10 block overflow-visible">
        <path ref={pathRef} d="M0 20 H1000" stroke="#ffb800" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
        <path ref={glitchRef} d="" stroke="#ff2d6f" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
