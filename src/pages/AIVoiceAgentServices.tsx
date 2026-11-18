import { Phone, Zap, Globe, Clock, BarChart3, Shield, Users, Headphones, Building2, ShoppingCart, GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AIVoiceAgentServices({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI Voice Agents That Handle Calls Like Real Humans"
      subtitle="Deploy intelligent voice agents that handle thousands of simultaneous calls with the warmth and precision of your best human operators. Built for enterprises that refuse to compromise on customer experience."
      metaDescription="Conversational AI that answers instantly, qualifies leads, and handles thousands of calls at once. Built for teams that need scale without sacrificing quality."
      heroKeyword="AI Voice Agent Services"
      onCtaClick={onCtaClick}
    >
      {/* What Are AI Voice Agents */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          What are AI voice agents?
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            AI voice agents are autonomous software systems that conduct natural, real-time phone conversations with customers without human intervention. Unlike traditional IVR systems that force callers through rigid menu trees, modern AI voice agents understand context, detect emotion, and adapt their responses in real time — creating experiences indistinguishable from speaking with a skilled human representative.
          </p>
          <p>
            At Glitchtune, our AI voice agent platform processes speech with an industry-leading 340-millisecond latency, enabling the natural conversational rhythm that customers expect. Each agent is trained on your specific business protocols, brand voice, and knowledge base, ensuring every interaction reinforces your company's standards while operating at a scale no human team can match.
          </p>
          <p>
            The technology leverages advanced large language models combined with proprietary speech synthesis to deliver voices that carry appropriate emotional tone, natural pausing, and contextual emphasis. Whether handling a frustrated customer's complaint or guiding a new prospect through your services, the AI adapts its approach just as a well-trained agent would.
          </p>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Enterprise capabilities that set us apart
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Zap, title: '340ms Response Latency', desc: 'Our voice agents respond faster than the average human pause in conversation, eliminating awkward silence and maintaining natural flow.' },
            { icon: Globe, title: '50+ Languages Supported', desc: 'Deploy multilingual agents that seamlessly switch between languages mid-conversation, serving global customer bases from a single platform.' },
            { icon: Clock, title: '24/7/365 Availability', desc: 'Never miss a call again. Our agents operate around the clock without fatigue, mood fluctuations, or scheduling constraints.' },
            { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Monitor call quality, sentiment trends, resolution rates, and conversion metrics through a comprehensive dashboard updated in real time.' },
            { icon: Shield, title: 'Enterprise Security', desc: 'SOC 2 compliant infrastructure with end-to-end encryption, PII handling protocols, and configurable data retention policies.' },
            { icon: Users, title: 'Unlimited Concurrency', desc: 'Handle 10 or 10,000 simultaneous calls with identical quality. Scale instantly for seasonal peaks without provisioning or hiring.' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 hover:border-[#ffb800]/30 transition-colors">
              <item.icon size={24} className="text-[#ffb800] mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
              <p className="text-[#999] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          How Glitchtune voice agents work
        </h2>
        <div className="space-y-8">
          {[
            { step: '01', title: 'Workflow Analysis', desc: 'We map your existing call flows, identify automation opportunities, and define success metrics. Our team analyzes call recordings, scripts, and escalation patterns to understand exactly how your agents operate today.' },
            { step: '02', title: 'Agent Training', desc: 'Your custom AI agent is built with your brand voice, product knowledge, compliance requirements, and conversation protocols. We train on thousands of real interactions to ensure natural handling of edge cases.' },
            { step: '03', title: 'System Integration', desc: 'Connect to your CRM, calendar, ticketing system, payment processor, and telephony infrastructure. Our platform integrates with Salesforce, HubSpot, Zendesk, Twilio, and 200+ other tools via native connectors or API.' },
            { step: '04', title: 'Staged Deployment', desc: 'Launch with a controlled percentage of calls, monitor performance against your KPIs, and expand coverage as confidence builds. Most clients reach full deployment within 14 days of initial launch.' },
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

      {/* Industries */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Industries we serve
        </h2>
        <p className="text-[#999] text-base mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
          Our AI voice agents are deployed across 12+ industries, each with purpose-built conversation models and compliance frameworks.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Headphones, name: 'Call Centers', metric: '80% first-call resolution' },
            { icon: Building2, name: 'Healthcare', metric: '3x fewer no-shows' },
            { icon: ShoppingCart, name: 'E-Commerce', metric: '40% cost reduction' },
            { icon: GraduationCap, name: 'Education', metric: '2.5x engagement lift' },
            { icon: Globe, name: 'Travel & Hospitality', metric: '90% faster resolution' },
            { icon: Shield, name: 'Financial Services', metric: '70% call containment' },
          ].map((item) => (
            <div key={item.name} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 flex items-start gap-4">
              <item.icon size={20} className="text-[#ffb800] mt-0.5 shrink-0" />
              <div>
                <span className="text-white text-sm font-semibold block" style={{ fontFamily: "'Inter', sans-serif" }}>{item.name}</span>
                <span className="text-[#666] text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>{item.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Section */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The ROI of AI voice agents
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            Businesses deploying Glitchtune voice agents typically see a return on investment within the first 30 days. The economics are straightforward: an AI agent costs a fraction of a human agent per hour while handling calls with consistent quality regardless of volume, time of day, or complexity.
          </p>
          <p>
            Beyond direct cost savings, our clients report significant improvements in customer satisfaction scores (average increase of 23%), first-call resolution rates (up 40%), and revenue per call (up 18% through intelligent upselling and cross-selling). The agents never have bad days, never forget training, and never put customers on hold.
          </p>
          <p>
            For high-volume operations processing 10,000+ calls per month, the savings typically exceed $150,000 annually while simultaneously improving every customer-facing metric. The question is no longer whether to adopt AI voice agents, but how quickly you can deploy them before competitors gain the advantage.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Glitchtune vs. traditional solutions
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" style={{ fontFamily: "'Inter', sans-serif" }}>
            <thead>
              <tr className="border-b border-[#222]">
                <th className="text-[#666] text-xs uppercase tracking-wider py-4 pr-4">Capability</th>
                <th className="text-[#ffb800] text-xs uppercase tracking-wider py-4 px-4">Glitchtune AI</th>
                <th className="text-[#666] text-xs uppercase tracking-wider py-4 px-4">Traditional IVR</th>
                <th className="text-[#666] text-xs uppercase tracking-wider py-4 pl-4">Human Agents</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ['Response time', '340ms', '5-30 seconds', '2-5 minutes (queue)'],
                ['Availability', '24/7/365', '24/7 (limited paths)', 'Shift-dependent'],
                ['Languages', '50+', '5-10 pre-recorded', 'Hiring-dependent'],
                ['Scalability', 'Unlimited instant', 'Fixed capacity', 'Weeks to hire/train'],
                ['Consistency', '100%', 'High (rigid)', 'Variable'],
                ['Cost per call', '$0.03-0.15', '$0.05-0.10', '$3-12'],
              ].map(([cap, gt, ivr, human]) => (
                <tr key={cap} className="border-b border-[#151515]">
                  <td className="text-[#ccc] py-3 pr-4">{cap}</td>
                  <td className="text-white font-medium py-3 px-4">{gt}</td>
                  <td className="text-[#666] py-3 px-4">{ivr}</td>
                  <td className="text-[#666] py-3 pl-4">{human}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related Services */}
      <section className="mb-10">
        <h2 className="text-white text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Explore our specialized solutions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'AI Phone Agent', desc: 'Inbound and outbound call automation', path: '/ai-phone-agent' },
            { title: 'AI Receptionist', desc: '24/7 answering and appointment booking', path: '/ai-receptionist' },
            { title: 'AI Call Automation', desc: 'Operational efficiency at scale', path: '/ai-call-automation' },
            { title: 'Conversational AI', desc: 'Broader positioning and integrations', path: '/conversational-ai-services' },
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
