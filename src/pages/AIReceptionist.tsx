import { Phone, Calendar, Clock, MessageSquare, Users, Building, ArrowRight, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AIReceptionist({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="Never Miss Another Business Call With an AI Receptionist"
      subtitle="A virtual receptionist that answers every call with warmth and professionalism, books appointments, handles inquiries, and routes calls — around the clock, without breaks or sick days."
      metaDescription="Every missed call is a missed opportunity. An AI receptionist that answers, books, and routes -- instantly, professionally, and without lunch breaks."
      heroKeyword="AI Receptionist"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Your front desk, reimagined
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            The receptionist is often the first human touchpoint for your business. They set the tone, create first impressions, and determine whether a caller becomes a customer or hangs up in frustration. But traditional reception has inherent limitations: lunch breaks, after-hours calls, high turnover, and the physical impossibility of handling multiple calls simultaneously.
          </p>
          <p>
            Glitchtune's AI receptionist eliminates every one of these constraints. It answers every call on the first ring — at 3 AM, during lunch rush, on holidays — with the same warm, professional demeanor your brand demands. It books appointments directly into your calendar system, answers common questions from your knowledge base, captures detailed messages, and routes urgent calls to the right team member.
          </p>
          <p>
            For medical offices, dental practices, law firms, salons, and service businesses of all sizes, an AI receptionist means zero missed calls, zero hold times, and a dramatically better first impression. Your human staff is freed to focus on in-person interactions and complex tasks that require physical presence.
          </p>
        </div>
      </section>

      {/* Core Functions */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          What your AI receptionist handles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Phone, title: 'Call Answering & Routing', desc: 'Greets callers by name when recognized, understands their needs through natural conversation, and routes to the appropriate person or department. Handles overflow during busy periods seamlessly.' },
            { icon: Calendar, title: 'Appointment Scheduling', desc: 'Integrates with Google Calendar, Calendly, Acuity, and custom scheduling systems. Checks availability in real time, books appointments, sends confirmations, and manages rescheduling and cancellations.' },
            { icon: MessageSquare, title: 'Message Taking', desc: 'When team members are unavailable, captures detailed messages with caller name, contact info, reason for calling, and urgency level. Delivers via email, SMS, or Slack based on your preferences.' },
            { icon: Clock, title: 'After-Hours Coverage', desc: 'Provides full reception service outside business hours. Handles emergencies according to your protocols, books next-day appointments, and ensures nothing slips through the cracks overnight.' },
            { icon: Users, title: 'Multi-Location Support', desc: 'A single AI receptionist can serve multiple locations, each with its own greeting, team roster, service menu, and scheduling rules. Perfect for multi-office practices and franchise operations.' },
            { icon: Building, title: 'FAQ & Information', desc: 'Answers questions about hours, location, services, pricing, insurance acceptance, parking, and any other information in your knowledge base — without putting callers on hold.' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 hover:border-[#ffb800]/30 transition-colors">
              <item.icon size={24} className="text-[#ffb800] mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
              <p className="text-[#999] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries Best Fit */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Built for appointment-driven businesses
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4 mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            <strong className="text-white">Medical & dental offices:</strong> HIPAA-conscious conversation handling, insurance verification questions, appointment preparation instructions, and emergency triage protocols. Reduces no-shows by 67% through intelligent reminder sequences.
          </p>
          <p>
            <strong className="text-white">Law firms:</strong> Professional intake screening, conflict checks, urgency assessment, and seamless routing to the right attorney or paralegal. Captures case details accurately for follow-up.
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
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Measurable impact
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { metric: '100%', label: 'Calls answered', desc: 'Zero missed calls, zero voicemails, zero lost opportunities.' },
            { metric: '67%', label: 'Fewer no-shows', desc: 'Smart reminders and easy rescheduling keep your calendar full.' },
            { metric: '$4,200', label: 'Monthly savings', desc: 'Average savings vs. full-time receptionist (salary + benefits + training).' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 text-center">
              <span className="text-[#ffb800] text-4xl font-black block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.metric}</span>
              <span className="text-white text-sm font-semibold block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.label}</span>
              <span className="text-[#666] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How It Sounds */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          How it sounds in practice
        </h2>
        <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 md:p-8 space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          {[
            { role: 'AI', text: 'Good morning, Westside Dental, this is Sarah. How can I help you today?' },
            { role: 'Caller', text: 'Hi, I need to schedule a cleaning. Preferably sometime next week.' },
            { role: 'AI', text: 'I\'d be happy to help with that. I have openings on Tuesday at 10 AM or Thursday at 2 PM. Do either of those work for you?' },
            { role: 'Caller', text: 'Thursday afternoon is perfect.' },
            { role: 'AI', text: 'Great, I\'ve booked you for Thursday at 2 PM with Dr. Martinez. You\'ll receive a confirmation text shortly. Is there anything else I can help with?' },
          ].map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'Caller' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                msg.role === 'AI'
                  ? 'bg-[#1a1a1a] text-[#ccc] rounded-bl-sm'
                  : 'bg-[#ffb800]/10 text-[#e5e5e5] border border-[#ffb800]/20 rounded-br-sm'
              }`}>
                <span className={`text-[10px] font-medium block mb-1 uppercase tracking-wider ${msg.role === 'AI' ? 'text-[#ffb800]' : 'text-[#999]'}`}>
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
        <h2 className="text-white text-3xl md:text-4xl mb-8" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Common questions
        </h2>
        <div className="space-y-6" style={{ fontFamily: "'Inter', sans-serif" }}>
          {[
            { q: 'Will callers know it\'s an AI?', a: 'Most callers cannot tell. Our voice synthesis uses natural breathing patterns, conversational fillers, and appropriate emotional inflection. In blind testing, 94% of callers rate the experience as "speaking with a real person."' },
            { q: 'Can it handle complex scheduling rules?', a: 'Yes — provider availability, service duration, buffer times, equipment requirements, insurance pre-authorization, and multi-step appointments are all supported. The AI respects every constraint in your calendar system.' },
            { q: 'What happens during a true emergency?', a: 'You define emergency protocols. The AI recognizes urgency keywords and situations, immediately connects to your on-call staff, or provides emergency instructions — whatever your business requires.' },
            { q: 'How quickly can we go live?', a: 'Most practices are live within 3-5 business days. We configure your greeting, import your team roster, connect your calendar, and train the AI on your specific services and FAQ. No hardware installation required.' },
          ].map((item) => (
            <div key={item.q} className="border-b border-[#1a1a1a] pb-5">
              <h3 className="text-white text-base font-semibold mb-2">{item.q}</h3>
              <p className="text-[#999] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="mb-10">
        <h2 className="text-white text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Related solutions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'AI Voice Agent Services', desc: 'Full platform overview', path: '/ai-voice-agent-services' },
            { title: 'AI Phone Agent', desc: 'Inbound & outbound automation', path: '/ai-phone-agent' },
            { title: 'AI Call Automation', desc: 'Operational efficiency at scale', path: '/ai-call-automation' },
            { title: 'Conversational AI Services', desc: 'Multi-channel communication', path: '/conversational-ai-services' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 hover:border-[#ffb800]/30 transition-colors flex items-center justify-between"
            >
              <div>
                <span className="text-white text-sm font-semibold block" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</span>
                <span className="text-[#666] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</span>
              </div>
              <ArrowRight size={16} className="text-[#555] group-hover:text-[#ffb800] transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
