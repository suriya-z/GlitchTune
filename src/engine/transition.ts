// Page transition: "retune". Horizontal bands sweep across from alternating sides and cover the
// screen (the signal breaks up), then sweep on and off the new page (it locks in again).
import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

const curtain = () => document.getElementById('curtain') as HTMLElement | null;
const bars = (c: HTMLElement) => Array.from(c.querySelectorAll<HTMLElement>('.curtain__bar'));

let onJam: (v: number) => void = () => {};
/** The signal lines follow the transition: 1 while the screen is covered. */
export const setTransitionSignal = (fn: (v: number) => void) => {
  onJam = fn;
};

export function playLeave(): Promise<unknown> {
  const c = curtain();
  if (!c) return Promise.resolve();
  if (prefersReducedMotion()) return Promise.resolve(gsap.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }));
  const jam = { v: 0 };
  return Promise.resolve(
    gsap
      .timeline()
      .set(c, { autoAlpha: 1 })
      .to(jam, { v: 1, duration: 0.3, onUpdate: () => onJam(jam.v) }, 0)
      .fromTo(
        bars(c),
        { scaleX: 0, transformOrigin: (i: number) => (i % 2 ? '100% 50%' : '0% 50%') },
        { scaleX: 1, duration: 0.55, ease: ease.inOut, stagger: { each: 0.035, from: 'random' } },
        0
      )
  );
}

export function playEnter(): Promise<unknown> {
  const c = curtain();
  if (!c) return Promise.resolve();
  if (prefersReducedMotion()) return Promise.resolve(gsap.to(c, { autoAlpha: 0, duration: 0.2 }));
  const jam = { v: 1 };
  return Promise.resolve(
    gsap
      .timeline()
      .set(bars(c), { transformOrigin: (i: number) => (i % 2 ? '0% 50%' : '100% 50%') })
      .to(bars(c), { scaleX: 0, duration: 0.6, ease: ease.inOut, stagger: { each: 0.035, from: 'random' } }, 0)
      .to(jam, { v: 0, duration: 0.7, onUpdate: () => onJam(jam.v) }, 0.1)
      .set(c, { autoAlpha: 0 })
  );
}
