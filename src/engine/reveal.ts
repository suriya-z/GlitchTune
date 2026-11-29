// Declarative motion through data attributes:
//   data-tune                 display type "tunes in": every letter starts off its width and weight and locks to the set value
//   data-reveal="up|sweep"    block reveal (sweep wipes in from the left, like a dial crossing the band)
//   data-intro                play with the page intro instead of on scroll
//   data-delay="0.2"          extra delay in seconds
// Everything is skipped under reduced motion; CSS keeps the content visible without JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, isTouch, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger, SplitText);

const axis = (settings: string, tag: string, fallback: number) => {
  const m = settings.match(new RegExp(`["']${tag}["']\\s+([\\d.]+)`));
  return m ? parseFloat(m[1]) : fallback;
};
const fvs = (wdth: number, wght: number) => `"wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}`;

/** Split a heading into letters, detune each one, and return a function that tunes them in. */
function tune(el: HTMLElement, delay: number, light = false) {
  el.classList.add('is-tuned'); // the heading takes its set value; the letters carry the detune from here on
  const set = getComputedStyle(el).fontVariationSettings;
  const wdth = axis(set, 'wdth', 100);
  const wght = axis(set, 'wght', 700);
  // on a phone the headings below the fold tune word by word: a fifth of the boxes to re-shape each frame
  const split = light
    ? SplitText.create(el, { type: 'words', tag: 'span', wordsClass: 'tune-char' })
    : SplitText.create(el, { type: 'words,chars', tag: 'span', wordsClass: 'tune-word', charsClass: 'tune-char' });
  const chars = (light ? split.words : split.chars) as HTMLElement[];
  // each letter keeps the box of its tuned shape, so tuning never moves its neighbours (no layout shift)
  const widths = chars.map((c) => c.getBoundingClientRect().width);
  chars.forEach((c, i) => {
    c.style.width = `${widths[i].toFixed(2)}px`;
    gsap.set(c, {
      fontVariationSettings: fvs(gsap.utils.random(62, Math.min(wdth, 104)), gsap.utils.random(180, 520)),
      opacity: gsap.utils.random(0.25, 0.6),
    });
  });
  const tween = gsap.to(chars, {
    fontVariationSettings: fvs(wdth, wght),
    opacity: 1,
    duration: 0.7,
    ease: ease.out,
    stagger: { amount: light ? 0.3 : 0.5, from: 'random' },
    delay,
    paused: true,
    onComplete: () => {
      // a live headline keeps its letters: the pointer can break the signal up again
      if (!light && el.hasAttribute('data-tune-live') && !isTouch()) goLive(el, chars, wdth, wght);
      else split.revert(); // back to plain text: kerning and the accessibility tree as written
    },
  });
  return tween;
}

const lives = new Set<() => void>();
/** Remove the pointer handlers of the live headlines (called when the page is torn down). */
export function disposeLive() {
  lives.forEach((off) => off());
  lives.clear();
}

/** The pointer is interference: letters near it fall out of tune and lock again when it leaves. */
function goLive(el: HTMLElement, chars: HTMLElement[], wdth: number, wght: number) {
  const now = chars.map(() => 0);
  const goal = chars.map(() => 0);
  let running = false;
  let dirty = false;
  const pointer = { x: -9999, y: -9999 };

  const tick = () => {
    if (dirty) {
      dirty = false;
      const box = el.getBoundingClientRect();
      const reach = Math.max(170, parseFloat(getComputedStyle(el).fontSize) * 1.7);
      const inside = pointer.x > box.left - reach && pointer.x < box.right + reach && pointer.y > box.top - reach && pointer.y < box.bottom + reach;
      chars.forEach((c, i) => {
        if (!inside) {
          goal[i] = 0;
          return;
        }
        const r = c.getBoundingClientRect();
        const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / reach);
        goal[i] = k * k * (3 - 2 * k);
      });
    }
    let moving = false;
    chars.forEach((c, i) => {
      const next = now[i] + (goal[i] - now[i]) * 0.16;
      if (Math.abs(next - now[i]) < 0.002) return;
      now[i] = next;
      moving = true;
      c.style.fontVariationSettings = fvs(wdth + (62 - wdth) * next * 0.9, wght + (240 - wght) * next);
      c.style.opacity = String(1 - next * 0.55);
    });
    if (!moving && !dirty) {
      running = false;
      gsap.ticker.remove(tick);
    }
  };
  const wake = () => {
    dirty = true;
    if (!running) {
      running = true;
      gsap.ticker.add(tick);
    }
  };
  const move = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    wake();
  };
  const out = () => {
    pointer.x = pointer.y = -9999;
    wake();
  };
  // the letters' boxes were measured at this width: measure again when the window changes
  let timer = 0;
  const resize = () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      chars.forEach((c) => {
        c.style.width = '';
        c.style.fontVariationSettings = fvs(wdth, wght);
      });
      const widths = chars.map((c) => c.getBoundingClientRect().width);
      chars.forEach((c, i) => {
        c.style.width = `${widths[i].toFixed(2)}px`;
        now[i] = 0;
      });
    }, 250);
  };
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerleave', out);
  window.addEventListener('resize', resize);
  lives.add(() => {
    gsap.ticker.remove(tick);
    clearTimeout(timer);
    window.removeEventListener('pointermove', move);
    document.removeEventListener('pointerleave', out);
    window.removeEventListener('resize', resize);
  });
}

function block(el: HTMLElement, paused: boolean) {
  const kind = el.dataset.reveal || 'up';
  const delay = parseFloat(el.dataset.delay || '0');
  const from: gsap.TweenVars =
    kind === 'sweep' ? { clipPath: 'inset(0% 100% 0% 0%)', autoAlpha: 1 } : { y: 28, autoAlpha: 0 };
  const to: gsap.TweenVars = kind === 'sweep' ? { clipPath: 'inset(0% 0% 0% 0%)' } : { y: 0 };
  return gsap.fromTo(el, from, {
    ...to,
    autoAlpha: 1,
    duration: kind === 'sweep' ? 1.1 : 0.9,
    ease: ease.out,
    delay,
    paused,
    scrollTrigger: paused ? undefined : { trigger: el, start: 'top 90%', once: true },
  });
}

/** Wire every reveal inside `root`. Returns the paused intro timeline for the page entrance. */
export function initReveals(root: ParentNode = document) {
  const intro = gsap.timeline({ paused: true });
  if (prefersReducedMotion()) return intro;

  const small = matchMedia('(max-width: 767px)').matches;
  root.querySelectorAll<HTMLElement>('[data-tune]').forEach((el) => {
    const delay = parseFloat(el.dataset.delay || '0');
    if (el.hasAttribute('data-intro')) {
      const t = tune(el, delay);
      intro.add(() => {
        t.play();
      }, 0);
    } else {
      // Below the fold the heading keeps its set layout until it enters, then detunes and locks in one go.
      ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => tune(el, delay, small).play(),
      });
    }
  });

  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const isIntro = el.hasAttribute('data-intro');
    const t = block(el, isIntro);
    if (isIntro)
      intro.add(() => {
        t.play();
      }, 0);
  });
  return intro;
}
