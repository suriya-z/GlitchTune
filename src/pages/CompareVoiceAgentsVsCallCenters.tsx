import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

interface Props {
  onCtaClick: () => void;
}

const features = [
  { name: 'Availability', glitchtune: '24/7/365', competitor: 'Business hours' },
  { name: 'Answer Time', glitchtune: 'First ring', competitor: 'A queue when every agent is busy' },
  { name: 'Pricing Model', glitchtune: 'Monthly plan with included minutes, $0.19-0.42 per extra minute', competitor: 'Agent wages or per-call fees' },
  { name: 'Scalability', glitchtune: 'Answers calls in parallel', competitor: 'Weeks to hire and train' },
  { name: 'Consistency', glitchtune: 'Works from your approved script and knowledge base', competitor: 'Variable by agent' },
  { name: 'Languages', glitchtune: 'English; more on the Custom plan', competitor: 'Depends on the staff you hire' },
  { name: 'Time to Go Live', glitchtune: '2-4 weeks (booking alone under a week)', competitor: 'Hiring and training cycles' },
  { name: 'Staff Turnover', glitchtune: 'Not applicable', competitor: 'Averaged 38% in 2022 (SQM Group)' },
  { name: 'Quality Monitoring', glitchtune: 'Every call transcribed', competitor: 'Usually a sample of calls reviewed' },
  { name: 'Peak Volume Handling', glitchtune: 'No hold queue', competitor: 'Overflow or abandoned calls' },
  { name: 'Data Capture', glitchtune: 'Full transcript of every call', competitor: 'Agent-typed notes' },
  { name: 'After-hours Coverage', glitchtune: 'Included', competitor: 'Extra shifts or an overflow service' },
  { name: 'Personalization', glitchtune: 'Real-time CRM lookup', competitor: 'Manual screen lookup' },
  { name: 'Call Recording', glitchtune: 'Every call, with a transcript', competitor: 'Depends on the setup' },
];

const advantages = [
  'Replace per-agent costs with a monthly plan and clear per-minute pricing, with no quality trade-off',
  'Zero hold times means zero abandonment, every caller gets instant service regardless of volume',
  'No recruitment, training, or retention headaches, go live in two to four weeks instead of hiring cycles',
  'Handle traffic spikes without planning extra shifts',
  'Every call recorded and transcribed, not a sample',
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
            A call center pays for every agent seat, whether the phones are busy or not. Turnover makes it worse:{' '}<a className="text-amber underline" href="https://www.sqmgroup.com/resources/library/blog/call-center-attrition-rate" rel="noopener">SQM Group measured</a> average call center agent turnover at 35% in 2021 and 38% in 2022, so a center is always hiring and training replacements.
          </p>
          <p>
            Meanwhile, callers wait. When every agent is busy, the next caller goes into a queue, and the longer the queue, the more callers hang up and do not call back.
          </p>
          <p>
            AI voice agents break this model entirely. With Glitchtune, every call is answered on the first ring. There's no hold queue because the system scales instantly to match demand. Instead of paying per agent, you pay a monthly plan with included minutes, and $0.19 to $0.42 for each extra minute depending on the plan. The same natural conversation, the same issue resolution.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What AI handles vs. what humans should handle
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            AI voice agents aren't here to replace your entire team, they're here to handle the calls that follow predictable patterns. Order status checks, appointment scheduling, account inquiries, password resets, payment processing, and routing. These calls drain human agents without utilizing their unique capabilities.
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
            Cost is only part of it. No hold queue means fewer callers who hang up, after-hours coverage means fewer leads lost overnight, and a transcript of every call shows you trends that a reviewed sample can miss.
          </p>
          <p>
            Setup is a one-time fee and the monthly plan is fixed, so you can work out your payback period with your own call data before you sign.
          </p>
        </div>
      </section>
    </ComparisonPageLayout>
  );
}
