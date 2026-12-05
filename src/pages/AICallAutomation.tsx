import { Cog, TrendingUp, Layers, RefreshCw, BarChart3, Workflow, CheckCircle, Clock, DollarSign } from 'lucide-react';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AICallAutomation({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI Call Automation Without Hiring More Staff"
      definition="AI call automation means handing repetitive phone calls to an AI voice agent: order status, appointment reminders, rescheduling, account changes and follow-ups. The agent handles each call from start to finish and records the result in your systems, so your staff only take the calls that need a person. Glitchtune maps, builds and runs those calls for you."
      subtitle="Eliminate repetitive call workflows, take the hold queue out of routine calls, and scale your voice operations without adding headcount. Purpose-built automation for high-volume call environments."
      metaDescription="Stop hiring for call volume you can automate. AI call automation handles routing, follow-ups and workflows, so your team takes the calls that need a person."
      heroKeyword="AI Call Automation"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Automate the calls that drain your team
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            In many contact centers, a large share of calls follow predictable patterns: password resets, order status checks, appointment confirmations, account balance inquiries, and basic troubleshooting. These calls are necessary but repetitive, they consume agent time without requiring the creativity, empathy, or judgment that humans uniquely provide.
          </p>
          <p>
            AI call automation targets exactly these interactions. By identifying and automating repetitive workflows, you free human agents to focus on complex, high-value conversations while simultaneously reducing wait times, operating costs, and error rates across your entire call operation.
          </p>
          <p>
            Glitchtune's automation platform goes beyond simple scripts. It understands caller intent through natural conversation, executes multi-step processes across your backend systems, handles edge cases gracefully, and learns from every interaction to improve over time. The result is a phone operation that can take more calls without hiring in step with them.
          </p>
        </div>
      </section>

      {/* What Gets Automated */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What you can automate today
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Status & Tracking', items: ['Order status and delivery updates', 'Application processing status', 'Shipment tracking and ETAs', 'Claim status and next steps'] },
            { title: 'Account Management', items: ['Password and PIN resets', 'Address and contact updates', 'Subscription changes and upgrades', 'Payment method updates'] },
            { title: 'Scheduling & Reminders', items: ['Appointment booking and changes', 'Automated reminder sequences', 'Waitlist management', 'Recurring appointment setup'] },
            { title: 'Transactions', items: ['Payment processing and confirmations', 'Refund initiation and tracking', 'Balance inquiries', 'Invoice requests and delivery'] },
          ].map((block) => (
            <div key={block.title} className="bg-night-1 border border-line rounded-none p-6">
              <h3 className="text-white text-lg font-semibold mb-4">{block.title}</h3>
              <ul className="space-y-2">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={14} className="text-amber mt-0.5 shrink-0" />
                    <span className="text-ink-2 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* The Automation Stack */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          The automation architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Layers, title: 'Intent Recognition', desc: 'Natural language understanding identifies what the caller needs within the first few seconds, without forcing them through menu trees or keyword prompts.' },
            { icon: Workflow, title: 'Workflow Orchestration', desc: 'Pre-built and custom workflows execute multi-step processes: verifying identity, querying databases, updating records, triggering actions, and confirming outcomes.' },
            { icon: RefreshCw, title: 'Continuous Optimization', desc: 'Every automated call feeds back into the system. Recognition accuracy, workflow completion rates, and customer satisfaction scores drive automatic improvements.' },
            { icon: Cog, title: 'System Integration', desc: 'Connects to your CRM, ERP, ticketing system, payment processor, calendar or your own API, so each call reads and writes the records your team already uses.' },
            { icon: TrendingUp, title: 'Escalation Intelligence', desc: 'The AI knows when to handle and when to hand off. Sentiment detection, complexity scoring, and custom escalation rules ensure humans engage only when needed.' },
            { icon: BarChart3, title: 'Real-Time Dashboards', desc: 'Monitor automation rates, containment ratios, cost per call, and quality scores. Identify optimization opportunities before they become problems.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-5 hover:border-amber/30 transition-colors">
              <item.icon size={20} className="text-amber mb-3" />
              <h3 className="text-white text-sm font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-3 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          The economics of call automation
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4 mb-10">
          <p>
            The financial case for AI call automation is compelling at any scale. Human agents are paid by the hour, and Glitchtune is priced by the minute: a monthly plan with 1,000 to 10,000 minutes included, then $0.19 to $0.42 for each extra minute depending on the plan. Because both sides are priced by time, you can compare them with your own call volumes and lengths before you commit, while improving the caller experience for both automated and human-handled calls.
          </p>
          <p>
            But cost reduction is only part of the equation. Automated calls are resolved in seconds rather than minutes, eliminating hold times entirely. Callers who get an answer without a queue have one less reason to be unhappy with you. And human agents, freed from repetitive work, handle complex cases with more patience and creativity.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: DollarSign, metric: '$0.19', label: 'Per extra minute on Scale' },
            { icon: Clock, metric: '24/7', label: 'Answered at any hour' },
            { icon: TrendingUp, metric: '10,000', label: 'Minutes included on Scale' },
            { icon: BarChart3, metric: '1st ring', label: 'However many calls arrive' },
          ].map((item) => (
            <div key={item.label} className="bg-night-1 border border-line rounded-none p-5 text-center">
              <item.icon size={18} className="text-amber mx-auto mb-2" />
              <span className="text-white text-2xl font-black block mb-1">{item.metric}</span>
              <span className="text-ink-3 text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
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
              <span className="text-amber text-sm font-bold shrink-0 w-16 pt-1">{item.week}</span>
              <div className="border-l border-line pl-6 pb-2">
                <h3 className="text-white text-lg font-semibold mb-1">{item.title}</h3>
                <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
