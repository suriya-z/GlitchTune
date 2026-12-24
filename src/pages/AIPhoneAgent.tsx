import { PhoneIncoming, PhoneOutgoing, BarChart3, Clock, Users, Zap, CheckCircle } from 'lucide-react';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

export default function AIPhoneAgent({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI Phone Agents for Real-Time Customer Conversations"
      seoTitle="AI Phone Agent for Lead Follow-Up and Callbacks"
      definition="An AI phone agent is an AI voice agent that works your business phone line. It picks up inbound calls, qualifies callers, books appointments and calls leads back, around the clock, and passes calls that need a person to your team with a summary. Glitchtune sets it up on your existing numbers and runs it for you."
      subtitle="Follow up on new enquiries while the details are fresh. Your phone agent asks the questions your team uses to qualify a lead, books meetings and passes the notes along."
      metaDescription="Follow up with callers who asked for a callback. Glitchtune’s AI phone agent qualifies enquiries, books meetings and hands complex questions to your team."
      heroKeyword="AI Phone Agent"
      onCtaClick={onCtaClick}
    >
      {/* Introduction */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Who should get a callback?
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Start with callers who asked you to follow up. A homeowner requesting a quote needs a different conversation from a customer moving an appointment. Agree on what the agent should ask, which times it can offer and when your team should take the call.
          </p>
          <p>
            For example, a contractor might ask for a ZIP code, the type of work and the preferred date. A job inside the service area can go straight to a calendar. A request just outside the boundary may need an estimator to check travel time before anyone promises a visit.
          </p>
          <p>
            Check what happened after the call. Did the appointment appear in the calendar? Did the salesperson receive the notes? With Growth, the plan covers inbound calls, outbound follow-up and CRM sync. For inbound booking alone, start with Starter.
          </p>
        </div>
      </section>

      {/* Inbound vs Outbound */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          Inbound and outbound automation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-night-1 border border-line rounded-none p-8">
            <PhoneIncoming size={28} className="text-amber mb-5" />
            <h3 className="text-white text-xl font-semibold mb-4">Inbound Call Handling</h3>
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
                  <CheckCircle size={16} className="text-amber mt-0.5 shrink-0" />
                  <span className="text-ink-2 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-night-1 border border-line rounded-none p-8">
            <PhoneOutgoing size={28} className="text-amber mb-5" />
            <h3 className="text-white text-xl font-semibold mb-4">Outbound Campaigns</h3>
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
                  <CheckCircle size={16} className="text-amber mt-0.5 shrink-0" />
                  <span className="text-ink-2 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What every plan starts with
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { metric: '24/7', label: 'Answered at any hour' },
            { metric: '2', label: 'Directions, inbound and outbound' },
            { metric: '$297', label: 'A month on Starter, plus $997 setup' },
            { metric: '2–4 wks', label: 'From kickoff to live calls' },
          ].map((item) => (
            <div key={item.label} className="bg-night-1 border border-line rounded-none p-5 text-center">
              <span className="text-amber text-3xl md:text-4xl font-black block mb-2">{item.metric}</span>
              <span className="text-ink-3 text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          AI phone agent use cases
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            <strong className="text-white">Lead qualification:</strong> For a lead who requests a call through your website, the agent checks need, timing and budget against your criteria. It can offer a meeting or leave a summary for your team. Test a lead who falls just short of your threshold and one who asks for a person.
          </p>
          <p>
            <strong className="text-white">Appointment management:</strong> From initial booking through day-of confirmation, the AI handles the entire appointment lifecycle. It manages cancellations, finds alternative slots, sends reminders at optimal intervals, and follows up on no-shows.
          </p>
          <p>
            <strong className="text-white">Customer support triage:</strong> For support operations handling hundreds or thousands of daily calls, the AI phone agent resolves common issues immediately while intelligently routing complex cases to specialized human agents with full context pre-loaded, so your team starts each transferred call already knowing the story.
          </p>
          <p>
            <strong className="text-white">Collections and payment reminders:</strong> Sensitive conversations handled with the right tone. The AI agent reminds customers of upcoming or overdue payments, offers payment plan options, processes payments on the spot, and escalates only when necessary, maintaining customer relationships while improving collection rates.
          </p>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          Technical architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Low-Latency Processing', desc: 'Speech-to-text, LLM reasoning, and text-to-speech run as one streaming pipeline, so the agent replies without the long pauses that give a bot away.' },
            { icon: BarChart3, title: 'Call Reviews', desc: 'Review transcripts with us and flag misunderstood questions or missed handoffs. We tune the call flow as part of the monthly service.' },
            { icon: Clock, title: 'Call Context', desc: 'When a caller changes a detail, the agent can refer back to what they said earlier in that call and confirm the change before booking.' },
            { icon: Users, title: 'CRM Synchronization', desc: 'CRM sync starts on Growth. Confirm account access and test which fields receive the outcome, notes and next step before going live.' },
            { icon: PhoneIncoming, title: 'Intelligent Routing', desc: 'When escalation is needed, the AI transfers with full context: the human agent sees the conversation summary, customer mood, and recommended next steps.' },
            { icon: PhoneOutgoing, title: 'Campaign Management', desc: 'Configure outbound campaigns with custom calling windows, retry logic, timezone awareness, and compliance with local calling regulations.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-5">
              <item.icon size={20} className="text-amber mb-3" />
              <h3 className="text-white text-sm font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-3 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
