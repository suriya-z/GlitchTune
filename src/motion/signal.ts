// The concept's driver: every <canvas data-signal> is a piece of the phone line.
// A line is a calm voice. It swells from a flat line to that voice as it rises into view (scroll),
// and the voice demo makes its own line speak louder. At rest the voice keeps moving.
// Static is kept for two places only: a line fixed at 0 (the 404, a call nobody answers), and every
// line while a page transition covers the screen.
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
  tune: number; // 0 is static, 1 is a clean voice
  rise: number; // 0 is a flat line, 1 is the voice at its full height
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

/** 1 while a page transition covers the screen. */
export const setJam = (v: number) => {
  jam = v;
};
/** The voice demo is speaking. */
export const setVoice = (on: boolean) => {
  voiceTarget = on ? 1 : 0;
};
/** A line marked data-intro waits flat until the intro starts. */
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

function draw(l: Line, t: number) {
  const { ctx, w, h } = l;
  ctx.clearRect(0, 0, w, h);
  const mid = h / 2;
  const amp = h * 0.44;
  const k = clamp(1 - l.tune + jam); // how much of the line is static
  const tick = Math.floor(t * 24); // static flickers at film rate
  const gain = (0.62 + voice * 0.38 * (l.id === 'voice' ? 1 : 0.25)) * l.rise;
  const step = 3;
  ctx.beginPath();
  for (let x = 0; x <= w + step; x += step) {
    const u = x / 150;
    // a voice: syllables (the envelope) travelling along the line
    const env = 0.22 + 0.78 * Math.pow(Math.abs(Math.sin(u * 0.52 - t * 0.6 + l.seed)), 1.6);
    const tone = env * (Math.sin(u * 5.3 + t * 2.2) * 0.55 + Math.sin(u * 11.9 - t * 3.3) * 0.3 + Math.sin(u * 23.1 + t * 5.1) * 0.15);
    const noise = k > 0 ? (rnd(x * 0.731 + tick * 7.77 + l.seed) - 0.5) * 1.7 : 0;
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
    if (frame % 15 === 0) l.color = getComputedStyle(l.el).color;
    // a line swells as it climbs from the bottom of the screen to the middle; a fixed line stands at once
    const target = l.hold ? 0 : l.fixed !== undefined ? 1 : clamp((vh * 0.96 - l.el.getBoundingClientRect().top) / (vh * 0.42));
    l.rise += (target - l.rise) * (1 - Math.pow(0.93, dt * 60));
    draw(l, time);
  }
}

export function startSignal() {
  onPage(() => {
    const reduced = prefersReducedMotion();
    const found = Array.from(document.querySelectorAll<HTMLCanvasElement>('canvas[data-signal]'));
    lines = found.flatMap((el, i) => {
      const ctx = el.getContext('2d');
      if (!ctx) return [];
      const fixed = el.dataset.fixed !== undefined ? Number(el.dataset.fixed) : undefined;
      const l: Line = {
        el,
        ctx,
        id: el.dataset.signal || '',
        fixed,
        weight: Number(el.dataset.weight || 1.5),
        w: 0,
        h: 0,
        tune: fixed ?? 1,
        rise: reduced ? 1 : 0,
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
          draw(l, 2.4);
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

    if (!reduced && !running) {
      running = true;
      gsap.ticker.add(tick);
    }
    return () => {
      ro.disconnect();
      io.disconnect();
      lines = [];
    };
  });
}
