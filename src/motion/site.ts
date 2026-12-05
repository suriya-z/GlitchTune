// Site motion: everything a page does beyond the declarative reveals. Registered once, before boot.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion, setTransitionSignal } from '../engine';
import { releaseIntro, setJam, startSignal } from './signal';
import { startScene } from './scene';

export function setupMotion() {
  setTransitionSignal(setJam);
  startSignal();
  startScene();

  onPage(({ intro }) => {
    const reduced = prefersReducedMotion();
    const html = document.documentElement;
    intro.add(releaseIntro, 0.1);

    // The line under the nav is the reader's place: static on what is still to read, a clean wave on
    // what has been read. The two lines are drawn once per width; scrolling only moves the cut between them.
    const navEl = document.querySelector<HTMLElement>('.nav');
    const dial = document.querySelector<HTMLElement>('[data-dial]');
    const noise = document.querySelector<SVGPathElement>('[data-dial-noise]');
    const wave = document.querySelector<SVGPathElement>('[data-dial-wave]');
    const draw = () => {
      if (!dial || !noise || !wave) return;
      const w = dial.clientWidth, h = dial.clientHeight, mid = h / 2, amp = h / 2 - 1.5;
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
      let n = `M0 ${mid}`;
      for (let x = 3; x <= w; x += 3) n += `L${x} ${(mid + rand() * amp * (Math.abs(rand()) > 0.55 ? 1 : 0.35)).toFixed(1)}`;
      let s = `M0 ${mid}`;
      for (let x = 1.5; x <= w; x += 1.5) s += `L${x} ${(mid - Math.sin((x / 22) * Math.PI * 2) * amp).toFixed(1)}`;
      noise.setAttribute('d', n);
      wave.setAttribute('d', s);
    };
    draw();
    const ro = dial ? new ResizeObserver(draw) : null;
    if (dial) ro?.observe(dial);
    const offScroll = onScroll(({ progress, y }) => {
      dial?.style.setProperty('--p', progress.toFixed(4));
      // the bar's name folds away behind the mark once the page leaves the top
      if (navEl) navEl.dataset.scrolled = y > 24 ? 'true' : 'false';
    });
    const offNav = () => {
      ro?.disconnect();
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
