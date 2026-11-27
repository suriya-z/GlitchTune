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
  ChevronDown,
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
    <div className="bg-[#111111]/95 backdrop-blur-sm rounded-xl border border-[#1a1a1a] p-8 lg:p-10">
      <div className="mb-10 relative group">
        <div className="relative rounded-lg border border-transparent transition-colors hover:border-[#333] focus-within:border-[#444]">
          <div
            ref={highlightRef}
            aria-hidden
            className="absolute inset-0 p-4 text-[22px] leading-[1.7] font-mono whitespace-pre-wrap break-words overflow-hidden pointer-events-none text-[#e0e0e0]"
          >
            {highlightTranscript(text)}
          </div>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleTextChange}
            onScroll={syncScroll}
            spellCheck={false}
            className="relative w-full bg-transparent text-transparent caret-white text-[22px] leading-[1.7] font-mono resize-none p-4 outline-none placeholder-[#555] min-h-[140px]"
            placeholder="Type your text here to convert to speech..."
            rows={5}
            style={{ caretColor: "white" }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-[11px] text-[#666] bg-[#333] px-2 py-1 rounded">
              editable
            </span>
          </div>
          <span className={`text-[11px] transition-colors ${
            text.length > MAX_CHARS * 0.9 ? 'text-amber-500' : 'text-[#555]'
          }`}>
            {text.length}/{MAX_CHARS}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        {demoCategories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all text-sm ${
                isActive
                  ? "text-white"
                  : "bg-transparent border-[#3a3a3a] text-[#999999] hover:border-[#555555] hover:text-white"
              }`}
              style={isActive ? {
                backgroundColor: `${cat.color}18`,
                borderColor: `${cat.color}50`,
                boxShadow: `0 0 12px ${cat.color}15`,
              } : undefined}
            >
              <Icon size={14} style={{ color: isActive ? cat.color : cat.color }} />
              {cat.label}
            </button>
          );
        })}
      </div>

      {state === "playing" && (
        <div className="mb-6">
          <div className="h-1 w-full bg-[#333] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-100 ease-linear"
              style={{
                width: `${progress}%`,
                backgroundColor: activeCat.color,
              }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-white hover:text-gray-200 transition-all text-sm">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            className="rounded-full overflow-hidden flex-shrink-0"
          >
            <clipPath id="flagClip">
              <circle cx="10" cy="10" r="10" />
            </clipPath>
            <g clipPath="url(#flagClip)">
              <rect width="20" height="20" fill="#b22234" />
              <rect y="1.54" width="20" height="1.54" fill="white" />
              <rect y="4.62" width="20" height="1.54" fill="white" />
              <rect y="7.69" width="20" height="1.54" fill="white" />
              <rect y="10.77" width="20" height="1.54" fill="white" />
              <rect y="13.85" width="20" height="1.54" fill="white" />
              <rect y="16.92" width="20" height="1.54" fill="white" />
              <rect width="8" height="10.77" fill="#3c3b6e" />
            </g>
          </svg>
          English
          <ChevronDown size={14} className="text-[#888]" />
        </button>

        <button
          onClick={handlePlay}
          disabled={state === "loading" || !text.trim()}
          className={`flex items-center gap-2.5 px-7 py-3 rounded-full font-medium transition-all text-sm border ${
            state === "playing"
              ? "bg-[#dc2626] text-white border-[#dc2626] hover:bg-[#b91c1c]"
              : state === "loading"
                ? "bg-[#e5e5e5] text-[#999] border-[#d4d4d4] cursor-wait"
                : state === "error"
                  ? "bg-[#fca5a5] text-[#991b1b] border-[#fca5a5]"
                  : "bg-white text-black border-[#e0e0e0] hover:bg-gray-100"
          }`}
        >
          {state === "loading" ? (
            <>
              <Loader2 size={12} className="animate-spin" />
              Generating...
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
  );
}
