import { useState, useEffect, useCallback } from 'react';
import {
  Headphones, Calendar, ShoppingCart, Gamepad2,
  Building2, GraduationCap, Plane, Utensils, Car, Landmark,
  Hotel, Briefcase, ArrowRight, Phone, Mic,
} from 'lucide-react';

interface UseCaseCardsProps {
  onCtaClick: () => void;
}

const industries = [
  {
    icon: Headphones, title: 'Call Centers', metric: '80%', punch: 'first-call resolution',
    transcript: [
      { role: 'ai', text: 'Hi, I see your order #4821 was delayed. Let me fix that right now.' },
      { role: 'user', text: 'Yes, it was supposed to arrive yesterday.' },
      { role: 'ai', text: 'Done — reshipped with priority. You\'ll have it by tomorrow 9 AM.' },
    ]
  },
  {
    icon: Calendar, title: 'Healthcare', metric: '3x', punch: 'fewer no-shows',
    transcript: [
      { role: 'ai', text: 'Hi Sarah, this is a reminder about your appointment tomorrow at 2 PM with Dr. Chen.' },
      { role: 'user', text: 'Oh right, can I reschedule to Thursday?' },
      { role: 'ai', text: 'Thursday 3 PM is open. Confirmed and added to your calendar.' },
    ]
  },
  {
    icon: ShoppingCart, title: 'E-Commerce', metric: '40%', punch: 'cost obliterated',
    transcript: [
      { role: 'ai', text: 'I found 3 options matching your search. The top-rated one is on sale today.' },
      { role: 'user', text: 'Add it to my cart with the blue color.' },
      { role: 'ai', text: 'Added. Applied your loyalty discount — saved $24. Ready to checkout?' },
    ]
  },
  {
    icon: Gamepad2, title: 'Gaming', metric: '10x', punch: 'player engagement',
    transcript: [
      { role: 'ai', text: 'Your guild raid starts in 10 minutes. Want me to notify your party?' },
      { role: 'user', text: 'Yes, and check if anyone needs healing potions.' },
      { role: 'ai', text: 'Notified 5 members. Two need potions — sent from your inventory.' },
    ]
  },
  {
    icon: Building2, title: 'Real Estate', metric: '65%', punch: 'leads qualified',
    transcript: [
      { role: 'ai', text: 'I have 4 listings matching your criteria in Westside under $800K.' },
      { role: 'user', text: 'Any with a backyard and garage?' },
      { role: 'ai', text: 'Two match. I\'ve scheduled viewings for Saturday — check your email.' },
    ]
  },
  {
    icon: GraduationCap, title: 'Education', metric: '2.5x', punch: 'engagement lift',
    transcript: [
      { role: 'ai', text: 'You scored 85% on Chapter 4. Want to review the questions you missed?' },
      { role: 'user', text: 'Yeah, especially the calculus ones.' },
      { role: 'ai', text: 'Here\'s a personalized practice set. I\'ll quiz you again in 2 days.' },
    ]
  },
  {
    icon: Plane, title: 'Travel', metric: '90%', punch: 'faster resolution',
    transcript: [
      { role: 'ai', text: 'Your flight UA442 is delayed 2 hours. I found an alternative departing in 40 min.' },
      { role: 'user', text: 'Book it, same class.' },
      { role: 'ai', text: 'Rebooked on UA510, Gate B12. Boarding pass sent to your phone.' },
    ]
  },
  {
    icon: Utensils, title: 'Restaurants', metric: '35%', punch: 'larger orders',
    transcript: [
      { role: 'ai', text: 'Welcome back! Your usual — spicy salmon roll with miso soup?' },
      { role: 'user', text: 'Yes, and add the new truffle edamame.' },
      { role: 'ai', text: 'Great choice. Order placed — ready in 18 minutes for pickup.' },
    ]
  },
  {
    icon: Car, title: 'Automotive', metric: '50%', punch: 'more bookings',
    transcript: [
      { role: 'ai', text: 'Your car\'s service is due. I have openings Tuesday and Thursday morning.' },
      { role: 'user', text: 'Thursday works. Is the loaner available?' },
      { role: 'ai', text: 'Booked Thursday 8 AM with loaner reserved. See you then.' },
    ]
  },
  {
    icon: Landmark, title: 'Finance', metric: '70%', punch: 'calls contained',
    transcript: [
      { role: 'ai', text: 'I noticed an unusual $3,200 charge on your account. Was this you?' },
      { role: 'user', text: 'No, that\'s not mine. Block it.' },
      { role: 'ai', text: 'Card frozen, charge disputed, new card shipping overnight. You\'re protected.' },
    ]
  },
  {
    icon: Hotel, title: 'Hospitality', metric: '4.8★', punch: 'guest rating',
    transcript: [
      { role: 'ai', text: 'Good evening, Mr. Park. Your room is ready — upgraded to ocean view.' },
      { role: 'user', text: 'Wonderful. Can I get late checkout Sunday?' },
      { role: 'ai', text: 'Done, checkout extended to 2 PM. Spa menu sent to your room tablet.' },
    ]
  },
  {
    icon: Briefcase, title: 'Recruiting', metric: '60%', punch: 'time reclaimed',
    transcript: [
      { role: 'ai', text: 'I screened 47 applicants. 8 match your senior React role perfectly.' },
      { role: 'user', text: 'Show me the top 3 with availability this week.' },
      { role: 'ai', text: 'Here they are. Interview slots sent — 2 already confirmed.' },
    ]
  },
];

export default function UseCaseCards({ onCtaClick }: UseCaseCardsProps) {
  const [active, setActive] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % industries.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setVisibleMessages(0);
    const t1 = setTimeout(() => setVisibleMessages(1), 200);
    const t2 = setTimeout(() => setVisibleMessages(2), 700);
    const t3 = setTimeout(() => setVisibleMessages(3), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [active]);

  const current = industries[active];
  const Icon = current.icon;

  return (
    <section id="solutions" aria-label="Voice AI solutions across industries" className="bg-[#0d0d0d] pt-14 pb-8 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#ffb800] mb-5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
            Every Industry. Every Call. Every Time.
          </p>
          <h2
            className="text-white text-4xl md:text-6xl leading-[1.05]"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            The first rule is — you don't miss a call.
          </h2>
        </header>

        {/* Main showcase area */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-0">
          {/* Left - metric + context */}
          <div className="flex flex-col justify-center">
            <div key={`header-${active}`} className="flex items-center gap-4 mb-6 gt-metric-in">
              <div className="w-12 h-12 rounded-full bg-[#ffb800] flex items-center justify-center">
                <Icon size={20} className="text-black" />
              </div>
              <div>
                <span className="text-white text-lg font-semibold block" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {current.title}
                </span>
                <span className="text-[#555] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Voice AI for {current.title.toLowerCase()}
                </span>
              </div>
            </div>
            <span
              key={active}
              className="block text-[80px] md:text-[100px] lg:text-[130px] font-black leading-[0.85] text-white gt-metric-in"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900 }}
            >
              {current.metric}
            </span>
            <span
              key={`label-${active}`}
              className="block text-[#ffb800] text-lg md:text-xl lg:text-2xl tracking-wide mt-3 gt-metric-in"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, animationDelay: '100ms' }}
            >
              {current.punch}
            </span>
            <button
              onClick={onCtaClick}
              className="group flex items-center gap-3 text-white text-[13px] tracking-[0.1em] uppercase border border-[#333] hover:border-[#ffb800] px-8 py-4 rounded-full transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,184,0,0.12)] mt-8 w-fit"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Take control
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right - live conversation simulation */}
          <div className="relative bg-[#0a0a0a] border border-[#1a1a1a] rounded-3xl p-6 lg:p-8 flex flex-col min-h-[360px]">
            {/* Call header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Phone size={14} className="text-[#ffb800]" />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </div>
                <span className="text-[11px] tracking-[0.15em] uppercase text-[#555]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Live call simulation
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mic size={12} className="text-[#ffb800]" />
                <div className="flex gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-0.5 bg-[#ffb800] rounded-full animate-pulse"
                      style={{ height: `${8 + Math.random() * 10}px`, animationDelay: `${i * 150}ms` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Conversation */}
            <div className="flex-1 flex flex-col gap-4 justify-center">
              {current.transcript.map((msg, i) => (
                <div
                  key={`${active}-${i}`}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} transition-all duration-500 ${
                    i < visibleMessages ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'ai'
                        ? 'bg-[#1a1a1a] text-[#ccc] rounded-bl-sm'
                        : 'bg-[#ffb800]/10 text-[#e5e5e5] border border-[#ffb800]/20 rounded-br-sm'
                    }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {msg.role === 'ai' && (
                      <span className="text-[10px] text-[#ffb800] font-medium block mb-1 uppercase tracking-wider">Glitchtune AI</span>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Subtle footer */}
            <div className="mt-4 pt-3 border-t border-[#1a1a1a] flex items-center justify-between">
              <span className="text-[10px] text-[#333]" style={{ fontFamily: "'Inter', sans-serif" }}>
                Avg. resolution: 28 seconds
              </span>
              <span className="text-[10px] text-[#333]" style={{ fontFamily: "'Inter', sans-serif" }}>
                CSAT: 4.9/5
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
