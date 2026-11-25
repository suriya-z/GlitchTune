import { useState, useRef, useEffect, useCallback } from "react";
import {
  Play,
  Square,
  Loader2,
  Bell,
  Phone,
  User,
  Gamepad2,
  Truck,
} from "lucide-react";
import { useTTS } from "../hooks/useTTS";

const MAX_CHARS = 500;

interface DemoCategory {
  id: string;
  label: string;
  icon: typeof Bell;
  color: string;
  voiceId: string;
  emotion: string;
  speed?: number;
}

const demoCategories: DemoCategory[] = [
  {
    id: "concierge",
    label: "Concierge",
    icon: Bell,
    color: "#f59e0b",
    voiceId: "cbaf8084-f009-4838-a096-07ee2e6612b1",
    emotion: "enthusiastic",
    speed: 1.0,
  },
  {
    id: "customer-support",
    label: "Customer Support",
    icon: Phone,
    color: "#22c55e",
    voiceId: "6ccbfb76-1fc6-48f7-b71d-91ac6298247b",
    emotion: "sympathetic",
    speed: 0.95,
  },
  {
    id: "companion",
    label: "Companion",
    icon: User,
    color: "#ec4899",
    voiceId: "cc00e582-ed66-4004-8336-0175b85c85f6",
    emotion: "affectionate",
    speed: 0.9,
  },
  {
    id: "gaming",
    label: "Gaming",
    icon: Gamepad2,
    color: "#ef4444",
    voiceId: "0834f3df-e650-4766-a20c-5a93a43aa6e3",
    emotion: "determined",
    speed: 1.1,
  },
  {
    id: "logistics",
    label: "Logistics",
    icon: Truck,
    color: "#f97316",
    voiceId: "c961b81c-a935-4c17-bfb3-ba2239de8c2f",
    emotion: "confident",
    speed: 1.05,
  },
];

const demoTexts: Record<string, string> = {
  concierge:
    '<emotion value="excited"/> Oh wow, Valentine\'s Day snuck up on you, huh? [laughter] Don\'t worry — we\'ll get you a table, no problem! <emotion value="enthusiastic"/> Let\'s make it special.',
  "customer-support":
    '<emotion value="sympathetic"/> I completely understand your concern about the delivery delay. <emotion value="calm"/> Let me look into this right away and find the best solution for you.',
  companion:
    '<emotion value="happy"/> Hey, it\'s so good to hear from you! <emotion value="enthusiastic"/> I was just thinking about that movie you recommended — it was absolutely fantastic.',
  gaming:
    '<emotion value="determined"/><speed ratio="0.9"/> Halt, brave adventurer! The Shadow Realm awaits beyond these gates. <emotion value="mysterious"/> Steel your nerves and ready your blade — few who enter ever return unchanged.',
  logistics:
    '<emotion value="confident"/><speed ratio="1.1"/> Great news — your shipment has cleared customs and is now en route to the distribution center. Expected delivery is within 2 business days.',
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
      <span key={match.index} className="text-[#ffb800] font-medium">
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

  return (
    <div className="bg-[#0f0f0f] border border-[#232323] rounded-sm">
      <div className="flex items-center justify-between px-6 lg:px-10 py-3 border-b border-[#1c1c1c] gt-kicker text-[#5c5c5c]">
        <span className="flex items-center gap-2">
          <span className={state === "playing" ? "gt-onair" : "w-1.5 h-1.5 rounded-full bg-[#333]"} />
          {state === "playing" ? "Recording / on air" : "Script / Take 01"}
        </span>
        <span className="hidden sm:inline">Voice EN-US</span>
      </div>
      <div className="p-6 lg:p-10">
      <div className="mb-8 relative group">
        <div className="relative border-l border-[#2a2a2a] focus-within:border-[#ffb800] transition-colors">
          <div
            ref={highlightRef}
            aria-hidden
            className="absolute inset-0 p-4 text-[20px] sm:text-[24px] leading-[1.6] gt-serif whitespace-pre-wrap break-words overflow-hidden pointer-events-none text-[#e8e8e8]"
          >
            {highlightTranscript(text)}
          </div>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleTextChange}
            onScroll={syncScroll}
            spellCheck={false}
            aria-label="Demo script"
            className="relative w-full bg-transparent text-transparent caret-white text-[20px] sm:text-[24px] leading-[1.6] gt-serif resize-none p-4 outline-none placeholder-[#555] min-h-[140px]"
            placeholder="Type your text here to convert to speech..."
            rows={5}
            style={{ caretColor: "#ffb800" }}
          />
        </div>
        <div className="flex items-center justify-between mt-2 gt-kicker">
          <span className="text-[#555] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">Editable script</span>
          <span className={text.length > MAX_CHARS * 0.9 ? 'text-amber-500' : 'text-[#555]'}>
            {text.length}/{MAX_CHARS}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-[#1f1f1f] mb-8" role="group" aria-label="Voice channels">
        {demoCategories.map((cat, i) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              aria-pressed={isActive}
              className={`relative text-left px-4 py-3 border-r border-b border-[#1f1f1f] transition-colors ${
                isActive ? "bg-[#151515] text-white" : "text-[#8a8a8a] hover:text-white hover:bg-[#121212]"
              }`}
            >
              <span className="flex items-center justify-between gt-mono text-[10px] tracking-[0.16em] text-[#555] mb-2">
                CH 0{i + 1}
                <Icon size={13} style={{ color: isActive ? cat.color : "#555" }} />
              </span>
              <span className="text-[14px]">{cat.label}</span>
              <span
                className="absolute left-0 right-0 bottom-0 h-[2px] origin-left transition-transform duration-500"
                style={{ backgroundColor: cat.color, transform: `scaleX(${isActive ? 1 : 0})` }}
              />
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-5">
        <div className="flex-1 flex items-center gap-3" aria-hidden="true">
          <span className="gt-mono text-[11px] text-[#666] tabular-nums w-10">{String(Math.round(state === "playing" ? progress : 0)).padStart(3, "0")}%</span>
          <div className="relative flex-1 h-px bg-[#2a2a2a]">
            <div className="absolute inset-y-0 left-0 bg-[#ffb800]" style={{ width: `${state === "playing" ? progress : 0}%` }} />
            <div
              className="absolute -top-[7px] w-px h-[15px] bg-white transition-[left] duration-100 ease-linear"
              style={{ left: `${state === "playing" ? progress : 0}%` }}
            />
          </div>
        </div>

        <button
          onClick={handlePlay}
          disabled={state === "loading" || !text.trim()}
          className={`gt-btn-glow flex items-center gap-2.5 px-7 py-3 rounded-full font-medium transition-colors text-[12px] tracking-[0.14em] uppercase border ${
            state === "playing"
              ? "bg-[#ff2d6f] text-white border-[#ff2d6f]"
              : state === "loading"
                ? "bg-[#e5e5e5] text-[#777] border-[#d4d4d4] cursor-wait"
                : state === "error"
                  ? "bg-[#fca5a5] text-[#7f1d1d] border-[#fca5a5]"
                  : "bg-white text-black border-white hover:bg-[#f0f0f0]"
          }`}
        >
          {state === "loading" ? (
            <>
              <Loader2 size={12} className="animate-spin" />
              Generating
            </>
          ) : state === "playing" ? (
            <>
              <Square size={10} fill="currentColor" />
              Stop
            </>
          ) : state === "error" ? (
            <>
              <Play size={12} fill="currentColor" />
              Retry
            </>
          ) : (
            <>
              <Play size={12} fill="currentColor" />
              Play
            </>
          )}
        </button>
      </div>
      </div>
    </div>
  );
}
