// The hero scene: one phone call, played live. A line rings, the agent picks up, the two voices
// take turns on the waveform while the conversation types out, the calendar books the slot and the
// call lands in the CRM. Then the set retunes to the next caller. Three calls, on a loop.
// The cards stand in depth and turn with the pointer. Under reduced motion the same story plays in
// steps: nothing flies, shakes or turns, and the pause button stops it.
import { gsap } from 'gsap';
import { isTouch, onPage, prefersReducedMotion } from '../engine';

/** Sample calls. Illustrative, like the sample call further down the page. */
export const CALLS = [
  {
    name: 'Maya Reyes',
    initials: 'MR',
    line: 'Dental clinic line',
    talk: [
      'Hi, do you have anything open tomorrow morning?',
      'Yes. I have 9:30 or 11:00. Which works for you?',
      '9:30 please.',
      'Done. You are booked for 9:30. A text is on its way.',
    ],
    day: 'Tuesday',
    slots: ['9:00', '9:30', '10:00', '10:30', '11:00'],
    offer: [1, 4],
    pick: 1,
    log: 'Appointment, Tue 9:30',
  },
  {
    name: 'Daniel Kim',
    initials: 'DK',
    line: 'Restaurant line',
    talk: [
      'Can I get a table for four tonight?',
      'I can do 7:15 or 8:30. Which do you prefer?',
      '7:15 works.',
      'A table for four at 7:15 is reserved. See you tonight.',
    ],
    day: 'Tonight',
    slots: ['6:45', '7:15', '7:45', '8:00', '8:30'],
    offer: [1, 4],
    pick: 1,
    log: 'Table for 4, 7:15',
  },
  {
    name: 'Priya Shah',
    initials: 'PS',
    line: 'Heating repair line',
    talk: [
      'My heater stopped working. Can someone come out?',
      'Sorry about that. I have Friday at 2:00 or 4:30.',
      '2:00 is good.',
      'You are on the schedule for Friday at 2:00.',
    ],
    day: 'Friday',
    slots: ['1:00', '2:00', '3:00', '4:30', '5:00'],
    offer: [1, 3],
    pick: 1,
    log: 'Service visit, Fri 2:00',
  },
];

const W = 620; // the stage is composed at this size and scaled to its column
const H = 600;

export function startScene() {
  onPage(({ intro }) => {
    const root = document.querySelector<HTMLElement>('[data-scene]');
    if (!root || matchMedia('(max-width: 1023px)').matches) return;
    const calm = prefersReducedMotion();
    const one = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

    const box = root.parentElement!;
    const stage = one('[data-scene-stage]');
    const cards = all('[data-card]');
    const [phone, cal, crm] = cards;
    const status = one('[data-scene-status]');
    const clock = one('[data-scene-clock]');
    const who = one('[data-scene-name]');
    const mark = one('[data-scene-initials]');
    const lineName = one('[data-scene-line]');
    const rings = all('[data-scene-rings] i');
    const bars = all('[data-scene-wave] i');
    const rows = all('[data-scene-talk] li');
    const says = all('[data-scene-say]');
    const day = one('[data-scene-day]');
    const slots = all('[data-scene-slots] li');
    const stamp = one('[data-scene-stamp]');
    const logRows = all('[data-scene-log] li');
    const pulses = all('[data-scene-pulse]');
    const pause = one<HTMLButtonElement>('[data-scene-pause]');

    const voice = { amp: 0 };
    const time = { s: 0 };
    let current: gsap.core.Timeline | null = null;
    let swap: gsap.core.Timeline | null = null;
    let onScreen = true;
    let held = false; // the visitor pressed pause
    let started = false;

    // the stage keeps its composition and scales to the room it has
    const narrow = matchMedia('(max-width: 639px)');
    const fit = () => {
      if (narrow.matches) {
        gsap.set(root, { scale: 1, x: 0, y: 0 });
        return;
      }
      const s = Math.min(box.clientWidth / W, box.clientHeight / H, 1.15);
      const side = matchMedia('(min-width: 1024px)').matches; // beside the headline: centred in its column
      gsap.set(root, { scale: s, x: side ? (box.clientWidth - W * s) / 2 : 0, y: (box.clientHeight - H * s) / 2 });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);

    const setStatus = (text: string, state: string) => {
      status.textContent = text;
      root.dataset.state = state;
    };
    const speak = (speaker: 'caller' | 'agent' | 'none') => {
      root.dataset.who = speaker;
      if (calm) bars.forEach((b, i) => (b.style.transform = `scaleY(${speaker === 'none' ? 0.06 : 0.25 + 0.6 * Math.abs(Math.sin(i * 1.7))})`));
    };

    // put a call on the set, at its start
    const load = (n: number) => {
      const c = CALLS[n % CALLS.length];
      who.textContent = c.name;
      mark.textContent = c.initials;
      lineName.textContent = c.line;
      day.textContent = c.day;
      clock.textContent = '0:00';
      time.s = 0;
      says.forEach((p) => (p.textContent = ''));
      gsap.set(rows, { autoAlpha: 0 });
      slots.forEach((el, i) => {
        el.textContent = c.slots[i];
        el.classList.remove('is-offer', 'is-booked');
      });
      gsap.set(stamp, { autoAlpha: 0 });
      // the log keeps the calls that came before this one
      logRows.forEach((row, i) => {
        const past = CALLS[(n - i + CALLS.length * 2) % CALLS.length];
        row.querySelector('[data-log-name]')!.textContent = past.name;
        row.querySelector('[data-log-what]')!.textContent = past.log;
      });
      gsap.set(logRows[0], { autoAlpha: 0 });
      voice.amp = 0;
      speak('none');
      setStatus('Incoming call', 'ring');
    };

    const type = (tl: gsap.core.Timeline, i: number, text: string) => {
      const speaker = i % 2 ? 'agent' : 'caller';
      const count = { n: 0 };
      tl.call(() => speak(speaker));
      tl.to(rows[i], { autoAlpha: 1, duration: 0.25 });
      if (calm) {
        tl.call(() => (says[i].textContent = text));
        tl.to({}, { duration: 1.1 });
        return;
      }
      tl.to(voice, { amp: 1, duration: 0.2 }, '<');
      tl.to(count, {
        n: text.length,
        duration: Math.max(0.5, text.length * 0.03),
        ease: 'none',
        onUpdate: () => (says[i].textContent = text.slice(0, Math.round(count.n))),
      });
      tl.to(voice, { amp: 0.12, duration: 0.25 });
    };

    const play = (n: number) => {
      const c = CALLS[n % CALLS.length];
      load(n);
      const tl = gsap.timeline({ onComplete: () => retune(n + 1) });
      current = tl;
      if (held || !onScreen) tl.pause();

      // the line rings
      tl.call(() => setStatus('Ringing', 'ring'), [], 0.2);
      if (!calm) {
        tl.fromTo(rings, { scale: 0.7, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 1.1, stagger: 0.2, repeat: 1, ease: 'power2.out' }, 0.2);
        tl.to(phone, { keyframes: { x: [0, -5, 5, -4, 4, 0], rotation: [0, -0.7, 0.7, -0.5, 0.5, 0] }, duration: 0.45, repeat: 2, repeatDelay: 0.3, ease: 'none' }, 0.2);
      }
      // the agent picks up, and the call runs
      const pick = calm ? 1.2 : 2;
      tl.call(() => setStatus('Answered, first ring', 'live'), [], pick);
      if (!calm) tl.fromTo(phone, { scale: 1.06 }, { scale: 1, duration: 0.7, ease: 'expo.out' }, pick);
      const talk = gsap.timeline();
      type(talk, 0, c.talk[0]);
      type(talk, 1, c.talk[1]);
      // the two times the agent offered light up on the calendar
      talk.call(() => c.offer.forEach((i) => slots[i].classList.add('is-offer')), [], '-=0.6');
      type(talk, 2, c.talk[2]);
      // booked: a pulse runs to the calendar, the slot fills, the stamp lands
      if (!calm) talk.fromTo(pulses[0], { xPercent: -100 }, { xPercent: 400, duration: 0.45, ease: 'power2.in' });
      talk.call(() => {
        slots.forEach((el) => el.classList.remove('is-offer'));
        slots[c.pick].classList.add('is-booked');
      });
      if (calm) talk.to(stamp, { autoAlpha: 1, duration: 0.3 });
      else talk.fromTo(stamp, { autoAlpha: 0, scale: 1.9, rotation: -16 }, { autoAlpha: 1, scale: 1, rotation: -7, duration: 0.4, ease: 'expo.out' }, '+=0.15');
      type(talk, 3, c.talk[3]);
      // logged: a pulse runs to the CRM and the call drops into the list
      if (!calm) talk.fromTo(pulses[1], { xPercent: -100 }, { xPercent: 400, duration: 0.45, ease: 'power2.in' });
      if (calm) talk.to(logRows[0], { autoAlpha: 1, duration: 0.3 });
      else talk.fromTo(logRows[0], { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'expo.out' });
      talk.call(() => {
        speak('none');
        setStatus('Call ended, logged', 'done');
      });
      talk.to(voice, { amp: 0, duration: 0.3 }, '<');
      const length = talk.duration();
      // the clock runs for as long as the call does
      tl.to(time, { s: length, duration: length, ease: 'none', onUpdate: () => (clock.textContent = `0:${String(Math.floor(time.s)).padStart(2, '0')}`) }, pick + 0.3);
      tl.add(talk, pick + 0.3);
      // then the set is left alone for a moment
      tl.to({}, { duration: calm ? 2.6 : 2 });
    };

    // glitch, then tune: the picture slips, and the next caller is on the line
    const retune = (n: number) => {
      if (calm) {
        swap = gsap.timeline().to(stage, { opacity: 0, duration: 0.25 }).call(() => play(n)).to(stage, { opacity: 1, duration: 0.25 });
        return;
      }
      swap = gsap
        .timeline()
        .to(cards, { keyframes: [{ x: -22, skewX: 9, opacity: 0.55 }, { x: 16, skewX: -7, opacity: 0.9 }, { x: -8, skewX: 3, opacity: 0.35 }, { x: 0, skewX: 0, opacity: 1 }], duration: 0.42, ease: 'steps(4)', stagger: 0.05 })
        .call(() => play(n), [], 0.24);
    };

    // the voice: each bar keeps its own rhythm, shaped by syllable pulses so it reads as speech
    const rate = bars.map((_, i) => 4.2 + ((i * 37) % 11) * 0.38);
    const phase = bars.map((_, i) => (i * 2.39) % (Math.PI * 2));
    const shape = bars.map((_, i) => 0.55 + 0.45 * Math.sin((i / Math.max(1, bars.length - 1)) * Math.PI));
    const draw = (t: number) => {
      if (!onScreen || held) return;
      const a = voice.amp;
      const syllable = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.1) * 0.7 + Math.sin(t * 5.3) * 0.3);
      for (let i = 0; i < bars.length; i++) {
        const tone = 0.2 + 0.8 * Math.abs(Math.sin(t * rate[i] + phase[i]) * 0.75 + Math.sin(t * rate[i] * 0.53 + i) * 0.25);
        const h = 0.06 + a * shape[i] * syllable * tone * 0.92 + (1 - a) * 0.03 * Math.abs(Math.sin(t * 1.6 + phase[i]));
        bars[i].style.transform = `scaleY(${h.toFixed(3)})`;
      }
      root.style.setProperty('--amp', a.toFixed(2));
    };

    const begin = () => {
      if (started) return;
      started = true;
      play(0);
    };

    const floats: gsap.core.Tween[] = [];
    let tiltOff = () => {};
    if (calm) {
      gsap.set(cards, { opacity: 1 });
      begin();
    } else {
      gsap.ticker.add(draw);
      // the cards arrive out of depth and lock into place
      const depth = narrow.matches ? [0, 0, 0] : [0, 70, 36];
      gsap.set(cards, { opacity: 0, z: -520, rotationY: -38, rotationX: 14, y: 60 });
      intro.to(cards, { opacity: 1, z: (i) => depth[i], rotationY: 0, rotationX: 0, y: 0, duration: 1.4, ease: 'expo.out', stagger: 0.14 }, 0.35);
      intro.call(
        () => {
          begin();
          if (!narrow.matches) {
            floats.push(gsap.to(cal, { y: -9, duration: 3.1, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
            floats.push(gsap.to(crm, { y: 8, duration: 3.7, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
          }
        },
        [],
        1.25,
      );
      // the set turns toward the pointer
      if (!isTouch()) {
        const ry = gsap.quickTo(stage, 'rotationY', { duration: 0.9, ease: 'power3.out' });
        const rx = gsap.quickTo(stage, 'rotationX', { duration: 0.9, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          ry((e.clientX / innerWidth - 0.5) * 16);
          rx((0.5 - e.clientY / innerHeight) * 10);
        };
        window.addEventListener('pointermove', move, { passive: true });
        tiltOff = () => window.removeEventListener('pointermove', move);
      }
      // scrolling on tips the set back and lets it go
      gsap.to(stage, {
        y: -70,
        z: -160,
        ease: 'none',
        scrollTrigger: { trigger: root.closest('[data-hero]'), start: 'top top', end: 'bottom top', scrub: true },
      });
    }

    const sync = () => {
      const run = onScreen && !held;
      [current, swap].forEach((t) => t && (run ? t.resume() : t.pause()));
      floats.forEach((t) => (run ? t.resume() : t.pause()));
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    io.observe(root);
    const toggle = () => {
      held = !held;
      pause.setAttribute('aria-pressed', String(held));
      pause.textContent = held ? 'Play' : 'Pause';
      sync();
    };
    pause.addEventListener('click', toggle);

    return () => {
      gsap.ticker.remove(draw);
      current?.kill();
      swap?.kill();
      floats.forEach((t) => t.kill());
      tiltOff();
      ro.disconnect();
      io.disconnect();
      pause.removeEventListener('click', toggle);
    };
  });
}
