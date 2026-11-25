import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

const GLYPHS = '01/\\|_-<>[]=+#';

interface DecodeTextProps {
  text: string;
  start?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
}

export default function DecodeText({ text, start = true, delay = 0, duration = 900, className = '' }: DecodeTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !start) return;
    if (prefersReducedMotion()) {
      el.textContent = text;
      el.style.opacity = '1';
      return;
    }
    let raf = 0;
    let t0 = 0;
    const timer = window.setTimeout(() => {
      el.style.opacity = '1';
      const tick = (now: number) => {
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / duration);
        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || p >= (i + 1) / text.length) out += ch;
          else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, start, delay, duration]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" style={{ opacity: 0 }}>
        {text}
      </span>
    </span>
  );
}
