import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

interface Props {
  onCtaClick: () => void;
}

const features = [
  { name: 'Availability', glitchtune: '24/7/365', competitor: 'Business hours' },
  { name: 'Response Time', glitchtune: '<340ms', competitor: '2-8 min hold' },
  { name: 'Cost per Call', glitchtune: '$0.10-0.30', competitor: '$3.50-8.00' },
  { name: 'Scalability', glitchtune: 'Instant, unlimited', competitor: 'Weeks to hire/train' },
  { name: 'Consistency', glitchtune: '100% script adherence', competitor: 'Variable by agent' },
  { name: 'Multilingual Support', glitchtune: '50+ languages', competitor: '2-3 languages' },
  { name: 'Training Time', glitchtune: 'Days', competitor: '4-8 weeks' },
  { name: 'Agent Burnout', glitchtune: 'None', competitor: '30-45% annual turnover' },
  { name: 'Quality Monitoring', glitchtune: '100% calls analyzed', competitor: '2-5% sampled' },
  { name: 'Peak Volume Handling', glitchtune: 'Auto-scales instantly', competitor: 'Overflow/abandonment' },
  { name: 'Data Capture Accuracy', glitchtune: '99%+', competitor: '~85%' },
  { name: 'After-hours Coverage', glitchtune: 'Included', competitor: '$15-25/hr premium' },
  { name: 'Personalization', glitchtune: 'Real-time CRM lookup', competitor: 'Manual screen lookup' },
  { name: 'Compliance Recording', glitchtune: 'Automatic, 100%', competitor: 'Often partial' },
];

const advantages = [
  'Eliminate $3.50-8.00 per call costs — Glitchtune handles calls at 95% lower cost with no quality trade-off',
  'Zero hold times means zero abandonment — every caller gets instant service regardless of volume',
  'No recruitment, training, or retention headaches — deploy in days instead of hiring cycles',
  'Handle 10x traffic spikes without planning — auto-scales to any volume instantly',
  'Every single call recorded, transcribed, and analyzed — not a 2% sample',
  '50+ languages without hiring multilingual staff or paying translation premiums',
  'Consistent brand voice on every call — no bad days, no off-script moments',
  'Free human agents for high-value work that requires empathy and complex judgment',
];

export default function CompareVoiceAgentsVsCallCenters({ onCtaClick }: Props) {
  return (
    <ComparisonPageLayout
      title="AI Voice Agents vs Call Centers — 95% Lower Cost, Zero Hold Times"
      subtitle="Traditional call centers are expensive, slow to scale, and inconsistent. AI voice agents deliver 24/7 coverage at 95% lower cost — without sacrificing the human-like experience callers expect."
      heroKeyword="Comparison"
      competitorName="Traditional Call Center"
      features={features}
      advantages={advantages}
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          The call center cost crisis
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            The average call center spends $3.50-8.00 per customer interaction. With 30-45% annual agent turnover, businesses are trapped in a cycle of hiring, training, and losing staff — spending $10,000-15,000 per new agent before they handle a single call competently.
          </p>
          <p>
            Meanwhile, customers wait. Average hold times across industries range from 2-8 minutes. During peak periods, that number doubles. Every minute of hold time increases abandonment probability by 5-8%, meaning you're paying premium rates for a service that actively drives customers away.
          </p>
          <p>
            AI voice agents break this model entirely. With Glitchtune, every call is answered in under 340 milliseconds. There's no hold queue because the system scales instantly to match demand. A call that costs $6.50 with a human agent costs $0.15-0.30 with AI — the same natural conversation, the same issue resolution, at a fraction of the price.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          What AI handles vs. what humans should handle
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            AI voice agents aren't here to replace your entire team — they're here to handle the 60-70% of calls that follow predictable patterns. Order status checks, appointment scheduling, account inquiries, password resets, payment processing, and routing. These calls drain human agents without utilizing their unique capabilities.
          </p>
          <p>
            By automating repetitive interactions, your human agents are freed for work that genuinely requires them: complex problem-solving, emotional support, high-stakes negotiations, and relationship building. The result is a team that's smaller, more skilled, less burned out, and more effective — handling the calls that actually benefit from human judgment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5">
            <h3 className="text-[#ffb800] text-xs uppercase tracking-wider font-semibold mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>AI handles best</h3>
            <ul className="space-y-2 text-[#bbb] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              <li>Order status and tracking inquiries</li>
              <li>Appointment booking and reminders</li>
              <li>Account balance and transaction history</li>
              <li>Password resets and verification</li>
              <li>FAQ and information requests</li>
              <li>Payment processing and confirmations</li>
              <li>Lead qualification and routing</li>
            </ul>
          </div>
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5">
            <h3 className="text-white text-xs uppercase tracking-wider font-semibold mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>Humans handle best</h3>
            <ul className="space-y-2 text-[#bbb] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              <li>Emotionally charged complaints</li>
              <li>Complex multi-system troubleshooting</li>
              <li>High-value sales negotiations</li>
              <li>Crisis and escalation management</li>
              <li>Nuanced policy exceptions</li>
              <li>Relationship-building conversations</li>
              <li>Creative problem resolution</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          ROI that's measurable in weeks, not quarters
        </h2>
        <div className="text-[#bbb] text-base leading-relaxed space-y-4" style={{ fontFamily: "'Inter', sans-serif" }}>
          <p>
            A 500-call-per-day operation spending $5.50 per call on a traditional call center spends roughly $82,500 per month on call handling alone. With Glitchtune automating 70% of those calls at $0.20 each, the math is immediate: monthly savings of $52,000+ with zero service degradation.
          </p>
          <p>
            But cost savings are only the beginning. Zero hold times mean zero abandonment — that's recovered revenue. 24/7 coverage means no missed after-hours calls — that's captured leads your competitors lose. 100% call analysis means you spot trends, issues, and opportunities that 2% sampling never catches.
          </p>
          <p>
            Most Glitchtune deployments reach positive ROI within 30 days and full payback of setup investment within 60-90 days. Not projected. Measured.
          </p>
        </div>
      </section>
    </ComparisonPageLayout>
  );
}
