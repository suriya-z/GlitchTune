import { Phone, Calendar, Clock, MessageSquare, Users, Building } from 'lucide-react';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AIReceptionist({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="Never Miss Another Business Call With an AI Receptionist"
      seoTitle="AI Receptionist: Never Miss a Business Call"
      definition="An AI receptionist is an AI voice agent that answers your front desk phone. It greets callers, answers common questions, books and moves appointments in your calendar, takes messages and puts urgent calls through to the right person, day and night. Glitchtune builds it around your services, hours and booking rules, then keeps it running."
      subtitle="A virtual receptionist that answers every call with warmth and professionalism, books appointments, handles inquiries, and routes calls, around the clock, without breaks or sick days."
      metaDescription="Every missed call is a missed opportunity. An AI receptionist that answers, books, and routes -- instantly, professionally, and without lunch breaks."
      heroKeyword="AI Receptionist"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Your front desk, reimagined
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            The receptionist is often the first human touchpoint for your business. They set the tone, create first impressions, and determine whether a caller becomes a customer or hangs up in frustration. But traditional reception has inherent limitations: lunch breaks, after-hours calls, high turnover, and the physical impossibility of handling multiple calls simultaneously.
          </p>
          <p>
            Glitchtune's AI receptionist eliminates every one of these constraints. It answers every call on the first ring, at 3 AM, during lunch rush, on holidays, with the same warm, professional demeanor your brand demands. It books appointments directly into your calendar system, answers common questions from your knowledge base, captures detailed messages, and routes urgent calls to the right team member.
          </p>
          <p>
            For medical offices, dental practices, law firms, salons, and service businesses of all sizes, an AI receptionist means zero missed calls, zero hold times, and a dramatically better first impression. Your human staff is freed to focus on in-person interactions and complex tasks that require physical presence.
          </p>
        </div>
      </section>

      {/* Core Functions */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What your AI receptionist handles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Phone, title: 'Call Answering & Routing', desc: 'Greets callers by name when recognized, understands their needs through natural conversation, and routes to the appropriate person or department. Handles overflow during busy periods.' },
            { icon: Calendar, title: 'Appointment Scheduling', desc: 'Integrates with Google Calendar, Calendly, Acuity, and custom scheduling systems. Checks availability in real time, books appointments, sends confirmations, and manages rescheduling and cancellations.' },
            { icon: MessageSquare, title: 'Message Taking', desc: 'When team members are unavailable, captures detailed messages with caller name, contact info, reason for calling, and urgency level. Delivers via email, SMS, or Slack based on your preferences.' },
            { icon: Clock, title: 'After-Hours Coverage', desc: 'Provides full reception service outside business hours. Handles emergencies according to your protocols, books next-day appointments, and ensures nothing slips through the cracks overnight.' },
            { icon: Users, title: 'Multi-Location Support', desc: 'A single AI receptionist can serve multiple locations, each with its own greeting, team roster, service menu, and scheduling rules. Perfect for multi-office practices and franchise operations.' },
            { icon: Building, title: 'FAQ & Information', desc: 'Answers questions about hours, location, services, pricing, insurance acceptance, parking, and any other information in your knowledge base: without putting callers on hold.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-6 hover:border-amber/30 transition-colors">
              <item.icon size={24} className="text-amber mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries Best Fit */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Built for appointment-driven businesses
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4 mb-10">
          <p>
            <strong className="text-white">Medical & dental offices:</strong> Careful handling of patient information, insurance verification questions, appointment preparation instructions, and emergency triage protocols. Reminder calls the day before, with an easy way to move the visit.
          </p>
          <p>
            <strong className="text-white">Law firms:</strong> Professional intake screening, conflict checks, urgency assessment, and routing to the right attorney or paralegal. Captures case details accurately for follow-up.
          </p>
          <p>
            <strong className="text-white">Salons and spas:</strong> Service selection assistance, stylist/therapist matching, wait-list management, and upselling opportunities. Handles same-day booking rushes without dropping calls.
          </p>
          <p>
            <strong className="text-white">Home services:</strong> Captures job details, provides estimates based on your pricing matrix, schedules service windows, and sends technician assignments. Converts emergency calls into immediate dispatches.
          </p>
          <p>
            <strong className="text-white">Real estate offices:</strong> Qualifies buyer inquiries, schedules viewings, provides property information from listings, and routes hot leads to available agents in real time.
          </p>
        </div>
      </section>

      {/* Results */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What it covers and what it costs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { metric: 'Every', label: 'Call picked up', desc: 'Several callers at once are answered together, so nobody waits in a queue or reaches voicemail.' },
            { metric: '24/7', label: 'Always on', desc: 'Nights, weekends and holidays at the same price as office hours.' },
            { metric: '$297', label: 'A month to start', desc: 'Starter plan with 1,000 minutes, plus a one-time $997 setup. Compare it with what your missed calls cost.' },
          ].map((item) => (
            <div key={item.label} className="bg-night-1 border border-line rounded-none p-6 text-center">
              <span className="text-amber text-4xl font-black block mb-2">{item.metric}</span>
              <span className="text-white text-sm font-semibold block mb-2">{item.label}</span>
              <span className="text-ink-3 text-xs">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How It Sounds */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          How it sounds in practice
        </h2>
        <div className="bg-night-1 border border-line rounded-none p-6 md:p-8 space-y-4">
          {[
            { role: 'AI', text: 'Good morning, Westside Dental, this is Sarah. How can I help you today?' },
            { role: 'Caller', text: 'Hi, I need to schedule a cleaning. Preferably sometime next week.' },
            { role: 'AI', text: 'I\'d be happy to help with that. I have openings on Tuesday at 10 AM or Thursday at 2 PM. Do either of those work for you?' },
            { role: 'Caller', text: 'Thursday afternoon is perfect.' },
            { role: 'AI', text: 'Great, I\'ve booked you for Thursday at 2 PM with Dr. Martinez. You\'ll receive a confirmation text shortly. Is there anything else I can help with?' },
          ].map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'Caller' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-none text-sm ${
                msg.role === 'AI'
                  ? 'bg-night-2 text-ink-2 rounded-bl-sm'
                  : 'bg-amber/10 text-ink border border-amber/20 rounded-br-sm'
              }`}>
                <span className={`text-[10px] font-medium block mb-1 uppercase tracking-wider ${msg.role === 'AI' ? 'text-amber' : 'text-ink-2'}`}>
                  {msg.role === 'AI' ? 'AI Receptionist' : 'Caller'}
                </span>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-8" data-d="">
          Common questions
        </h2>
        <div className="space-y-6">
          {[
            { q: 'Will callers know it\'s an AI?', a: 'Many will not notice: the voice uses natural pacing and intonation. If a caller asks, the agent can say it is an AI assistant, and we recommend it does. You can hear the voice for yourself in the demo on our homepage.' },
            { q: 'Can it handle complex scheduling rules?', a: 'Yes, provider availability, service duration, buffer times, equipment requirements, insurance pre-authorization, and multi-step appointments are all supported. The AI respects every constraint in your calendar system.' },
            { q: 'What happens during a true emergency?', a: 'You define emergency protocols. The AI recognizes urgency keywords and situations, immediately connects to your on-call staff, or provides emergency instructions, whatever your business requires.' },
            { q: 'How quickly can we go live?', a: 'Most agents are live in two to four weeks, and appointment booking alone can go live in under a week. We configure your greeting, import your team roster, connect your calendar, and train the AI on your specific services and FAQ. No hardware installation required.' },
          ].map((item) => (
            <div key={item.q} className="border-b border-line pb-5">
              <h3 className="text-white text-base font-semibold mb-2">{item.q}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
