import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, Play, Square } from 'lucide-react';
import { useTTS } from '../hooks/useTTS';
import { setVoice } from '../motion/signal';
import { track } from '../lib/analytics';

const MAX_CHARS = 500;

// Five calls a business gets or makes every week. Each voice is one of Cartesia's featured voices, picked
// by ear and by how much the read moves in pitch (a flat read sounds robotic). Lines are written the way
// people talk on the phone: short turns, a question answered, a written pause (uh, um) where a person
// would think. `emotion`, when set, is sent with the line (one of Cartesia's emotion values); left empty,
// the voice takes its tone from the words, which reads more natural for these two. The reader sees `tone`. `level` evens out
// voices that come back louder than others, measured from takes generated on Sonic 3.6. `bars` is the voice's still
// mark in the list and the shape of its resting print.
const voices = [
  {
    id: 'support',
    name: 'Customer support',
    tone: 'Sympathetic',
    direction: 'Inbound',
    voiceId: '6ccbfb76-1fc6-48f7-b71d-91ac6298247b', // Tessa
    emotion: 'sympathetic',
    level: 0.6,
    line: 'Oh no, I’m so sorry it arrived broken. That’s really frustrating. I’ve sent a new one out today, and, um, you don’t need to send the old one back.',
    bars: [38, 50, 62, 70, 74, 68, 58, 64, 72, 62, 50, 40],
  },
  {
    id: 'receptionist',
    name: 'Receptionist',
    tone: 'Warm',
    direction: 'Inbound',
    voiceId: '9626c31c-bec5-4cca-baa8-f8ba9e84c8bc', // Jacqueline
    emotion: 'content',
    level: 0.6,
    line: 'Good morning, Bright Smile Dental. Oh, a cleaning? Of course, I can get you in this week. Does Tuesday at ten work, or is Thursday afternoon better for you?',
    bars: [34, 52, 70, 62, 80, 66, 48, 72, 84, 58, 44, 30],
  },
  {
    id: 'lead-follow-up',
    name: 'Lead follow-up',
    tone: 'Upbeat',
    direction: 'Outbound',
    voiceId: '630ed21c-2c5c-41cf-9d82-10a7fd668370', // Corey
    emotion: '',
    level: 0.45,
    line: 'Hi, is this Sarah? Hey Sarah, it’s Mike from Riverside Realty. You were just looking at the three-bed on Oak Street, right? So, good news, it’s still available. Um, I’ve got a couple of slots Saturday morning, if you’d like to see it.',
    bars: [30, 62, 88, 54, 96, 70, 42, 84, 100, 60, 76, 46],
  },
  {
    id: 'reminder',
    name: 'Reminder',
    tone: 'Friendly',
    direction: 'Outbound',
    voiceId: 'db6b0ed5-d5d3-463d-ae85-518a07d3c2b4', // Skylar
    emotion: 'happy',
    level: 0.33,
    line: 'Hi James! Just a quick reminder, your service at Summit Auto is tomorrow at 8 AM, and we’ve got a loaner car ready for you. Still good, or should I move it?',
    bars: [44, 66, 58, 78, 62, 70, 52, 74, 60, 68, 50, 40],
  },
  {
    id: 'after-hours',
    name: 'After-hours',
    tone: 'Calm',
    direction: 'Inbound',
    voiceId: '30894953-bcce-41fe-892c-15ce19c843ff', // Parker
    emotion: '',
    level: 0.88,
    line: 'Hey, okay, I’ve got you. Is the water still running? Alright. There’s a little valve under the sink, just turn it to the right until it stops. Got it? Good. Our plumber’s on call tonight, so, uh, he can be there in about forty minutes.',
    bars: [40, 46, 54, 60, 56, 50, 58, 64, 58, 50, 44, 38],
  },
];
type Voice = (typeof voices)[number];

const BAR = 5; // px from one bar of the print to the next
const INK = '#0a0a0a';
const AMBER = '#ffb800';

/** The voice's resting print: its own still mark stretched across the sheet, with a fixed grain. */
function restingPrint(v: Voice, n: number) {
  let seed = v.id.length * 7919 + v.bars[0];
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  return Float32Array.from({ length: n }, (_, i) => {
    const t = (i / Math.max(1, n - 1)) * (v.bars.length - 1);
    const a = v.bars[Math.floor(t)], b = v.bars[Math.min(v.bars.length - 1, Math.ceil(t))];
    const base = (a + (b - a) * (t - Math.floor(t))) / 100;
    return Math.max(0.08, base * (0.45 + 0.55 * rand()));
  });
}

/** The voice demo: pick a call on the left; on the sheet, read or rewrite its line and press play.
 *  While the voice speaks, its words come up in ink and its own print is drawn across the sheet. */
export default function DemoBox() {
  const [at, setAt] = useState(0);
  const [text, setText] = useState(voices[0].line);
  const { state, progress, play, stop, getAudio } = useTTS();
  const area = useRef<HTMLTextAreaElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ctx = useRef<AudioContext | null>(null);
  const print = useRef({ heights: new Float32Array(0), done: 0, voice: '' });
  const voice = voices[at];
  const busy = state === 'playing' || state === 'loading';
  const playing = state === 'playing';

  // the signal line above the demo speaks up while the voice plays
  useEffect(() => {
    setVoice(playing);
    return () => setVoice(false);
  }, [playing]);

  // the sheet grows with the line
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  // ---- the print ----
  const draw = useCallback((place = -1) => {
    const c = canvas.current;
    if (!c) return;
    const { heights, done } = print.current;
    const g = c.getContext('2d');
    if (!g) return;
    const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const mid = h / 2;
    heights.forEach((v, i) => {
      const x = i * BAR + 1;
      const half = Math.max(1, (v * (h - 4)) / 2);
      g.fillStyle = i < done ? INK : 'rgb(10 10 10 / 0.16)';
      g.fillRect(x, mid - half, 2, half * 2);
    });
    if (place >= 0) {
      const x = Math.round(place * w);
      g.fillStyle = AMBER;
      g.fillRect(x - 1, 0, 2, h);
    }
  }, []);

  const reset = useCallback(
    (v: Voice) => {
      const c = canvas.current;
      if (!c) return;
      const n = Math.max(8, Math.floor(c.clientWidth / BAR));
      print.current = { heights: restingPrint(v, n), done: 0, voice: v.id };
      draw();
    },
    [draw],
  );

  // size the print to its box, at the screen's density
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(c.clientWidth * dpr);
      c.height = Math.round(c.clientHeight * dpr);
      reset(voices[at]);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // while the voice plays, listen to it and draw what it actually says
  useEffect(() => {
    if (!playing) return;
    const audio = getAudio();
    let analyser: AnalyserNode | null = null;
    try {
      // only route through the audio graph when it is running, so the voice is never silenced
      if (audio && ctx.current?.state === 'running') {
        const src = ctx.current.createMediaElementSource(audio);
        analyser = ctx.current.createAnalyser();
        analyser.fftSize = 1024;
        src.connect(analyser);
        analyser.connect(ctx.current.destination);
      }
    } catch {
      analyser = null;
    }
    const buf = new Float32Array(analyser?.fftSize ?? 0);
    const p = print.current;
    p.done = 0;
    let raf = 0;
    const tick = () => {
      const a = getAudio();
      const place = a && a.duration && isFinite(a.duration) ? a.currentTime / a.duration : 0;
      const upto = Math.min(p.heights.length, Math.floor(place * p.heights.length));
      if (analyser && upto > p.done) {
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (const s of buf) sum += s * s;
        const level = Math.min(1, Math.sqrt(sum / buf.length) * 4.2);
        for (let i = p.done; i < upto; i++) p.heights[i] = Math.max(0.05, level * (0.85 + 0.3 * Math.random()));
      }
      p.done = Math.max(p.done, upto);
      draw(place);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      // the take ends: whatever was heard stays printed in ink, the rest stays faint
      draw();
    };
  }, [playing, getAudio, draw]);

  const pick = (i: number) => {
    setAt(i);
    setText(voices[i].line);
    if (busy) stop();
    reset(voices[i]);
  };
  const onPlay = () => {
    if (state === 'playing') {
      stop();
      return;
    }
    if (!text.trim()) return;
    // the audio graph starts on the click itself, as browsers require
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC && !ctx.current) ctx.current = new AC();
      void ctx.current?.resume();
    } catch {
      ctx.current = null;
    }
    reset(voice);
    track('demo_play', { voice: voice.id });
    const cue = voice.emotion ? `<emotion value="${voice.emotion}"/> ` : '';
    play(`${cue}${text.trim()}`, { voice_id: voice.voiceId, volume: voice.level });
  };

  // the words come up in ink as they are spoken: each word's place in the line, against the audio's place
  const words = text.split(/(\s+)/);
  const total = Math.max(1, text.length);
  const starts = words.map((_, i) => words.slice(0, i).join('').length);
  // the word being spoken: the last one whose start the audio has passed (it stays marked across the gap after it)
  const nowAt = playing ? starts.reduce((last, s, i) => (words[i].trim() && s / total < progress / 100 ? i : last), -1) : -1;
  let seen = 0;

  return (
    <div className="demo">
      <ul className="demo__voices" aria-label="Call">
        {voices.map((v, i) => (
          <li key={v.id}>
            <button className="demo__voice" type="button" aria-pressed={i === at} onClick={() => pick(i)}>
              <span className="data" aria-hidden="true">
                {`0${i + 1}`}
              </span>
              <span className="demo__name">{v.name}</span>
              <span className="demo__tone data">
                {v.tone} · {v.direction}
              </span>
              <span className="demo__bars" aria-hidden="true">
                {v.bars.map((h, n) => (
                  <i key={n} style={{ height: `${h}%` }} />
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className={`demo__sheet${playing ? ' is-playing' : ''}`}>
        <label className="demo__label data" htmlFor="demo-text">
          <span>
            {voice.name}, {voice.tone.toLowerCase()}
          </span>
          <span>Edit the line</span>
        </label>
        <div className="demo__lines">
          <textarea
            ref={area}
            id="demo-text"
            className="demo__text"
            value={text}
            onChange={(e) => {
              setText(e.target.value.slice(0, MAX_CHARS));
              if (print.current.done) reset(voice);
            }}
            spellCheck={false}
            rows={3}
            placeholder="Type a line for the voice to say"
          />
          <p className="demo__said" aria-hidden="true">
            {words.map((wd, i) => {
              const start = seen;
              seen += wd.length;
              if (!wd.trim()) return wd;
              const said = playing && start / total < progress / 100;
              const now = i === nowAt;
              return (
                <span key={i} className={now ? 'is-now' : said ? 'is-said' : undefined}>
                  {wd}
                </span>
              );
            })}
          </p>
        </div>

        <div className="demo__print">
          <canvas ref={canvas} aria-hidden="true" />
        </div>

        <div className="demo__foot">
          <button
            className="demo__play"
            type="button"
            onClick={onPlay}
            disabled={state === 'loading' || !text.trim()}
            aria-label={state === 'playing' ? 'Stop' : state === 'loading' ? 'Generating the audio' : 'Play this line'}
          >
            {/* the Glitchtune mark: stepped on the glitch side, round on the tune side */}
            <svg className="demo__disc" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3H8v2H5v3H3v8h2v3h3v2h4A9 9 0 0 0 12 3Z" />
            </svg>
            {state === 'loading' ? <Loader2 className="demo__spin" /> : state === 'playing' ? <Square fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          <p className="demo__status data" aria-live="polite">
            <span>
              {state === 'loading'
                ? 'Generating the audio'
                : state === 'playing'
                  ? `Playing, ${voice.name.toLowerCase()}`
                  : state === 'error'
                    ? 'The audio did not load. Press play to try again.'
                    : 'Press play to hear it'}
            </span>
            <span>
              English, {text.length} of {MAX_CHARS}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
