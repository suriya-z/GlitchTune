import { Cog, TrendingUp, Layers, RefreshCw, BarChart3, Workflow, ArrowRight, CheckCircle, Clock, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AICallAutomation({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI Call Automation Without Hiring More Staff"
      subtitle="Eliminate repetitive call workflows, reduce handle times by 45%, and scale your voice operations without adding headcount. Purpose-built automation for high-volume call environments."
      metaDescription="Stop hiring for call volume you can automate. AI call automation that handles routing, follow-ups, and workflows -- so your team focuses on calls that actually need them."
      heroKeyword="AI Call Automation"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Automate the calls that drain your team
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            In most contact centers, 60-70% of calls follow predictable patterns: password resets, order status checks, appointment confirmations, account balance inquiries, and basic troubleshooting. These calls are necessary but repetitive — they consume agent time without requiring the creativity, empathy, or judgment that humans uniquely provide.
          </p>
          <p>
            AI call automation targets exactly these interactions. By identifying and automating repetitive workflows, you free human agents to focus on complex, high-value conversations while simultaneously reducing wait times, operating costs, and error rates across your entire call operation.
          </p>
          <p>
            Glitchtune's automation platform goes beyond simple scripts. It understands caller intent through natural conversation, executes multi-step processes across your backend systems, handles edge cases gracefully, and learns from every interaction to improve over time. The result is an operation that scales linearly in capability while costs scale logarithmically.
          </p>
        </div>
      </section>

      {/* What Gets Automated */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          What you can automate today
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Status & Tracking', items: ['Order status and delivery updates', 'Application processing status', 'Shipment tracking and ETAs', 'Claim status and next steps'] },
            { title: 'Account Management', items: ['Password and PIN resets', 'Address and contact updates', 'Subscription changes and upgrades', 'Payment method updates'] },
            { title: 'Scheduling & Reminders', items: ['Appointment booking and changes', 'Automated reminder sequences', 'Waitlist management', 'Recurring appointment setup'] },
            { title: 'Transactions', items: ['Payment processing and confirmations', 'Refund initiation and tracking', 'Balance inquiries', 'Invoice requests and delivery'] },
          ].map((block) => (
            <div key={block.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6">
              <h3 className="text-white text-lg font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>{block.title}</h3>
              <ul className="space-y-2">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={14} className="text-[#ffb800] mt-0.5 shrink-0" />
                    <span className="text-[#999] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* The Automation Stack */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The automation architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Layers, title: 'Intent Recognition', desc: 'Natural language understanding identifies what the caller needs within the first few seconds, without forcing them through menu trees or keyword prompts.' },
            { icon: Workflow, title: 'Workflow Orchestration', desc: 'Pre-built and custom workflows execute multi-step processes: verifying identity, querying databases, updating records, triggering actions, and confirming outcomes.' },
            { icon: RefreshCw, title: 'Continuous Optimization', desc: 'Every automated call feeds back into the system. Recognition accuracy, workflow completion rates, and customer satisfaction scores drive automatic improvements.' },
            { icon: Cog, title: 'System Integration', desc: 'Native connectors for 200+ platforms: CRMs, ERPs, ticketing systems, payment processors, calendars, and custom APIs. No middleware required.' },
            { icon: TrendingUp, title: 'Escalation Intelligence', desc: 'The AI knows when to handle and when to hand off. Sentiment detection, complexity scoring, and custom escalation rules ensure humans engage only when needed.' },
            { icon: BarChart3, title: 'Real-Time Dashboards', desc: 'Monitor automation rates, containment ratios, cost per call, and quality scores. Identify optimization opportunities before they become problems.' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 hover:border-[#ffb800]/30 transition-colors">
              <item.icon size={20} className="text-[#ffb800] mb-3" />
              <h3 className="text-white text-sm font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
              <p className="text-[#777] text-xs leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The economics of call automation
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4 mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            The financial case for AI call automation is compelling at any scale. Consider a mid-size operation handling 5,000 calls per month at an average cost of $7 per call with human agents. Automating just 50% of those calls at $0.10 per automated interaction saves over $17,000 monthly — while improving the caller experience for both automated and human-handled calls.
          </p>
          <p>
            But cost reduction is only part of the equation. Automated calls are resolved in seconds rather than minutes, eliminating hold times entirely. Customer satisfaction scores typically increase 15-25% post-implementation because callers get instant resolution without waiting in queue. And human agents, freed from repetitive work, handle complex cases with more patience and creativity.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: DollarSign, metric: '40%', label: 'Cost reduction' },
            { icon: Clock, metric: '45%', label: 'Handle time decrease' },
            { icon: TrendingUp, metric: '70%', label: 'Containment rate' },
            { icon: BarChart3, metric: '23%', label: 'CSAT improvement' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 text-center">
              <item.icon size={18} className="text-[#ffb800] mx-auto mb-2" />
              <span className="text-white text-2xl font-black block mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>{item.metric}</span>
              <span className="text-[#666] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Implementation timeline
        </h2>
        <div className="space-y-6">
          {[
            { week: 'Week 1', title: 'Discovery & Mapping', desc: 'We analyze your call data, identify automation candidates, map existing workflows, and define success metrics. No disruption to current operations.' },
            { week: 'Week 2', title: 'Build & Configure', desc: 'Custom automation workflows are built, integrated with your systems, and tested against historical call data. Voice personality and brand guidelines are configured.' },
            { week: 'Week 3', title: 'Controlled Launch', desc: 'Go live with 10-20% of eligible calls. Monitor performance, tune recognition accuracy, and validate workflow completion rates against targets.' },
            { week: 'Week 4', title: 'Full Deployment', desc: 'Expand to full traffic with confidence. Ongoing optimization runs in the background, continuously improving automation rates and caller satisfaction.' },
          ].map((item) => (
            <div key={item.week} className="flex gap-6 items-start">
              <span className="text-[#ffb800] text-sm font-bold shrink-0 w-16 pt-1" style={{ fontFamily: "'Inter', sans-serif" }}>{item.week}</span>
              <div className="border-l border-[#222] pl-6 pb-2">
                <h3 className="text-white text-lg font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
                <p className="text-[#999] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
              </div>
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
