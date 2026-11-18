import { PhoneIncoming, PhoneOutgoing, BarChart3, Clock, Users, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AIPhoneAgent({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI Phone Agents for Real-Time Customer Conversations"
      subtitle="Automate every phone interaction with an AI agent that handles inbound inquiries, outbound campaigns, lead qualification, and follow-ups — all while sounding like your best human representative."
      metaDescription="An AI phone agent that picks up, qualifies, books, and follows up -- without scripts, hold music, or burnout. Inbound and outbound, around the clock."
      heroKeyword="AI Phone Agent"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The AI phone agent that never drops a call
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            Every missed call is a missed opportunity. Research shows that 80% of callers who reach voicemail never call back, and 67% of customers hang up in frustration when they cannot reach a real person. An AI phone agent eliminates this problem entirely by answering every call instantly, 24 hours a day, with the conversational ability of a trained professional.
          </p>
          <p>
            Glitchtune's AI phone agent handles both sides of the conversation — inbound calls from customers seeking support, information, or appointments, and outbound calls for lead nurturing, appointment reminders, surveys, and sales follow-ups. Each interaction is personalized using real-time data from your CRM, ensuring every caller feels recognized and valued.
          </p>
          <p>
            Unlike basic auto-dialers or IVR systems, our AI phone agent engages in genuine two-way conversations. It handles objections, answers complex questions, navigates multi-step processes, and knows when to escalate to a human. The result: higher contact rates, better conversion, and dramatically lower cost per interaction.
          </p>
        </div>
      </section>

      {/* Inbound vs Outbound */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Inbound and outbound automation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8">
            <PhoneIncoming size={28} className="text-[#ffb800] mb-5" />
            <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>Inbound Call Handling</h3>
            <ul className="space-y-3">
              {[
                'Answer every call on the first ring, 24/7',
                'Qualify leads with dynamic questioning',
                'Route complex issues to the right department',
                'Process orders, payments, and account changes',
                'Schedule appointments with calendar integration',
                'Provide product information and troubleshooting',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-[#ffb800] mt-0.5 shrink-0" />
                  <span className="text-[#999] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8">
            <PhoneOutgoing size={28} className="text-[#ffb800] mb-5" />
            <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>Outbound Campaigns</h3>
            <ul className="space-y-3">
              {[
                'Lead follow-up within minutes of form submission',
                'Appointment reminders with rescheduling options',
                'Customer satisfaction surveys post-interaction',
                'Payment reminders with immediate processing',
                'Re-engagement campaigns for dormant accounts',
                'Event confirmations and logistics coordination',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-[#ffb800] mt-0.5 shrink-0" />
                  <span className="text-[#999] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Performance you can measure
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { metric: '98.7%', label: 'Customer satisfaction' },
            { metric: '340ms', label: 'Average response time' },
            { metric: '80%', label: 'First-call resolution' },
            { metric: '3x', label: 'More calls handled' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 text-center">
              <span className="text-[#ffb800] text-3xl md:text-4xl font-black block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.metric}</span>
              <span className="text-[#666] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          AI phone agent use cases
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            <strong className="text-white">Lead qualification:</strong> When a prospect fills out a form on your website, the AI phone agent calls within 60 seconds. It asks qualifying questions tailored to your sales process, scores the lead, and either books a meeting with your sales team or adds them to a nurture sequence — all before a human rep could even pick up the phone.
          </p>
          <p>
            <strong className="text-white">Appointment management:</strong> From initial booking through day-of confirmation, the AI handles the entire appointment lifecycle. It manages cancellations, finds alternative slots, sends reminders at optimal intervals, and follows up on no-shows — reducing missed appointments by up to 67%.
          </p>
          <p>
            <strong className="text-white">Customer support triage:</strong> For support operations handling hundreds or thousands of daily calls, the AI phone agent resolves common issues immediately while intelligently routing complex cases to specialized human agents with full context pre-loaded. Average handle time drops by 45%.
          </p>
          <p>
            <strong className="text-white">Collections and payment reminders:</strong> Sensitive conversations handled with the right tone. The AI agent reminds customers of upcoming or overdue payments, offers payment plan options, processes payments on the spot, and escalates only when necessary — maintaining customer relationships while improving collection rates.
          </p>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Technical architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Low-Latency Processing', desc: 'Speech-to-text, LLM reasoning, and text-to-speech execute in parallel pipelines, delivering sub-340ms end-to-end response times.' },
            { icon: BarChart3, title: 'Adaptive Learning', desc: 'Call outcomes feed back into the model, continuously improving conversation handling, objection responses, and conversion strategies.' },
            { icon: Clock, title: 'Context Persistence', desc: 'Full conversation history is maintained across calls. If a customer called last week, the agent remembers the context and picks up where things left off.' },
            { icon: Users, title: 'CRM Synchronization', desc: 'Real-time bidirectional sync with your CRM. Every call outcome, note, and next step is logged automatically without manual data entry.' },
            { icon: PhoneIncoming, title: 'Intelligent Routing', desc: 'When escalation is needed, the AI transfers with full context — the human agent sees the conversation summary, customer mood, and recommended next steps.' },
            { icon: PhoneOutgoing, title: 'Campaign Management', desc: 'Configure outbound campaigns with custom calling windows, retry logic, timezone awareness, and compliance with local calling regulations.' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5">
              <item.icon size={20} className="text-[#ffb800] mb-3" />
              <h3 className="text-white text-sm font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
              <p className="text-[#777] text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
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
            { title: 'AI Voice Agent Services', desc: 'Complete platform overview', path: '/ai-voice-agent-services' },
            { title: 'AI Receptionist', desc: '24/7 front-desk automation', path: '/ai-receptionist' },
            { title: 'AI Call Automation', desc: 'Operational efficiency at scale', path: '/ai-call-automation' },
            { title: 'Conversational AI Services', desc: 'Multi-channel AI communication', path: '/conversational-ai-services' },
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
