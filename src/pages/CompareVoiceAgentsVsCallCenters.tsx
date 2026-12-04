import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

interface Props {
  onCtaClick: () => void;
}

const features = [
  { name: 'Availability', glitchtune: '24/7/365', competitor: 'Business hours' },
  { name: 'Response Time', glitchtune: '<340ms', competitor: '2-8 min hold' },
  { name: 'Pricing Model', glitchtune: 'Monthly plan with included minutes, $0.19-0.42 per extra minute', competitor: 'Agent wages or per-call fees' },
  { name: 'Scalability', glitchtune: 'Instant, unlimited', competitor: 'Weeks to hire/train' },
  { name: 'Consistency', glitchtune: '100% script adherence', competitor: 'Variable by agent' },
  { name: 'Languages', glitchtune: 'English; more on the Custom plan', competitor: 'Depends on the staff you hire' },
  { name: 'Time to Go Live', glitchtune: '2-4 weeks (booking alone under a week)', competitor: 'Hiring and training cycles' },
  { name: 'Agent Burnout', glitchtune: 'None', competitor: '30-45% annual turnover' },
  { name: 'Quality Monitoring', glitchtune: '100% calls analyzed', competitor: '2-5% sampled' },
  { name: 'Peak Volume Handling', glitchtune: 'Auto-scales instantly', competitor: 'Overflow/abandonment' },
  { name: 'Data Capture', glitchtune: 'Full transcript of every call', competitor: 'Agent-typed notes' },
  { name: 'After-hours Coverage', glitchtune: 'Included', competitor: '$15-25/hr premium' },
  { name: 'Personalization', glitchtune: 'Real-time CRM lookup', competitor: 'Manual screen lookup' },
  { name: 'Compliance Recording', glitchtune: 'Automatic, 100%', competitor: 'Often partial' },
];

const advantages = [
  'Replace per-agent costs with a monthly plan and clear per-minute pricing, with no quality trade-off',
  'Zero hold times means zero abandonment, every caller gets instant service regardless of volume',
  'No recruitment, training, or retention headaches, go live in two to four weeks instead of hiring cycles',
  'Handle 10x traffic spikes without planning, auto-scales to any volume instantly',
  'Every single call recorded, transcribed, and analyzed, not a 2% sample',
  'Additional languages on the Custom plan, without hiring multilingual staff',
  'Consistent brand voice on every call, no bad days, no off-script moments',
  'Free human agents for high-value work that requires empathy and complex judgment',
];

export default function CompareVoiceAgentsVsCallCenters({ onCtaClick }: Props) {
  return (
    <ComparisonPageLayout
      title="AI Voice Agents vs Call Centers: Lower Cost, Zero Hold Times"
      seoTitle="AI Voice Agents vs Call Centers Compared"
      description="AI voice agents vs a staffed call center: coverage, hold times, go-live time and per-minute cost, and where people still do the job better."
      subtitle="Traditional call centers are expensive, slow to scale, and inconsistent. AI voice agents deliver 24/7 coverage on a monthly plan priced by the minute, without sacrificing the human-like experience callers expect."
      heroKeyword="Comparison"
      competitorName="Traditional Call Center"
      features={features}
      advantages={advantages}
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          The call center cost crisis
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            A call center pays for every agent seat, whether the phones are busy or not. With 30-45% annual agent turnover, businesses are trapped in a cycle of hiring, training, and losing staff, spending $10,000-15,000 per new agent before they handle a single call competently.
          </p>
          <p>
            Meanwhile, customers wait. Average hold times across industries range from 2-8 minutes. During peak periods, that number doubles. Every minute of hold time increases abandonment probability by 5-8%, meaning you're paying premium rates for a service that actively drives customers away.
          </p>
          <p>
            AI voice agents break this model entirely. With Glitchtune, every call is answered in under 340 milliseconds. There's no hold queue because the system scales instantly to match demand. Instead of paying per agent, you pay a monthly plan with included minutes, and $0.19 to $0.42 for each extra minute depending on the plan. The same natural conversation, the same issue resolution.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What AI handles vs. what humans should handle
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            AI voice agents aren't here to replace your entire team, they're here to handle the 60-70% of calls that follow predictable patterns. Order status checks, appointment scheduling, account inquiries, password resets, payment processing, and routing. These calls drain human agents without utilizing their unique capabilities.
          </p>
          <p>
            By automating repetitive interactions, your human agents are freed for work that genuinely requires them: complex problem-solving, emotional support, high-stakes negotiations, and relationship building. The result is a team that's smaller, more skilled, less burned out, and more effective, handling the calls that actually benefit from human judgment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="bg-night-1 border border-line rounded-none p-5">
            <h3 className="text-amber text-xs uppercase tracking-wider font-semibold mb-3">AI handles best</h3>
            <ul className="space-y-2 text-ink-2 text-sm">
              <li>Order status and tracking inquiries</li>
              <li>Appointment booking and reminders</li>
              <li>Account balance and transaction history</li>
              <li>Password resets and verification</li>
              <li>FAQ and information requests</li>
              <li>Payment processing and confirmations</li>
              <li>Lead qualification and routing</li>
            </ul>
          </div>
          <div className="bg-night-1 border border-line rounded-none p-5">
            <h3 className="text-white text-xs uppercase tracking-wider font-semibold mb-3">Humans handle best</h3>
            <ul className="space-y-2 text-ink-2 text-sm">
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
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          ROI you can work out before you start
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Start with your own numbers: how many calls you take a month, how long they last, and what an agent hour costs you. Glitchtune plans include 1,000 to 10,000 minutes a month, and extra minutes cost $0.19 to $0.42 depending on the plan, so the cost of the calls you automate is known before you begin.
          </p>
          <p>
            But cost savings are only the beginning. Zero hold times mean zero abandonment, that's recovered revenue. 24/7 coverage means no missed after-hours calls, that's captured leads your competitors lose. 100% call analysis means you spot trends, issues, and opportunities that 2% sampling never catches.
          </p>
          <p>
            Setup is a one-time fee and the monthly plan is fixed, so you can work out your payback period with your own call data before you sign.
          </p>
        </div>
      </section>
    </ComparisonPageLayout>
  );
}
