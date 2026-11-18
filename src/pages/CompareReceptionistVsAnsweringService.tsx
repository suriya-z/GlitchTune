import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

interface Props {
  onCtaClick: () => void;
}

const features = [
  { name: 'Availability', glitchtune: '24/7/365', competitor: 'Business hours or limited after-hours' },
  { name: 'Answer Speed', glitchtune: 'Instant (<1 second)', competitor: '3-6 rings average' },
  { name: 'Cost per Month', glitchtune: 'Usage-based from $99', competitor: '$250-1,500+ flat fee' },
  { name: 'Call Capacity', glitchtune: 'Unlimited simultaneous', competitor: '1-3 receptionists' },
  { name: 'Appointment Booking', glitchtune: 'Real-time calendar sync', competitor: 'Manual entry, delays' },
  { name: 'Caller Context', glitchtune: 'Instant CRM lookup', competitor: 'Script-only, no history' },
  { name: 'Language Support', glitchtune: '50+ languages', competitor: 'English + 1 (if available)' },
  { name: 'Customization', glitchtune: 'Fully branded voice & logic', competitor: 'Generic script' },
  { name: 'Message Accuracy', glitchtune: '99%+ (AI transcription)', competitor: '~80% (human notes)' },
  { name: 'Missed Call Rate', glitchtune: '0%', competitor: '8-15% during peaks' },
  { name: 'Transfer with Context', glitchtune: 'Full conversation summary', competitor: '"Someone called about X"' },
  { name: 'Setup Time', glitchtune: '3-5 days', competitor: '1-2 weeks' },
  { name: 'Holiday/Sick Coverage', glitchtune: 'Automatic, no gaps', competitor: 'Coverage gaps common' },
  { name: 'Intake Forms', glitchtune: 'Dynamic, adaptive questions', competitor: 'Static script' },
];

const advantages = [
  'Never miss a single call — 0% missed rate vs answering services that drop 8-15% during busy periods',
  'Instant pickup eliminates the 3-6 ring wait that makes callers hang up before anyone answers',
  'Real-time calendar sync means appointments are booked live, not relayed via message hours later',
  'Unlimited simultaneous calls — no busy signals during peak hours like multi-line answering services',
  'Full CRM integration provides caller history and context that generic operators never have',
  '50+ languages served instantly — no need for specialized bilingual services at premium rates',
  'Every message transcribed at 99%+ accuracy, not paraphrased through human interpretation',
  'Scales from 10 calls/day to 10,000 without contract renegotiation or service degradation',
];

export default function CompareReceptionistVsAnsweringService({ onCtaClick }: Props) {
  return (
    <ComparisonPageLayout
      title="AI Receptionist vs Answering Service — Why Businesses Are Switching"
      subtitle="Answering services miss calls, relay garbled messages, and charge premium rates for basic coverage. An AI receptionist answers every call instantly, books appointments in real-time, and costs a fraction of the price."
      heroKeyword="Comparison"
      competitorName="Answering Service"
      features={features}
      advantages={advantages}
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The answering service problem
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            Answering services were a reasonable solution 20 years ago. A real person answers your phone, takes a message, and relays it to you. Simple. But the reality in 2026 is far less appealing: shared operators juggling dozens of clients, generic scripts that frustrate callers, messages that arrive hours late, and coverage gaps that cost you business.
          </p>
          <p>
            The typical answering service operator handles 60-80 clients simultaneously. When your caller reaches them, they're reading from a one-size-fits-all script with no knowledge of your business, your client's history, or the context of the call. The result is a robotic, impersonal experience that often leaves callers feeling worse than voicemail would have.
          </p>
          <p>
            An AI receptionist from Glitchtune knows your business inside out. It accesses your calendar in real-time, pulls up caller history from your CRM, asks intelligent follow-up questions based on the reason for calling, and resolves most inquiries without any human involvement. Callers get a personalized, competent experience — not a script reader who says "I'll pass that along."
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Beyond message-taking: a receptionist that acts
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            Traditional answering services take messages. That's their ceiling. When a patient calls to reschedule, the service writes it down and hopes someone reads it before the original appointment time. When a prospect calls asking about pricing, they get "someone will call you back" — by which point they've already called your competitor.
          </p>
          <p>
            Glitchtune's AI receptionist doesn't just relay — it resolves. It checks your live calendar and rebooks the patient on the spot. It answers pricing questions from your approved knowledge base. It qualifies the lead with intelligent questions and books a meeting directly on your sales team's calendar. The caller hangs up satisfied, with their need met.
          </p>
        </div>

        <div className="mt-8 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6">
          <h3 className="text-white text-lg font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>What Glitchtune resolves that answering services can't</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Book, reschedule, and cancel appointments in real-time',
              'Answer FAQs about services, hours, pricing, and location',
              'Qualify leads with custom intake questions',
              'Route calls intelligently based on urgency and department',
              'Send confirmation texts and emails automatically',
              'Process intake forms with adaptive questioning',
              'Provide after-hours emergency triage',
              'Capture detailed notes with 99% transcription accuracy',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="text-[#ffb800] mt-1 text-xs">&#9679;</span>
                <span className="text-[#bbb] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The cost comparison that ends the debate
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            A mid-tier answering service charges $300-800 per month for 100-200 minutes. Go over? Expect $1.50-2.50 per additional minute. Need after-hours? Add $200+. Need bilingual? Add another $150. Need appointment booking? Many services charge extra or simply can't do it.
          </p>
          <p>
            Glitchtune's AI receptionist starts at usage-based pricing with no minute caps, no overage charges, and no add-on fees for features. After-hours, multilingual support, appointment booking, CRM integration, and call recording are all included. For a business receiving 50-100 calls per day, the savings typically range from 40-70% versus a comparable answering service — while delivering dramatically better caller experience.
          </p>
          <p>
            More importantly, consider the revenue impact. An answering service that misses 10% of calls and delays action on the rest is costing you leads and appointments every single day. An AI receptionist that answers instantly, books immediately, and never misses a call converts that lost revenue into captured business.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Perfect for these businesses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Medical & Dental Offices', desc: 'HIPAA-compliant appointment management, patient intake, and after-hours triage without staffing a full front desk.' },
            { title: 'Law Firms', desc: 'Confidential client intake, conflict checks, appointment scheduling, and urgent matter routing — 24/7.' },
            { title: 'Home Services', desc: 'Never miss a service call. Book estimates, dispatch technicians, and provide quotes while you\'re on the job.' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5">
              <h3 className="text-white text-sm font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>{item.title}</h3>
              <p className="text-[#888] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </ComparisonPageLayout>
  );
}
