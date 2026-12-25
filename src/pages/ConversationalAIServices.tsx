import { Brain, GitBranch, Layers, Globe, Shield, Zap } from 'lucide-react';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function ConversationalAIServices({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="Conversational AI That Actually Resolves Customer Issues"
      seoTitle="Conversational AI Services for Support Calls"
      definition="A conversational AI service helps callers complete a task across several questions. Glitchtune builds the call flow around your business rules, connects the systems it needs and tests where a person should take over. A useful test is a customer who changes a request halfway through the call."
      subtitle="Give us the support questions that take more than one answer. Test a correction, a missing record and a handoff to a person before you route those calls to the agent."
      metaDescription="Test a conversational AI service for support calls. Check corrected details, booking changes and staff handoffs against your own customer records."
      heroKeyword="Conversational AI Services"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Can the caller change their mind?
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Try this scripted support call. A customer wants to move a Friday appointment to Monday. Halfway through, they correct their surname and ask for Tuesday instead. A useful test checks the name on the record, the last date requested and whether the original slot is still held.
          </p>
          <p>
            Ask the agent to read back the change, then check your calendar. If Tuesday is unavailable, the customer should keep Friday until they accept another time. If the calendar stops responding, check that your team receives the request without the caller hearing a false confirmation.
          </p>
          <p>
            Run the same call again and ask for a person. Check whether the handoff includes the original appointment, the corrected name and the unresolved request. Compare these details with the <a href="/use-cases/customer-support">support call example</a> and decide when staff should step in.
          </p>
        </div>
      </section>

      {/* How We Differ */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What separates us from chatbots
        </h2>
        {/* scrolls sideways on a phone: focusable so a keyboard can scroll it too */}
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Glitchtune compared with chatbots">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-line">
                <th className="text-ink-3 text-xs uppercase tracking-wider py-4 pr-4">Dimension</th>
                <th className="text-amber text-xs uppercase tracking-wider py-4 px-4">Glitchtune</th>
                <th className="text-ink-3 text-xs uppercase tracking-wider py-4 px-4">Typical Chatbot</th>
                <th className="text-ink-3 text-xs uppercase tracking-wider py-4 pl-4">Basic IVR</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ['Understanding', 'Contextual multi-turn', 'Intent matching', 'Keyword/DTMF'],
                ['Conversation memory', 'Earlier details in the call', 'Per-message', 'None'],
                ['Channels', 'Voice + text unified', 'Text only', 'Voice only'],
                ['Adaptation', 'Reviewed call rules', 'Periodic retraining', 'Manual updates'],
                ['Fallback', 'Handoff or callback', 'Generic error message', 'Repeat menu'],
                ['Integration depth', 'Bi-directional actions', 'API lookups', 'Transfer only'],
              ].map(([dim, gt, chat, ivr]) => (
                <tr key={dim} className="border-b border-line">
                  <td className="text-ink-2 py-3 pr-4">{dim}</td>
                  <td className="text-white font-medium py-3 px-4">{gt}</td>
                  <td className="text-ink-3 py-3 px-4">{chat}</td>
                  <td className="text-ink-3 py-3 pl-4">{ivr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Core Technology */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          The technology behind natural conversations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Brain, title: 'Advanced NLU Engine', desc: 'Built on large language models fine-tuned for task-oriented dialogue. Understands nuance, context, implied meaning, and conversational pragmatics: not just keywords and slot filling.' },
            { icon: GitBranch, title: 'Dynamic Dialogue Management', desc: 'Conversations flow naturally without rigid scripts. The system plans multiple steps ahead while remaining flexible enough to handle any direction the user takes the conversation.' },
            { icon: Layers, title: 'Knowledge Grounding', desc: 'Responses are grounded in your actual business data: product catalogs, knowledge bases, policies, and real-time system state. No hallucination, no outdated information.' },
            { icon: Globe, title: 'Multilingual Intelligence', desc: 'On the Custom plan, the AI converses in additional languages with awareness of tone, formality and conversational norms, rather than running through a translation layer.' },
            { icon: Shield, title: 'Guardrails & Compliance', desc: 'Configurable boundaries prevent off-topic conversations, inappropriate responses, or unauthorized actions. Industry-specific compliance modules for healthcare, finance, and legal.' },
            { icon: Zap, title: 'Real-Time Performance', desc: 'Speech recognition, reasoning and voice stream together, so replies come without the long pauses that make a conversation feel automated.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-6 hover:border-amber/30 transition-colors">
              <item.icon size={24} className="text-amber mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Conversational AI across your organization
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            <strong className="text-white">Customer service:</strong> Handle the full spectrum of support interactions, from simple FAQ to complex multi-step issue resolution. The AI manages context across turns, accesses relevant customer data, and executes resolution workflows autonomously. Escalation to human agents happens with full context handoff.
          </p>
          <p>
            <strong className="text-white">Sales and lead qualification:</strong> Engage prospects in natural discovery conversations that uncover needs, address objections, and qualify interest, then route hot leads to your sales team with detailed conversation summaries and recommended next steps. Available 24/7, converting website visitors and inbound inquiries into qualified pipeline.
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
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          Getting started with conversational AI
        </h2>
        <div className="space-y-8">
          {[
            { step: '01', title: 'Define Your Conversations', desc: 'We identify the conversations that matter most to your business: the ones consuming agent time, frustrating customers, or blocking revenue. Prioritization is driven by volume, complexity, and business impact.' },
            { step: '02', title: 'Design & Train', desc: 'Our team builds your conversational AI using your actual interaction data: call recordings, chat logs, knowledge base content, and business rules. The AI learns your vocabulary, your processes, and your standards.' },
            { step: '03', title: 'Connect Your Systems', desc: 'Integrate with your existing infrastructure: CRM, ticketing, knowledge base, payment systems, and communication channels. Our platform handles the complexity of orchestrating actions across multiple systems.' },
            { step: '04', title: 'Deploy & Evolve', desc: 'Launch across your chosen channels with real-time monitoring. The system continuously improves through interaction data, periodic fine-tuning, and your team\'s feedback on edge cases and new scenarios.' },
          ].map((item) => (
            <div key={item.step} className="flex gap-6 items-start">
              <span className="text-amber text-3xl font-black shrink-0 w-12">{item.step}</span>
              <div>
                <h3 className="text-white text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-ink-2 text-base leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          Platform performance
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { metric: '$297', label: 'A month, plus $997 setup' },
            { metric: '24/7', label: 'Availability' },
            { metric: '2-4 wks', label: 'To go live' },
            { metric: '2', label: 'Channels, voice and text' },
          ].map((item) => (
            <div key={item.label} className="bg-night-1 border border-line rounded-none p-5 text-center">
              <span className="text-amber text-3xl font-black block mb-2">{item.metric}</span>
              <span className="text-ink-3 text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
