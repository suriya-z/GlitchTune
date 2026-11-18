import { MessageCircle, Brain, GitBranch, Layers, Globe, Shield, ArrowRight, CheckCircle, Zap, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function ConversationalAIServices({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="Conversational AI That Actually Resolves Customer Issues"
      subtitle="Go beyond chatbots and IVR menus. Our conversational AI platform powers natural, context-aware interactions across voice, chat, and messaging — unified under one intelligent system."
      metaDescription="Beyond chatbots and IVR menus. Conversational AI that understands context, remembers the thread, and actually resolves issues across voice and text."
      heroKeyword="Conversational AI Services"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Conversational AI that actually converses
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            Most solutions marketed as "conversational AI" are sophisticated pattern matchers — they handle expected inputs reasonably well but collapse when conversations take unexpected turns. Real conversations are messy: people interrupt, change topics mid-sentence, reference things said five minutes ago, express sarcasm, and expect the other party to keep up.
          </p>
          <p>
            Glitchtune's conversational AI platform is built on a fundamentally different architecture. Rather than matching utterances to pre-defined intents, our system maintains a dynamic model of the conversation: who said what, what remains unresolved, what the caller likely needs next, and what information has already been established. This enables natural multi-turn dialogues that gracefully handle interruptions, topic shifts, and ambiguity.
          </p>
          <p>
            The platform powers interactions across every channel your customers use — phone calls, web chat, SMS, WhatsApp, and messaging apps — with consistent intelligence and personality. A conversation started on chat can seamlessly escalate to a voice call without the customer repeating themselves. Context follows the customer, not the channel.
          </p>
        </div>
      </section>

      {/* How We Differ */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          What separates us from chatbots
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" style={{ fontFamily: "'Inter', sans-serif" }}>
            <thead>
              <tr className="border-b border-[#222]">
                <th className="text-[#666] text-xs uppercase tracking-wider py-4 pr-4">Dimension</th>
                <th className="text-[#ffb800] text-xs uppercase tracking-wider py-4 px-4">Glitchtune</th>
                <th className="text-[#666] text-xs uppercase tracking-wider py-4 px-4">Typical Chatbot</th>
                <th className="text-[#666] text-xs uppercase tracking-wider py-4 pl-4">Basic IVR</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ['Understanding', 'Contextual multi-turn', 'Intent matching', 'Keyword/DTMF'],
                ['Conversation memory', 'Full session + history', 'Per-message', 'None'],
                ['Channels', 'Voice + text unified', 'Text only', 'Voice only'],
                ['Adaptation', 'Real-time learning', 'Periodic retraining', 'Manual updates'],
                ['Fallback', 'Graceful degradation', 'Generic error message', 'Repeat menu'],
                ['Integration depth', 'Bi-directional actions', 'API lookups', 'Transfer only'],
              ].map(([dim, gt, chat, ivr]) => (
                <tr key={dim} className="border-b border-[#151515]">
                  <td className="text-[#ccc] py-3 pr-4">{dim}</td>
                  <td className="text-white font-medium py-3 px-4">{gt}</td>
                  <td className="text-[#666] py-3 px-4">{chat}</td>
                  <td className="text-[#666] py-3 pl-4">{ivr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Core Technology */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The technology behind natural conversations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Brain, title: 'Advanced NLU Engine', desc: 'Built on large language models fine-tuned for task-oriented dialogue. Understands nuance, context, implied meaning, and conversational pragmatics — not just keywords and slot filling.' },
            { icon: GitBranch, title: 'Dynamic Dialogue Management', desc: 'Conversations flow naturally without rigid scripts. The system plans multiple steps ahead while remaining flexible enough to handle any direction the user takes the conversation.' },
            { icon: Layers, title: 'Knowledge Grounding', desc: 'Responses are grounded in your actual business data: product catalogs, knowledge bases, policies, and real-time system state. No hallucination, no outdated information.' },
            { icon: Globe, title: 'Multilingual Intelligence', desc: 'True multilingual capability — not translation layers. The AI reasons natively in 50+ languages with cultural awareness for tone, formality, and conversational norms.' },
            { icon: Shield, title: 'Guardrails & Compliance', desc: 'Configurable boundaries prevent off-topic conversations, inappropriate responses, or unauthorized actions. Industry-specific compliance modules for healthcare, finance, and legal.' },
            { icon: Zap, title: 'Real-Time Performance', desc: '340ms voice response, 200ms text response. Fast enough that users never feel they are talking to a machine. Latency optimization is built into every layer of the stack.' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 hover:border-[#ffb800]/30 transition-colors">
              <item.icon size={24} className="text-[#ffb800] mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
              <p className="text-[#999] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Conversational AI across your organization
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            <strong className="text-white">Customer service:</strong> Handle the full spectrum of support interactions — from simple FAQ to complex multi-step issue resolution. The AI manages context across turns, accesses relevant customer data, and executes resolution workflows autonomously. Escalation to human agents happens seamlessly with full context handoff.
          </p>
          <p>
            <strong className="text-white">Sales and lead qualification:</strong> Engage prospects in natural discovery conversations that uncover needs, address objections, and qualify interest — then route hot leads to your sales team with detailed conversation summaries and recommended next steps. Available 24/7, converting website visitors and inbound inquiries into qualified pipeline.
          </p>
          <p>
            <strong className="text-white">Internal operations:</strong> Deploy conversational AI for employee-facing use cases: IT helpdesk automation, HR policy questions, expense reporting, and internal scheduling. The same platform that serves customers can dramatically reduce internal support ticket volume.
          </p>
          <p>
            <strong className="text-white">Product experience:</strong> Embed conversational AI directly into your product for onboarding guidance, feature discovery, troubleshooting, and account management. Users get instant help without leaving your application or waiting for support response.
          </p>
        </div>
      </section>

      {/* Implementation */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Getting started with conversational AI
        </h2>
        <div className="space-y-8">
          {[
            { step: '01', title: 'Define Your Conversations', desc: 'We identify the conversations that matter most to your business — the ones consuming agent time, frustrating customers, or blocking revenue. Prioritization is driven by volume, complexity, and business impact.' },
            { step: '02', title: 'Design & Train', desc: 'Our team builds your conversational AI using your actual interaction data: call recordings, chat logs, knowledge base content, and business rules. The AI learns your vocabulary, your processes, and your standards.' },
            { step: '03', title: 'Connect Your Systems', desc: 'Integrate with your existing infrastructure: CRM, ticketing, knowledge base, payment systems, and communication channels. Our platform handles the complexity of orchestrating actions across multiple systems.' },
            { step: '04', title: 'Deploy & Evolve', desc: 'Launch across your chosen channels with real-time monitoring. The system continuously improves through interaction data, periodic fine-tuning, and your team\'s feedback on edge cases and new scenarios.' },
          ].map((item) => (
            <div key={item.step} className="flex gap-6 items-start">
              <span className="text-[#ffb800] text-3xl font-black shrink-0 w-12" style={{ fontFamily: "'Inter', sans-serif" }}>{item.step}</span>
              <div>
                <h3 className="text-white text-xl font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
                <p className="text-[#999] text-base leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Platform performance
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { metric: '340ms', label: 'Voice latency' },
            { metric: '94%', label: 'Intent accuracy' },
            { metric: '50+', label: 'Languages' },
            { metric: '200+', label: 'Integrations' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 text-center">
              <span className="text-[#ffb800] text-3xl font-black block mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.metric}</span>
              <span className="text-[#666] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{item.label}</span>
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
            { title: 'AI Phone Agent', desc: 'Inbound & outbound automation', path: '/ai-phone-agent' },
            { title: 'AI Receptionist', desc: '24/7 front-desk automation', path: '/ai-receptionist' },
            { title: 'AI Call Automation', desc: 'Operational efficiency at scale', path: '/ai-call-automation' },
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
