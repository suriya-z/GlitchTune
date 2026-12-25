import { Zap, Globe, Clock, BarChart3, Shield, Users, Headphones, Building2, ShoppingCart, GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AIVoiceAgentServices({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI Voice Agents That Handle Calls Like Real Humans"
      seoTitle="AI Voice Agent Agency for Custom Calls and CRM Setup"
      definition="An AI voice agent is software that holds a real phone conversation: it listens, works out what the caller needs, answers from your business information and takes actions such as booking an appointment or updating your CRM. Glitchtune's AI voice agent service designs, connects, tests and runs these agents for you, on inbound and outbound calls."
      subtitle="Tell us which calls take up your day and where they should end up. We build your agent, connect your tools and tune it as your business changes. Test it on your own line first."
      metaDescription="Hire Glitchtune to build and manage an AI phone agent. Check lead qualification, HubSpot notes, calendar booking and live transfers."
      heroKeyword="AI Voice Agent Services"
      onCtaClick={onCtaClick}
    >
      {/* What Are AI Voice Agents */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What does a voice AI agency do?
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Start with three calls your staff know well. For a new enquiry, decide which details qualify someone for a meeting. For a booking, show us which calendar holds the real openings. For a complaint, name the person who should take over. These decisions give us a way to check the agent’s work before you send it regular traffic.
          </p>
          <p>
            For a HubSpot example, try a returning caller who requests a sales demo. Ask to see the existing contact, the qualification notes and the invite in the owner’s calendar. Repeat the call with CRM write access disabled. Check who receives the callback request and how the team avoids a duplicate record when access returns.
          </p>
          <p>
            For <a href="/use-cases/lead-qualification">sales qualification with CRM sync</a>, <a href="/pricing#growth">Growth</a> includes 4,000 minutes at $697 a month plus $2,497 for setup. We review calls with you and tune the agent after launch. If you already use a voice platform, confirm who owns the account, pays usage charges and fixes failed connections before you sign.
          </p>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What to test before you launch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: Zap, title: 'Replies Without Long Pauses', desc: 'Recognition, reasoning and voice stream together, so the agent answers in the rhythm of a normal conversation instead of after an awkward silence.' },
            { icon: Globe, title: 'Multi-Language on Custom Plans', desc: 'On the Custom plan, agents speak additional languages and switch between them mid-conversation, serving several markets from one platform.' },
            { icon: Clock, title: '24/7/365 Availability', desc: 'Choose the hours you need covered. Test the handoff at closing time, on weekends and when the holiday schedule changes.' },
            { icon: BarChart3, title: 'Call Review', desc: 'Match transcripts with the bookings, transfers and messages in your systems. Review calls that took the wrong turn with us.' },
            { icon: Shield, title: 'Enterprise Security', desc: 'Agree on which call details belong in your CRM, who may see them and how long records should stay available. Review our security information before sharing data.' },
            { icon: Users, title: 'Calls Answered in Parallel', desc: 'Several callers at once are answered together, with the same quality. Scale for seasonal peaks without provisioning or hiring.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-6 hover:border-amber/30 transition-colors">
              <item.icon size={24} className="text-amber mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          How Glitchtune voice agents work
        </h2>
        <div className="space-y-8">
          {[
            { step: '01', title: 'Workflow Analysis', desc: 'We map your existing call flows, identify automation opportunities, and define success metrics. Our team analyzes call recordings, scripts, and escalation patterns to understand exactly how your agents operate today.' },
            { step: '02', title: 'Agent Training', desc: 'We use your approved wording, service details and escalation rules. Try a caller who changes the booking halfway through or asks a question outside the script.' },
            { step: '03', title: 'System Integration', desc: 'Connect to your CRM, calendar, ticketing system, payment processor, and telephony infrastructure. Our platform integrates with Salesforce, HubSpot, Zendesk, Twilio and other tools through their APIs.' },
            { step: '04', title: 'Staged Deployment', desc: 'Launch with a controlled percentage of calls, monitor performance against your KPIs, and expand coverage as confidence builds. Setup is planned to take two to four weeks from kickoff.' },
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

      {/* Industries */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-4" data-d="">
          Industries we serve
        </h2>
        <p className="text-ink-2 text-base mb-10">
          Each industry gets an agent built around its own calls, systems and hand-off rules.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Headphones, name: 'Call Centers', metric: 'Routine calls resolved, the rest routed' },
            { icon: Building2, name: 'Healthcare', metric: 'Bookings, moves and reminder calls' },
            { icon: ShoppingCart, name: 'E-Commerce', metric: 'Order status, returns and stock questions' },
            { icon: GraduationCap, name: 'Education', metric: 'Enrolment and course questions' },
            { icon: Globe, name: 'Travel & Hospitality', metric: 'Reservations and changes at any hour' },
            { icon: Shield, name: 'Financial Services', metric: 'Routine calls and advisor bookings' },
          ].map((item) => (
            <div key={item.name} className="bg-night-1 border border-line rounded-none p-5 flex items-start gap-4">
              <item.icon size={20} className="text-amber mt-0.5 shrink-0" />
              <div>
                <span className="text-white text-sm font-semibold block">{item.name}</span>
                <span className="text-ink-3 text-xs">{item.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Section */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          The ROI of AI voice agents
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Whether an agent pays for itself depends on your call volume and on what a missed or slow call costs you. The comparison is simple because both sides are priced by time: a person is paid by the hour, and a Glitchtune plan by the minute, from $297 a month with 1,000 minutes included, plus a one-time $997 setup.
          </p>
          <p>
            If you already operate a staffed desk, <a className="text-amber underline" href="/compare/ai-voice-agents-vs-call-centers">compare call center costs</a> with the minutes you can move to the agent. Count the time your staff still spend on transfers and callbacks.
          </p>
          <p>
            The surest way to know is to test it. We build a free proof-of-concept agent for your calls, you try it on real calls, and the transcripts show what it handled before you commit anything. For a quick estimate first, try the{' '}<a className="text-amber underline" href="/tools/missed-call-calculator">missed-call calculator</a>.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          Glitchtune vs. traditional solutions
        </h2>
        {/* scrolls sideways on a phone: focusable so a keyboard can scroll it too */}
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Glitchtune compared with traditional solutions">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-line">
                <th className="text-ink-3 text-xs uppercase tracking-wider py-4 pr-4">Capability</th>
                <th className="text-amber text-xs uppercase tracking-wider py-4 px-4">Glitchtune AI</th>
                <th className="text-ink-3 text-xs uppercase tracking-wider py-4 px-4">Traditional IVR</th>
                <th className="text-ink-3 text-xs uppercase tracking-wider py-4 pl-4">Human Agents</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ['Wait to reach someone', 'None, picked up at once', 'Menu options first', 'Hold queue when busy'],
                ['Availability', '24/7/365', '24/7 (limited paths)', 'Shift-dependent'],
                ['Languages', 'English; more on Custom plan', 'Pre-recorded menus', 'Hiring-dependent'],
                ['Scalability', 'Answers calls in parallel', 'Fixed capacity', 'Weeks to hire/train'],
                ['Consistency', 'Works from your approved script', 'High (rigid)', 'Variable'],
                ['Pricing', 'Per minute, after included plan minutes', 'Licence or per-port fees', 'Wages per agent hour'],
              ].map(([cap, gt, ivr, human]) => (
                <tr key={cap} className="border-b border-line">
                  <td className="text-ink-2 py-3 pr-4">{cap}</td>
                  <td className="text-white font-medium py-3 px-4">{gt}</td>
                  <td className="text-ink-3 py-3 px-4">{ivr}</td>
                  <td className="text-ink-3 py-3 pl-4">{human}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related Services */}
      <section className="mb-10">
        <h2 className="text-white text-2xl mb-6" data-d="">
          Explore our specialized solutions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: 'AI Phone Agent', desc: 'Inbound and outbound call automation', path: '/ai-phone-agent' },
            { title: 'AI Receptionist', desc: '24/7 answering and appointment booking', path: '/ai-receptionist' },
            { title: 'AI Call Automation', desc: 'Operational efficiency at scale', path: '/ai-call-automation' },
            { title: 'Conversational AI', desc: 'Broader positioning and integrations', path: '/conversational-ai-services' },
          ].map((item) => (
            <Link reloadDocument
              key={item.path}
              to={item.path}
              className="group bg-night-1 border border-line rounded-none p-5 hover:border-amber/30 transition-colors flex items-center justify-between"
            >
              <div>
                <span className="text-white text-sm font-semibold block">{item.title}</span>
                <span className="text-ink-3 text-xs">{item.desc}</span>
              </div>
              <ArrowRight size={16} className="text-ink-3 group-hover:text-amber transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
