import { useEffect, useRef, useState } from 'react';
import { Loader2, Play, Square } from 'lucide-react';
import { useTTS } from '../hooks/useTTS';
import { setVoice } from '../motion/signal';
import { track } from '../lib/analytics';

const MAX_CHARS = 500;

// Five voices. `cue` is what the engine is told before the line (its tone and pace); the reader
// sees it as the plain word in `tone`, never as markup. `bars` is the voice's own still mark.
const voices = [
  {
    id: 'concierge',
    name: 'Concierge',
    tone: 'Excited',
    voiceId: 'cbaf8084-f009-4838-a096-07ee2e6612b1',
    cue: '<emotion value="excited"/>',
    line: 'Oh wow, Valentine’s Day snuck up on you, huh? Don’t worry, we’ll get you a table, no problem! Let’s make it special.',
    bars: [30, 55, 80, 100, 70, 45, 85, 60, 35, 65, 90, 50],
  },
  {
    id: 'customer-support',
    name: 'Customer support',
    tone: 'Sympathetic',
    voiceId: '6ccbfb76-1fc6-48f7-b71d-91ac6298247b',
    cue: '<emotion value="sympathetic"/>',
    line: 'I completely understand your concern about the delivery delay. Let me look into this right away and find the best solution for you.',
    bars: [40, 50, 62, 70, 76, 70, 60, 66, 74, 64, 52, 42],
  },
  {
    id: 'companion',
    name: 'Companion',
    tone: 'Happy',
    voiceId: 'cc00e582-ed66-4004-8336-0175b85c85f6',
    cue: '<emotion value="happy"/>',
    line: 'Hey, it’s so good to hear from you! I was just thinking about that movie you recommended. It was absolutely fantastic.',
    bars: [25, 45, 70, 55, 85, 65, 40, 75, 95, 60, 45, 30],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    tone: 'Determined',
    voiceId: '0834f3df-e650-4766-a20c-5a93a43aa6e3',
    cue: '<emotion value="determined"/><speed ratio="0.9"/>',
    line: 'Halt, brave adventurer! The Shadow Realm awaits beyond these gates. Steel your nerves and ready your blade, few who enter ever return unchanged.',
    bars: [100, 35, 90, 30, 75, 100, 40, 85, 30, 95, 45, 80],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    tone: 'Confident',
    voiceId: 'c961b81c-a935-4c17-bfb3-ba2239de8c2f',
    cue: '<emotion value="confident"/><speed ratio="1.1"/>',
    line: 'Great news: your shipment has cleared customs and is now en route to the distribution center. Expected delivery is within 2 business days.',
    bars: [60, 72, 60, 78, 64, 80, 66, 76, 62, 74, 60, 70],
  },
];

/** The voice demo: pick a voice on the left, read or rewrite its line on the sheet, press play. */
export default function DemoBox() {
  const [at, setAt] = useState(0);
  const [text, setText] = useState(voices[0].line);
  const { state, progress, play, stop } = useTTS();
  const area = useRef<HTMLTextAreaElement>(null);
  const voice = voices[at];
  const busy = state === 'playing' || state === 'loading';

  // the signal line above the demo speaks up while the voice plays
  useEffect(() => {
    setVoice(state === 'playing');
    return () => setVoice(false);
  }, [state]);

  // the sheet grows with the line
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const pick = (i: number) => {
    setAt(i);
    setText(voices[i].line);
    if (busy) stop();
  };
  const onPlay = () => {
    if (state === 'playing') stop();
    else if (text.trim()) {
      track('demo_play');
      play(`${voice.cue} ${text.trim()}`, { voice_id: voice.voiceId });
    }
  };

  return (
    <div className="demo">
      <ul className="demo__voices" aria-label="Voice">
        {voices.map((v, i) => (
          <li key={v.id}>
            <button className="demo__voice" type="button" aria-pressed={i === at} onClick={() => pick(i)}>
              <span className="data" aria-hidden="true">
                {`0${i + 1}`}
              </span>
              <span className="demo__name">{v.name}</span>
              <span className="demo__tone data">{v.tone}</span>
              <span className="demo__bars" aria-hidden="true">
                {v.bars.map((h, n) => (
                  <i key={n} style={{ height: `${h}%` }} />
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="demo__sheet">
        <label className="demo__label data" htmlFor="demo-text">
          <span>
            {voice.name}, {voice.tone.toLowerCase()}
          </span>
          <span>Edit the line</span>
        </label>
        <textarea
          ref={area}
          id="demo-text"
          className="demo__text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          spellCheck={false}
          rows={3}
          placeholder="Type a line for the voice to say"
        />
        <div className="demo__foot">
          <button
            className="demo__play"
            type="button"
            onClick={onPlay}
            disabled={state === 'loading' || !text.trim()}
            aria-label={state === 'playing' ? 'Stop' : state === 'loading' ? 'Generating the audio' : 'Play this line'}
          >
            {state === 'loading' ? <Loader2 className="demo__spin" /> : state === 'playing' ? <Square fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          <div className="demo__meter">
            <div className="demo__track" aria-hidden="true">
              <span style={{ width: state === 'playing' ? `${progress}%` : 0 }} />
            </div>
            <p className="data" aria-live="polite">
              <span>
                {state === 'loading'
                  ? 'Generating the audio'
                  : state === 'playing'
                    ? 'Playing'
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
    </div>
  );
}
