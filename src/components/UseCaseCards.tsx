import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface UseCaseCardsProps {
  onCtaClick: () => void;
}

const industries = [
  {
    title: 'Call Centers', time: '23:52', need: 'Order #4821 delayed', outcome: 'Reshipped, priority', metric: '80%', punch: 'first-call resolution',
    transcript: [
      { role: 'ai', text: 'Hi, I see your order #4821 was delayed. Let me fix that right now.' },
      { role: 'user', text: 'Yes, it was supposed to arrive yesterday.' },
      { role: 'ai', text: 'Done — reshipped with priority. You\'ll have it by tomorrow 9 AM.' },
    ]
  },
  {
    title: 'Healthcare', time: '07:10', need: 'Reschedule appointment', outcome: 'Moved to Thu, 3 PM', metric: '3x', punch: 'fewer no-shows',
    transcript: [
      { role: 'ai', text: 'Hi Sarah, this is a reminder about your appointment tomorrow at 2 PM with Dr. Chen.' },
      { role: 'user', text: 'Oh right, can I reschedule to Thursday?' },
      { role: 'ai', text: 'Thursday 3 PM is open. Confirmed and added to your calendar.' },
    ]
  },
  {
    title: 'E-Commerce', time: '21:30', need: 'Find a product', outcome: 'In cart, saved $24', metric: '40%', punch: 'cost obliterated',
    transcript: [
      { role: 'ai', text: 'I found 3 options matching your search. The top-rated one is on sale today.' },
      { role: 'user', text: 'Add it to my cart with the blue color.' },
      { role: 'ai', text: 'Added. Applied your loyalty discount — saved $24. Ready to checkout?' },
    ]
  },
  {
    title: 'Gaming', time: '01:15', need: 'Raid party check', outcome: '5 notified, potions sent', metric: '10x', punch: 'player engagement',
    transcript: [
      { role: 'ai', text: 'Your guild raid starts in 10 minutes. Want me to notify your party?' },
      { role: 'user', text: 'Yes, and check if anyone needs healing potions.' },
      { role: 'ai', text: 'Notified 5 members. Two need potions — sent from your inventory.' },
    ]
  },
  {
    title: 'Real Estate', time: '19:40', need: 'Westside under $800K', outcome: '2 viewings booked', metric: '65%', punch: 'leads qualified',
    transcript: [
      { role: 'ai', text: 'I have 4 listings matching your criteria in Westside under $800K.' },
      { role: 'user', text: 'Any with a backyard and garage?' },
      { role: 'ai', text: 'Two match. I\'ve scheduled viewings for Saturday — check your email.' },
    ]
  },
  {
    title: 'Education', time: '22:05', need: 'Review Chapter 4', outcome: 'Practice set sent', metric: '2.5x', punch: 'engagement lift',
    transcript: [
      { role: 'ai', text: 'You scored 85% on Chapter 4. Want to review the questions you missed?' },
      { role: 'user', text: 'Yeah, especially the calculus ones.' },
      { role: 'ai', text: 'Here\'s a personalized practice set. I\'ll quiz you again in 2 days.' },
    ]
  },
  {
    title: 'Travel', time: '04:12', need: 'Flight UA442 delayed', outcome: 'Rebooked on UA510', metric: '90%', punch: 'faster resolution',
    transcript: [
      { role: 'ai', text: 'Your flight UA442 is delayed 2 hours. I found an alternative departing in 40 min.' },
      { role: 'user', text: 'Book it, same class.' },
      { role: 'ai', text: 'Rebooked on UA510, Gate B12. Boarding pass sent to your phone.' },
    ]
  },
  {
    title: 'Restaurants', time: '18:25', need: 'The usual, plus one', outcome: 'Ready in 18 min', metric: '35%', punch: 'larger orders',
    transcript: [
      { role: 'ai', text: 'Welcome back! Your usual — spicy salmon roll with miso soup?' },
      { role: 'user', text: 'Yes, and add the new truffle edamame.' },
      { role: 'ai', text: 'Great choice. Order placed — ready in 18 minutes for pickup.' },
    ]
  },
  {
    title: 'Automotive', time: '08:00', need: 'Service is due', outcome: 'Thu 8 AM, loaner held', metric: '50%', punch: 'more bookings',
    transcript: [
      { role: 'ai', text: 'Your car\'s service is due. I have openings Tuesday and Thursday morning.' },
      { role: 'user', text: 'Thursday works. Is the loaner available?' },
      { role: 'ai', text: 'Booked Thursday 8 AM with loaner reserved. See you then.' },
    ]
  },
  {
    title: 'Finance', time: '02:47', need: 'Unusual $3,200 charge', outcome: 'Card frozen, disputed', metric: '70%', punch: 'calls contained',
    transcript: [
      { role: 'ai', text: 'I noticed an unusual $3,200 charge on your account. Was this you?' },
      { role: 'user', text: 'No, that\'s not mine. Block it.' },
      { role: 'ai', text: 'Card frozen, charge disputed, new card shipping overnight. You\'re protected.' },
    ]
  },
  {
    title: 'Hospitality', time: '20:15', need: 'Late checkout', outcome: 'Extended to 2 PM', metric: '4.8★', punch: 'guest rating',
    transcript: [
      { role: 'ai', text: 'Good evening, Mr. Park. Your room is ready — upgraded to ocean view.' },
      { role: 'user', text: 'Wonderful. Can I get late checkout Sunday?' },
      { role: 'ai', text: 'Done, checkout extended to 2 PM. Spa menu sent to your room tablet.' },
    ]
  },
  {
    title: 'Recruiting', time: '10:30', need: 'Screen 47 applicants', outcome: '8 matched, 2 booked', metric: '60%', punch: 'time reclaimed',
    transcript: [
      { role: 'ai', text: 'I screened 47 applicants. 8 match your senior React role perfectly.' },
      { role: 'user', text: 'Show me the top 3 with availability this week.' },
      { role: 'ai', text: 'Here they are. Interview slots sent — 2 already confirmed.' },
    ]
  },
];

type Entry = (typeof industries)[number];

const log = [...industries].sort((a, b) => a.time.localeCompare(b.time));
const START = Math.max(0, log.findIndex((e) => e.time === '02:47'));

function Transcript({ entry, index }: { entry: Entry; index: number }) {
  return (
    <article className="gt-paper gt-paper-in rounded-[2px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]" aria-live="polite">
      <header className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-[#1a1712]/20">
        <div>
          <p className="gt-kicker text-[#1a1712]/60">Transcript / File {String(index + 1).padStart(3, '0')}</p>
          <h3 className="gt-serif text-[30px] leading-[1.15] mt-1">{entry.title}</h3>
        </div>
        <p className="gt-mono text-[11px] text-[#1a1712]/60 text-right leading-[1.6]">
          {entry.time}<br />Line 01
        </p>
      </header>
      <ol className="px-6 sm:px-8 py-6 space-y-5">
        {entry.transcript.map((msg, i) => (
          <li key={i} className="grid grid-cols-[64px_1fr] gap-3 gt-row-in" style={{ animationDelay: `${200 + i * 380}ms` }}>
            <span className={`gt-mono text-[10px] tracking-[0.14em] pt-1.5 ${msg.role === 'ai' ? 'text-[#8a5a00]' : 'text-[#1a1712]/50'}`}>
              {msg.role === 'ai' ? 'AGENT' : 'CALLER'}
            </span>
            <p className={msg.role === 'ai' ? 'gt-serif text-[19px] leading-[1.45]' : 'text-[15px] leading-[1.6] text-[#1a1712]/80'}>
              {msg.text}
            </p>
          </li>
        ))}
      </ol>
      <footer className="relative flex items-end justify-between gap-4 px-6 sm:px-8 pb-6 pt-4 border-t border-dashed border-[#1a1712]/25">
        <div>
          <span className="block text-[56px] leading-none tracking-[-0.04em]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>{entry.metric}</span>
          <span className="block text-[14px] mt-1 text-[#1a1712]/70">{entry.punch}</span>
        </div>
        <span className="gt-mono text-[11px] tracking-[0.2em] uppercase border-2 border-[#b3261e] text-[#b3261e] px-3 py-1.5 -rotate-6 opacity-80" aria-hidden="true">
          Resolved
        </span>
      </footer>
    </article>
  );
}

export default function UseCaseCards({ onCtaClick }: UseCaseCardsProps) {
  const [active, setActive] = useState(START);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.15);

  useEffect(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (!auto || paused || !isVisible) return;
    const id = window.setInterval(() => setActive((p) => (p + 1) % log.length), 6000);
    return () => window.clearInterval(id);
  }, [auto, paused, isVisible]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section ref={ref} id="solutions" aria-label="Voice AI solutions across industries" className="bg-[#0d0d0d] pt-20 pb-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
          <div className="lg:col-span-8">
            <p className="gt-kicker text-[#ffb800] mb-5">The night shift log / Every industry, every call</p>
            <h2 className="gt-serif text-white text-[clamp(40px,6vw,88px)] leading-[1.0] tracking-[-0.025em]">
              The first rule is <span className="text-[#ffb800]">&mdash;</span><br className="hidden md:block" /> you don&rsquo;t miss a call.
            </h2>
          </div>
          <p className="lg:col-span-4 text-[#8a8a8a] text-[15px] leading-[1.6] max-w-sm">
            Twelve industries, one line that never goes to voicemail. Open any entry to read the full call.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="hidden sm:grid grid-cols-[64px_150px_1fr_auto] gap-4 px-4 pb-3 border-b border-[#2a2a2a] gt-kicker text-[#555]">
              <span>Time</span><span>Line</span><span>Caller needed</span><span>Outcome</span>
            </div>
            <ul>
              {log.map((entry, i) => {
                const isActive = i === active;
                return (
                  <li
                    key={entry.title}
                    className={`border-b border-[#1a1a1a] ${isVisible ? 'gt-row-in' : 'opacity-0'}`}
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <button
                      onClick={() => select(i)}
                      aria-expanded={isActive}
                      className={`relative w-full text-left grid grid-cols-[52px_1fr_auto] sm:grid-cols-[64px_150px_1fr_auto] gap-x-4 gap-y-1 items-baseline px-4 py-4 transition-colors duration-300 ${
                        isActive ? 'bg-[#131313]' : 'hover:bg-[#101010]'
                      }`}
                    >
                      <span className={`absolute left-0 top-0 bottom-0 w-[2px] bg-[#ffb800] origin-top transition-transform duration-500 ${isActive ? 'scale-y-100' : 'scale-y-0'}`} />
                      <span className={`gt-mono text-[12px] tabular-nums ${isActive ? 'text-[#ffb800]' : 'text-[#666]'}`}>{entry.time}</span>
                      <span className={`text-[15px] ${isActive ? 'text-white' : 'text-[#cfcfcf]'}`}>{entry.title}</span>
                      <span className="hidden sm:block text-[14px] text-[#8a8a8a] truncate">{entry.need}</span>
                      <span className={`gt-mono text-[11px] text-right ${isActive ? 'text-white' : 'text-[#777]'}`}>{entry.outcome}</span>
                      <span className="sm:hidden col-start-2 col-span-2 text-[13px] text-[#777]">{entry.need}</span>
                    </button>
                    {isActive && (
                      <div className="lg:hidden px-1 pb-6 pt-2">
                        <Transcript entry={entry} index={i} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
              <button
                onClick={onCtaClick}
                className="gt-btn-glow group flex items-center gap-3 text-white text-[12px] tracking-[0.14em] uppercase border border-[#333] hover:border-[#ffb800] px-8 py-4 rounded-full transition-colors"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Take control
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <span className="gt-kicker text-[#555]">Avg. resolution 28s / CSAT 4.9</span>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28">
              <Transcript key={active} entry={log[active]} index={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
