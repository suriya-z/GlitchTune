// Declarative motion through data attributes:
//   data-reveal="up|sweep"    block reveal (sweep wipes in from the left, like a dial crossing the band)
//   data-intro                play with the page intro instead of on scroll
//   data-delay="0.2"          extra delay in seconds
// Everything is skipped under reduced motion; CSS keeps the content visible without JS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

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
