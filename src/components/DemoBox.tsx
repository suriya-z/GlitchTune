import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Square, Loader2 } from "lucide-react";
import { useTTS } from "../hooks/useTTS";
import { setVoice } from "../motion/signal";

const MAX_CHARS = 500;

interface DemoCategory {
  id: string;
  label: string;
  voiceId: string;
  emotion: string;
  speed?: number;
}

const demoCategories: DemoCategory[] = [
  {
    id: "concierge",
    label: "Concierge",
    voiceId: "cbaf8084-f009-4838-a096-07ee2e6612b1",
    emotion: "enthusiastic",
    speed: 1.0,
  },
  {
    id: "customer-support",
    label: "Customer Support",
    voiceId: "6ccbfb76-1fc6-48f7-b71d-91ac6298247b",
    emotion: "sympathetic",
    speed: 0.95,
  },
  {
    id: "companion",
    label: "Companion",
    voiceId: "cc00e582-ed66-4004-8336-0175b85c85f6",
    emotion: "affectionate",
    speed: 0.9,
  },
  {
    id: "gaming",
    label: "Gaming",
    voiceId: "0834f3df-e650-4766-a20c-5a93a43aa6e3",
    emotion: "determined",
    speed: 1.1,
  },
  {
    id: "logistics",
    label: "Logistics",
    voiceId: "c961b81c-a935-4c17-bfb3-ba2239de8c2f",
    emotion: "confident",
    speed: 1.05,
  },
];

const demoTexts: Record<string, string> = {
  concierge:
    '<emotion value="excited"/> Oh wow, Valentine\'s Day snuck up on you, huh? [laughter] Don\'t worry, we\'ll get you a table, no problem! <emotion value="enthusiastic"/> Let\'s make it special.',
  "customer-support":
    '<emotion value="sympathetic"/> I completely understand your concern about the delivery delay. <emotion value="calm"/> Let me look into this right away and find the best solution for you.',
  companion:
    '<emotion value="happy"/> Hey, it\'s so good to hear from you! <emotion value="enthusiastic"/> I was just thinking about that movie you recommended. It was absolutely fantastic.',
  gaming:
    '<emotion value="determined"/><speed ratio="0.9"/> Halt, brave adventurer! The Shadow Realm awaits beyond these gates. <emotion value="mysterious"/> Steel your nerves and ready your blade, few who enter ever return unchanged.',
  logistics:
    '<emotion value="confident"/><speed ratio="1.1"/> Great news: your shipment has cleared customs and is now en route to the distribution center. Expected delivery is within 2 business days.',
};

function highlightTranscript(input: string): React.ReactNode[] {
  const tagPattern = /(<(?:emotion|speed|volume|break)\s[^>]*\/>)|(\[laughter\])/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tagPattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      parts.push(input.slice(lastIndex, match.index));
    }
    parts.push(
      <span key={match.index} className="text-amber">
        {match[0]}
      </span>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    parts.push(input.slice(lastIndex));
  }

  return parts;
}

export default function DemoBox() {
  const [activeCategory, setActiveCategory] = useState("concierge");
  const [text, setText] = useState(demoTexts["concierge"]);
  const { state, progress, play, stop } = useTTS();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const activeCat = demoCategories.find((c) => c.id === activeCategory)!;

  // the signal line above the demo speaks up while the voice plays
  useEffect(() => {
    setVoice(state === "playing");
    return () => setVoice(false);
  }, [state]);

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setText(demoTexts[id] || "");
    if (state === "playing" || state === "loading") {
      stop();
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= MAX_CHARS) {
      setText(value);
    }
  };

  const handlePlay = () => {
    if (state === "playing") {
      stop();
    } else if (text.trim()) {
      play(text.trim(), {
        voice_id: activeCat.voiceId,
      });
    }
  };

  const syncScroll = useCallback(() => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  }, []);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [text]);


  const typeClass =
    "p-5 md:p-7 font-mono text-[14px] md:text-[16px] leading-[1.85] whitespace-pre-wrap break-words";

  return (
    <div className="border border-line-2 bg-night-1 rounded-none overflow-hidden">
      <div role="tablist" aria-label="Voice" className="flex flex-wrap border-b border-line-2">
        {demoCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(cat.id)}
              className={`relative flex shrink-0 items-center gap-2.5 px-5 py-4 text-[13.5px] transition-colors duration-500 ${
                isActive ? "text-ink" : "text-ink-3 hover:text-ink-2"
              }`}
            >
                            {cat.label}
              <span
                className={`absolute inset-x-0 bottom-[-1px] h-px origin-left bg-amber transition-transform duration-700 ease-decay ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <label htmlFor="demo-text" className="block px-5 pt-4 text-[13px] font-medium text-ink-2 md:px-7">
        Text to speak
      </label>
      <div className="relative">
        <div ref={highlightRef} aria-hidden className={`absolute inset-0 overflow-hidden pointer-events-none text-ink ${typeClass}`}>
          {highlightTranscript(text)}
        </div>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleTextChange}
          onScroll={syncScroll}
          spellCheck={false}
          id="demo-text"
          className={`relative block w-full min-h-[110px] md:min-h-[190px] resize-none bg-transparent text-transparent caret-amber outline-none placeholder:text-ink-3 ${typeClass}`}
          placeholder="Type your text here to convert to speech..."
          rows={5}
        />
      </div>

      <div className="relative h-px bg-line-2">
        <span
          className="absolute bottom-0 left-0 h-px bg-amber transition-[width] duration-100 ease-linear"
          style={{ width: state === "playing" ? `${progress}%` : 0 }}
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line-2 px-5 py-4 md:px-7">
        <span className={`font-mono text-[13px] tabular-nums ${text.length > MAX_CHARS * 0.9 ? "text-amber" : "text-ink-3"}`}>
          English, {text.length} of {MAX_CHARS} characters
        </span>

        <button
          type="button"
          onClick={handlePlay}
          disabled={state === "loading" || !text.trim()}
          className={`btn btn--s ${state === "playing" ? "btn--ghost" : ""} disabled:cursor-wait disabled:opacity-60`}
        >
          {state === "loading" ? (
            <>
              <Loader2 size={13} className="animate-spin" />
              Generating
            </>
          ) : state === "playing" ? (
            <>
              <Square size={10} fill="currentColor" />
              Stop
            </>
          ) : (
            <>
              <Play size={12} fill="currentColor" />
              {state === "error" ? "Retry" : "Play"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
