import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

interface VoiceSculptureProps {
  className?: string;
  intensity?: number;
}

const SAMPLES = 120;

// Speech-like envelope: drifting "syllable" bumps along the ribbon.
function envelope(x: number, t: number) {
  let e = 0.08;
  for (let k = 0; k < 4; k++) {
    const c = Math.sin(t * (0.23 + k * 0.11) + k * 1.7) * 0.75;
    const w = 0.18 + 0.06 * Math.sin(t * 0.5 + k);
    const a = 0.55 + 0.45 * Math.sin(t * (0.9 + k * 0.37) + k * 2.1);
    e += Math.max(0, a) * Math.exp(-(((x - c) / w) ** 2));
  }
  return e * (1 - x * x) ** 0.6;
}

export default function VoiceSculpture({ className = '', intensity = 1 }: VoiceSculptureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    const small = window.matchMedia('(max-width: 768px)').matches;
    const strands = small ? 14 : 24;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let amp = 1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      const p = pointer.current;
      p.x += (p.tx - p.x) * 0.05;
      p.y += (p.ty - p.y) * 0.05;
      amp += (intensityRef.current - amp) * 0.08;

      ctx.clearRect(0, 0, w, h);
      const yaw = -0.55 + Math.sin(t * 0.12) * 0.35 + p.x * 0.5;
      const pitch = 0.32 + p.y * 0.25;
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const scale = Math.min(w, h * 1.4) * 0.46;
      const focal = 3.2;

      for (let s = 0; s < strands; s++) {
        const z = (s / (strands - 1)) * 2 - 1;
        ctx.beginPath();
        let depthSum = 0;
        for (let i = 0; i <= SAMPLES; i++) {
          const x = (i / SAMPLES) * 2 - 1;
          const env = envelope(x, t + z * 0.35) * amp;
          const y = env * Math.sin(x * 22 + t * 2.2 + z * 1.4) * 0.6;
          const zz = z * 0.55 + env * Math.cos(x * 22 + t * 2.2 + z * 1.4) * 0.35;
          const rx = x * cy - zz * sy;
          const rz = x * sy + zz * cy;
          const ry = y * cp - rz * sp;
          const rz2 = y * sp + rz * cp;
          const k = focal / (focal + rz2);
          const px = w / 2 + rx * scale * k;
          const py = h / 2 + ry * scale * k;
          depthSum += rz2;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const depth = depthSum / (SAMPLES + 1);
        const front = Math.max(0, Math.min(1, 0.5 - depth * 0.6));
        const isSpine = s === Math.floor(strands / 2);
        ctx.strokeStyle = isSpine ? 'rgba(255,255,255,0.9)' : `rgba(255,184,0,${0.12 + front * 0.7})`;
        ctx.lineWidth = isSpine ? 1.2 : 0.6 + front * 0.9;
        ctx.stroke();
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    });

    resize();
    io.observe(canvas);
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    if (!small) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block w-full h-full ${className}`} />;
}
