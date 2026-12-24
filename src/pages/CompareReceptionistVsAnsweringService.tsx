import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

interface Props {
  onCtaClick: () => void;
}

const features = [
  { name: 'Availability', glitchtune: '24/7/365', competitor: '24/7 at the larger services; check smaller ones' },
  { name: 'Answer Speed', glitchtune: 'First ring', competitor: 'Depends on how busy the operators are' },
  { name: 'Cost per Month', glitchtune: 'From $297 a month plus $997 setup, 1,000 minutes included', competitor: 'Published plans from $99 for 50 minutes to about $1,500 for 1,000 minutes' },
  { name: 'Call Capacity', glitchtune: 'Many calls at once', competitor: 'Limited by operators on shift' },
  { name: 'Appointment Booking', glitchtune: 'Real-time calendar sync', competitor: 'Some book into your calendar; some charge per booking' },
  { name: 'Caller Context', glitchtune: 'Instant CRM lookup', competitor: 'Script-only, no history' },
  { name: 'Language Support', glitchtune: 'English; more on the Custom plan', competitor: 'Often English and Spanish' },
  { name: 'Customization', glitchtune: 'Fully branded voice & logic', competitor: 'Your script, read by an operator' },
  { name: 'Message Capture', glitchtune: 'Word-for-word transcript', competitor: 'Operator notes' },
  { name: 'Empathy and judgement', glitchtune: 'Follows the rules you set, then hands off', competitor: 'A real person on every call' },
  { name: 'Transfer with Context', glitchtune: 'Full conversation summary', competitor: 'Message or warm transfer' },
  { name: 'Holiday/Sick Coverage', glitchtune: 'Automatic, no gaps', competitor: 'Depends on the service’s staffing' },
  { name: 'Setup', glitchtune: '$997 once, after a free test agent', competitor: 'Usually no setup fee' },
  { name: 'Intake Forms', glitchtune: 'Dynamic, adaptive questions', competitor: 'Static script' },
];

const advantages = [
  'Answers on the first ring, however many calls come in together, so busy periods do not turn into a hold queue',
  'No wait for a free operator before the caller is helped',
  'Real-time calendar sync means appointments are booked live, not relayed via message hours later',
  'Many calls at once, so callers do not get a busy signal at peak times',
  'Full CRM integration provides caller history and context that generic operators never have',
  'Additional languages on the Custom plan, without paying for a separate bilingual service',
  'Every call transcribed word for word, so you read exactly what the caller said',
  'Grows with your call volume on the same plan, with a published per-minute rate above the included minutes',
];

export default function CompareReceptionistVsAnsweringService({ onCtaClick }: Props) {
  return (
    <ComparisonPageLayout
      title="AI Receptionist vs Answering Service: Which Fits Your Business"
      seoTitle="AI Receptionist vs Answering Service: Cost and Fit"
      description="An AI receptionist against a human answering service: what each handles, published prices for both read on 20 December 2026, and when a person is the better fit."
      subtitle="What an AI receptionist does better, where a human answering service is still the better fit, and how the published prices compare."
      heroKeyword="Comparison"
      competitorName="Answering Service"
      features={features}
      advantages={advantages}
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What changes when the phone is answered by software
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            An answering service puts a real person on your line. They answer with your greeting, follow the script you give them and pass the message on. For many businesses that works well. The limits show up when calls need action rather than a message: a booking that has to land in the calendar, a reschedule, a question the script does not cover.
          </p>
          <p>
            Operators usually answer for many businesses, so how much they know about yours depends on the script and the notes you keep up to date. How fast they pick up depends on how many calls are coming in at that moment.
          </p>
          <p>
            An AI receptionist from Glitchtune works from your own business information. It reads your calendar, can look up callers in your CRM, asks follow-up questions based on the reason for the call and handles routine requests on the spot. What it cannot do is use human judgement outside the rules you set, which is why it hands those calls to a person.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Beyond message-taking: a receptionist that acts
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Many answering services take messages, and some can book into a calendar for you. When the service only relays, a patient who calls to reschedule waits until someone reads the message, and a prospect asking about pricing waits for a call back.
          </p>
          <p>
            Glitchtune's AI receptionist doesn't just relay, it resolves. It checks your live calendar and rebooks the patient on the spot. It answers pricing questions from your approved knowledge base. It qualifies the lead with intelligent questions and books a meeting directly on your sales team's calendar. The caller hangs up satisfied, with their need met.
          </p>
        </div>

        <div className="mt-8 bg-night-1 border border-line rounded-none p-6">
          <h3 className="text-white text-lg font-semibold mb-4">What Glitchtune does during the call</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Book, reschedule, and cancel appointments in real-time',
              'Answer FAQs about services, hours, pricing, and location',
              'Qualify leads with custom intake questions',
              'Route calls intelligently based on urgency and department',
              'Send confirmation texts and emails automatically',
              'Process intake forms with adaptive questioning',
              'Send after-hours emergencies to the person on call',
              'Capture detailed notes with a full transcript of every call',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="text-amber mt-1 text-xs">&#9679;</span>
                <span className="text-ink-2 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          How the costs compare
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Answering services price by the minute or by the call. On 20 December 2026 their own pricing pages showed:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <a className="text-amber underline underline-offset-4 decoration-amber/30" href="https://www.patlive.com/pricing/" rel="noopener">PATLive</a>: $99 a month for 50 minutes, $349 for 200 and $1,499 for 1,000, with extra minutes at $1.69 to $2.29.
            </li>
            <li>
              <a className="text-amber underline underline-offset-4 decoration-amber/30" href="https://www.ruby.com/plans-and-pricing/" rel="noopener">Ruby</a>: about $250 for 50 minutes, $720 to $740 for 200 and $1,725 to $1,770 for 500. Its overage rate is not published.
            </li>
            <li>
              <a className="text-amber underline underline-offset-4 decoration-amber/30" href="https://smith.ai/pricing/receptionists" rel="noopener">Smith.ai Virtual Receptionists</a>: $300 a month for 30 calls, $810 for 90 and $2,100 for 300, with appointment booking at $1.50 a call.
            </li>
          </ul>
          <p>
            All three answer around the clock at those prices. Prices change, so check each page before you decide. Our pages on <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/alternatives/ruby-receptionists">Ruby</a> and <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/alternatives/smith-ai">Smith.ai</a> go through their terms, and the <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/ai-receptionist-cost">AI receptionist cost guide</a> sets every option side by side.
          </p>
          <p>
            Glitchtune's AI receptionist starts at $297 a month with 1,000 minutes included, plus a one-time $997 setup fee. Extra minutes cost $0.42 on Starter, $0.28 on Growth and $0.19 on Scale. After-hours coverage and appointment booking come with every plan, CRM sync comes with Growth and above, and additional languages are available on the Custom plan.
          </p>
          <p>
            The price is only half of it. Count what happens to the calls themselves: how many get booked on the spot, how many wait for a call back, and how many callers hang up while they wait.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          When a human answering service is the better fit
        </h2>
        <p className="text-ink-2 text-base leading-relaxed mb-8">
          An AI receptionist is not the right answer for every phone line. A person on the other end is often the better choice when:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Callers are upset or in distress', desc: 'Crisis lines, funeral homes, bereavement calls and other calls where warmth and patience matter more than speed.' },
            { title: 'Most calls need judgement', desc: 'When nearly every call is an exception that cannot be written down as rules, a trained person handles it better.' },
            { title: 'You get very few calls', desc: 'If the phone rings a few times a week, a service that charges per call or per message may cost less than any monthly plan.' },
            { title: 'Your callers expect a person', desc: 'Some client bases would hang up on any automated voice. If that is yours, start with a person.' },
            { title: 'A rule requires a live person', desc: 'Some industries, contracts or regulators require certain calls to be answered by a human. Check yours first.' },
            { title: 'Nothing to connect to', desc: 'If you only need messages passed on and have no calendar or CRM to book into, much of what an AI receptionist adds goes unused.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-5">
              <h3 className="text-white text-sm font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-ink-2 text-base leading-relaxed mt-8">
          If you need an alternative to hiring a receptionist for peak hours, try <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/use-cases/overflow-call-answering">overflow answering</a>. Your team still takes live transfers. Choose a staffed service if you need the vendor to supply that person.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Where an AI receptionist tends to fit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Medical & Dental Offices', desc: 'Appointment management, patient intake, and after-hours triage without staffing a full front desk. HIPAA requirements are reviewed with you before launch.' },
            { title: 'Law Firms', desc: 'Confidential client intake, conflict checks, appointment scheduling, and urgent matter routing: 24/7.' },
            { title: 'Home Services', desc: 'Never miss a service call. Book estimates, dispatch technicians, and provide quotes while you\'re on the job.' },
          ].map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-5">
              <h3 className="text-white text-sm font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </ComparisonPageLayout>
  );
}
