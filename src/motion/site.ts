// Site motion: everything a page does beyond the declarative reveals. Registered once, before boot.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion, setTransitionSignal } from '../engine';
import { pinEdge, pinTune, releaseIntro, setJam, startSignal } from './signal';
import { startScene } from './scene';

export function setupMotion() {
  setTransitionSignal(setJam);
  startSignal();
  startScene();

  onPage(({ intro }) => {
    const reduced = prefersReducedMotion();
    const html = document.documentElement;
    intro.add(releaseIntro, 0.1);

    // The dial under the nav: its needle is the reader's place on the page.
    const dial = document.querySelector<HTMLElement>('[data-dial]');
    const needle = document.querySelector<HTMLElement>('[data-needle]');
    let place = 0; // the reader's place on the page, 0 to 1
    let held = false; // a station is in hand: the needle rests on it
    const rest = () => {
      if (dial && needle && !held) needle.style.translate = `${(place * (dial.clientWidth - 2)).toFixed(1)}px 0`;
    };
    const offScroll = onScroll(({ progress }) => {
      place = progress;
      rest();
    });
    const stationsEl = Array.from(document.querySelectorAll<HTMLElement>('[data-station]'));
    const toStation = (e: Event) => {
      if (!dial || !needle) return;
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      held = true;
      needle.style.translate = `${(r.left + r.width / 2 - dial.getBoundingClientRect().left).toFixed(1)}px 0`;
    };
    const fromStation = () => {
      held = false;
      rest();
    };
    const navEl = document.querySelector<HTMLElement>('.nav');
    stationsEl.forEach((s) => {
      s.addEventListener('pointerenter', toStation);
      s.addEventListener('focus', toStation);
      s.addEventListener('blur', fromStation);
    });
    navEl?.addEventListener('pointerleave', fromStation);
    const offNav = () => {
      stationsEl.forEach((s) => {
        s.removeEventListener('pointerenter', toStation);
        s.removeEventListener('focus', toStation);
        s.removeEventListener('blur', fromStation);
      });
      navEl?.removeEventListener('pointerleave', fromStation);
      offScroll();
    };

    // One ground and one ink for the whole screen: the section crossing the middle sets them.
    // Without motion every section paints its own ground, and only the bar follows: it takes the
    // ground of the section under it.
    html.dataset.theme = 'night';
    gsap.utils.toArray<HTMLElement>('[data-theme]').forEach((sec) => {
      if (sec === html) return;
      ScrollTrigger.create({
        trigger: sec,
        start: reduced ? 'top 82px' : 'top 55%',
        end: reduced ? 'bottom 82px' : 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) html.dataset.theme = sec.dataset.theme || 'night';
        },
      });
    });
    if (reduced) return offNav;

    // The call stage: scrolling plays one call from the first ring to the logged order.
    const call = document.querySelector<HTMLElement>('[data-call]');
    if (call) {
      const steps = gsap.utils.toArray<HTMLElement>('[data-call-step]', call);
      const marks = gsap.utils.toArray<HTMLElement>('[data-call-mark]', call);
      const clock = call.querySelector<HTMLElement>('[data-call-clock]');
      gsap.set(steps, { autoAlpha: 0, y: 20 });
      let shown = -2;
      const show = (idx: number) => {
        if (idx === shown) return;
        shown = idx;
        steps.forEach((el, i) => {
          gsap.to(el, { autoAlpha: i <= idx ? 1 : 0, y: i <= idx ? 0 : 20, duration: 0.5, ease: 'expo.out', overwrite: true });
        });
        marks.forEach((el) => el.classList.toggle('is-on', idx >= Number(el.dataset.callMark)));
        const at = steps[Math.max(0, idx)]?.dataset.t;
        if (clock && at) clock.textContent = idx < 0 ? '00:00.00' : at;
        call.classList.toggle('is-answered', idx >= 1);
        pinTune('call', idx >= 1 ? 1 : 0);
      };
      show(0); // the phone is ringing when the stage arrives
      ScrollTrigger.create({
        trigger: call,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => show(Math.min(steps.length - 1, Math.floor(self.progress * (steps.length + 0.4)))),
      });
    }

    // The setup stage: scrolling tunes the line from left to right, one step at a time.
    const setup = document.querySelector<HTMLElement>('[data-setup]');
    if (setup) {
      const stepEls = gsap.utils.toArray<HTMLElement>('[data-setup-step]', setup);
      const mark = setup.querySelector<HTMLElement>('[data-setup-needle]');
      const track = setup.querySelector<HTMLElement>('.setup__track');
      const status = setup.querySelector<HTMLElement>('[data-setup-status]');
      let at = -2;
      pinEdge('setup', 0);
      stepEls[0]?.classList.add('is-now');
      ScrollTrigger.create({
        trigger: setup,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const edge = Math.min(1, self.progress * 1.12);
          pinEdge('setup', edge);
          if (mark && track) mark.style.translate = `${(edge * track.clientWidth).toFixed(1)}px 0`;
          const n = stepEls.length;
          const idx = Math.min(n - 1, Math.floor(edge * n - 0.35));
          const live = edge >= 0.999;
          if (idx !== at) {
            at = idx;
            stepEls.forEach((el, i) => {
              el.classList.toggle('is-on', i <= idx);
              el.classList.toggle('is-now', i === Math.max(0, idx));
            });
          }
          setup.classList.toggle('is-live', live);
          if (status) {
            const text = live ? 'Live' : `Step ${Math.max(1, idx + 1)} of ${n}`;
            if (status.textContent !== text) status.textContent = text;
          }
          // the last step: everything in tune, the ground turns to the dial lamp
          const theme = live ? 'amber' : 'night';
          setup.dataset.theme = theme;
          if (self.isActive && html.dataset.theme !== theme) html.dataset.theme = theme;
        },
      });
    }

    return offNav;
  });

  // The job index: the row under the pointer (or focus) puts its call on the screen beside it.
  onPage(() => {
    const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-job]'));
    if (!rows.length) return;
    const pick = (row: HTMLElement) => rows.forEach((r) => r.classList.toggle('is-active', r === row));
    const handlers = rows.map((row) => {
      const on = () => pick(row);
      row.addEventListener('pointerenter', on);
      row.addEventListener('focusin', on);
      return () => {
        row.removeEventListener('pointerenter', on);
        row.removeEventListener('focusin', on);
      };
    });
    return () => handlers.forEach((off) => off());
  });
}
