// Engine core: the page lifecycle. No DOM access at import time.
//   boot(setup)          once, on first load: setup, page init, intro
//   leave() + cleanup()  before the route swaps
//   enter()              after the new page is in the DOM: init, uncover, intro
// Project code hooks in with onPage(fn): fn runs on every page inside a gsap.context, so the tweens
// and ScrollTriggers it creates are reverted on navigation. Return a cleanup for anything else.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScroll, resetScroll, resizeScroll, scrollToTarget, startScroll, stopScroll } from './scroll';
import { disposeLive, initReveals } from './reveal';
import { playEnter, playLeave } from './transition';
import { prefersReducedMotion } from './env';

export { onScroll, scrollToTarget, stopScroll, startScroll } from './scroll';
export { setTransitionSignal } from './transition';
export { ease, isTouch, prefersReducedMotion } from './env';

export type PageFn = (page: { intro: gsap.core.Timeline; path: string }) => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;
let watcher: ResizeObserver | null = null;

/** Run fn on every page load (and now, if a page is ready). */
export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: location.pathname });
    if (typeof c === 'function') cleanups.push(c);
  });
}

function syncFlags() {
  const h = document.documentElement.classList;
  h.add('js', 'is-booted');
  h.toggle('motion', !prefersReducedMotion());
}

function initPage() {
  syncFlags();
  ctx = gsap.context(() => {
    intro = initReveals(document);
  });
  ready = true;
  pageFns.forEach(runPageFn);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/** The live widgets load late and change the page height: keep the scroll positions honest. */
function watchHeight() {
  if (watcher) return;
  let timer = 0;
  let last = 0;
  watcher = new ResizeObserver(() => {
    const h = document.documentElement.scrollHeight;
    if (Math.abs(h - last) < 2) return;
    last = h;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      resizeScroll();
      ScrollTrigger.refresh();
    }, 200);
  });
  watcher.observe(document.body);
}

export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  initScroll();
  setup?.();
  initPage();
  watchHeight();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  if (location.hash) requestAnimationFrame(() => scrollToTarget(location.hash, true));
  intro?.play();
}

export async function leave() {
  stopScroll();
  await playLeave();
}

export function cleanup() {
  if (!ready) return;
  ready = false;
  cleanups.splice(0).forEach((c) => c());
  disposeLive();
  ctx?.revert();
  ctx = null;
}

export async function enter({ transition = true, hash = '' } = {}) {
  if (!booted) return;
  cleanup();
  if (!hash) resetScroll();
  initPage();
  if (hash) requestAnimationFrame(() => scrollToTarget(hash, true));
  if (transition) await playEnter();
  startScroll();
  intro?.play();
}

export const isBooted = () => booted;
