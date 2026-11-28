// The concept's driver: every <canvas data-signal> is a piece of the phone line.
// One value, `tune`, runs each of them: 0 is static (a call nobody answers), 1 is a clean voice.
//   - a line tunes in as it rises into view (scroll)
//   - the pointer near a line breaks it up again (interference)
//   - the page transition jams every line, the voice demo makes its line speak louder
//   - at rest the voice keeps moving: the concept never freezes
// Everything runs on the GSAP ticker; lines off screen are skipped; reduced motion draws one still frame.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';

type Line = {
  el: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  id: string;
  fixed?: number;
  weight: number;
  w: number;
  h: number;
  tune: number;
  hold: boolean;
  visible: boolean;
  color: string;
  seed: number;
};

let lines: Line[] = [];
let running = false;
let frame = 0;
let jam = 0;
let voice = 0;
let voiceTarget = 0;
const pinned = new Map<string, number>();
const edges = new Map<string, number>();
const pointer = { x: -9999, y: -9999 };

/** 1 while a page transition covers the screen. */
export const setJam = (v: number) => {
  jam = v;
};
/** The voice demo is speaking. */
export const setVoice = (on: boolean) => {
  voiceTarget = on ? 1 : 0;
};
/** A section can drive a line itself (the call stage ties it to the call's progress). */
export const pinTune = (id: string, v: number | null) => {
  if (v === null) pinned.delete(id);
  else pinned.set(id, v);
};
/** Tune a line only up to a point along its length (0 to 1): tone before the edge, static after it. */
export const pinEdge = (id: string, v: number | null) => {
  if (v === null) edges.delete(id);
  else edges.set(id, v);
};
/** The hero line waits as static until the intro starts. */
export const releaseIntro = () => {
  lines.forEach((l) => (l.hold = false));
};

const rnd = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));

function size(l: Line) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = l.el.getBoundingClientRect();
  l.w = r.width;
  l.h = r.height;
  l.el.width = Math.round(r.width * dpr);
  l.el.height = Math.round(r.height * dpr);
  l.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function draw(l: Line, t: number, rect: DOMRect | null) {
  const { ctx, w, h } = l;
  ctx.clearRect(0, 0, w, h);
  const mid = h / 2;
  const amp = h * 0.44;
  const base = clamp(1 - l.tune + jam);
  const edge = edges.get(l.id);
  const edgeX = edge === undefined ? -1 : edge >= 1 ? w + 60 : edge * w;
  const tick = Math.floor(t * 24); // static flickers at film rate
  const gain = 0.62 + voice * 0.38 * (l.id === 'voice' ? 1 : 0.25);
  const px = rect ? pointer.x - rect.left : -9999;
  const near = rect ? clamp(1 - Math.abs(pointer.y - (rect.top + mid)) / (h * 0.9)) : 0;
  const step = 3;
  ctx.beginPath();
  for (let x = 0; x <= w + step; x += step) {
    const u = x / 150;
    // a voice: syllables (the envelope) travelling along the line
    const env = 0.22 + 0.78 * Math.pow(Math.abs(Math.sin(u * 0.52 - t * 0.6 + l.seed)), 1.6);
    const tone = env * (Math.sin(u * 5.3 + t * 2.2) * 0.55 + Math.sin(u * 11.9 - t * 3.3) * 0.3 + Math.sin(u * 23.1 + t * 5.1) * 0.15);
    let k = base;
    if (edgeX >= 0) k = clamp(jam + clamp((x - edgeX) / 28 + 0.5));
    if (near > 0) {
      const dx = x - px;
      k = clamp(k + Math.exp(-(dx * dx) / 24000) * near);
    }
    const noise = (rnd(x * 0.731 + tick * 7.77 + l.seed) - 0.5) * 1.7;
    const y = mid + ((1 - k) * tone * gain + k * noise) * amp;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = l.color;
  ctx.lineWidth = Math.max(1.5, l.weight * Math.min(1, w / 1100)); // a heavy line thins on a narrow screen
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function tick(time: number, deltaMs: number) {
  if (!lines.length) return;
  frame++;
  const dt = Math.min(deltaMs / 1000, 0.05);
  voice += (voiceTarget - voice) * (1 - Math.pow(0.9, dt * 60));
  const vh = window.innerHeight;
  for (const l of lines) {
    if (!l.visible) continue;
    const rect = l.el.getBoundingClientRect();
    if (frame % 15 === 0) l.color = getComputedStyle(l.el).color;
    const fixed = pinned.get(l.id) ?? l.fixed;
    // a line locks in as it climbs from the bottom of the screen to the middle
    const target = l.hold ? 0 : fixed !== undefined ? fixed : clamp((vh * 0.96 - rect.top) / (vh * 0.42));
    l.tune += (target - l.tune) * (1 - Math.pow(0.93, dt * 60));
    draw(l, time, rect);
  }
}

export function startSignal() {
  onPage(() => {
    const reduced = prefersReducedMotion();
    const found = Array.from(document.querySelectorAll<HTMLCanvasElement>('canvas[data-signal]'));
    lines = found.flatMap((el, i) => {
      const ctx = el.getContext('2d');
      if (!ctx) return [];
      const l: Line = {
        el,
        ctx,
        id: el.dataset.signal || '',
        fixed: el.dataset.fixed !== undefined ? Number(el.dataset.fixed) : undefined,
        weight: Number(el.dataset.weight || 1.5),
        w: 0,
        h: 0,
        tune: reduced ? Number(el.dataset.fixed ?? 1) : 0,
        hold: el.hasAttribute('data-intro'),
        visible: false,
        color: getComputedStyle(el).color,
        seed: i * 2.37 + 0.4,
      };
      return [l];
    });

    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const l = lines.find((x) => x.el === e.target);
        if (!l) continue;
        size(l);
        if (reduced) {
          l.color = getComputedStyle(l.el).color;
          draw(l, 2.4, null);
        }
      }
    });
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const l = lines.find((x) => x.el === e.target);
        if (l) l.visible = e.isIntersecting;
      }
    });
    lines.forEach((l) => {
      ro.observe(l.el);
      io.observe(l.el);
    });

    const move = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const out = () => {
      pointer.x = pointer.y = -9999;
    };
    if (!reduced) {
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', out);
      if (!running) {
        running = true;
        gsap.ticker.add(tick);
      }
    }
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', out);
      pinned.clear();
      edges.clear();
      lines = [];
    };
  });
}
