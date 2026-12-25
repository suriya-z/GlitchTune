import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

interface Props {
  onCtaClick: () => void;
}

const features = [
  { name: 'Availability', glitchtune: '24/7/365', competitor: 'Depends on the shifts you buy' },
  { name: 'Answer Time', glitchtune: 'First ring', competitor: 'A queue when every agent is busy' },
  { name: 'Pricing Model', glitchtune: 'Monthly plan with included minutes, $0.19-0.42 per extra minute', competitor: 'Agent wages or per-call fees' },
  { name: 'Scalability', glitchtune: 'Answers calls in parallel', competitor: 'Weeks to hire and train' },
  { name: 'Consistency', glitchtune: 'Works from your approved script and knowledge base', competitor: 'Variable by agent' },
  { name: 'Languages', glitchtune: 'English; more on the Custom plan', competitor: 'Depends on the staff you hire' },
  { name: 'Time to Go Live', glitchtune: '2-4 weeks (booking alone under a week)', competitor: 'Hiring and training cycles' },
  { name: 'Staff Turnover', glitchtune: 'Not applicable', competitor: 'Allow time to train replacements' },
  { name: 'Quality Monitoring', glitchtune: 'Every call transcribed', competitor: 'Usually a sample of calls reviewed' },
  { name: 'Peak Volume Handling', glitchtune: 'Parallel call handling', competitor: 'Queue, extra shifts or overflow' },
  { name: 'Data Capture', glitchtune: 'Full transcript of every call', competitor: 'Agent-typed notes' },
  { name: 'After-hours Coverage', glitchtune: 'Included', competitor: 'Extra shifts or an overflow service' },
  { name: 'Personalization', glitchtune: 'Real-time CRM lookup', competitor: 'Manual screen lookup' },
  { name: 'Call Recording', glitchtune: 'Every call, with a transcript', competitor: 'Depends on the setup' },
];

const advantages = [
  'Compare included minutes and overage with the shifts you would otherwise need',
  'Route simultaneous calls to the agent when your team is already busy',
  'No recruitment, training, or retention headaches, go live in two to four weeks instead of hiring cycles',
  'Handle traffic spikes without planning extra shifts',
  'Every call recorded and transcribed, not a sample',
  'Additional languages on the Custom plan, without hiring multilingual staff',
  'Review the greeting, questions and escalation rules against the transcript',
  'Free human agents for high-value work that requires empathy and complex judgment',
];

export default function CompareVoiceAgentsVsCallCenters({ onCtaClick }: Props) {
  return (
    <ComparisonPageLayout
      title="AI Voice Agents vs Call Centers: Cost, Coverage and Staffing"
      seoTitle="AI Voice Agents vs Call Centers Compared"
      description="AI voice agents vs a staffed call center: coverage, hold times, go-live time and per-minute cost, and where people still do the job better."
      subtitle="Compare the cost of staffing a queue with the minutes you would pay an AI agent to handle. Keep people available for the calls that need judgment or a live transfer."
      heroKeyword="Comparison"
      competitorName="Traditional Call Center"
      features={features}
      advantages={advantages}
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What to do when the queue fills up
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Pull one busy hour from your phone records. Count how many callers waited, how many hung up and how many needed someone with authority to make a decision. Separate routine appointment requests from complaints and account disputes before you price either option.
          </p>
          <p>
            For a new shift, include the cost of people who handle exceptions and the hours they spend waiting for calls. For an AI agent, include setup, minutes, live transfers and the time your team spends resolving callbacks.
          </p>
          <p>
            Try <a className="text-amber underline" href="/use-cases/overflow-call-answering">overflow answering</a> during the busiest hour. Let your staff answer first. Check how many remaining callers leave with a confirmed appointment and how many still need a person. A staffed service may be the better fit if few calls can be finished without human judgment.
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
            Suppose 400 routine calls a month average three minutes each. That uses 1,200 minutes. On Glitchtune Starter, 200 extra minutes at $0.42 add $84 to the $297 plan. The monthly cost is $381, plus $997 once for setup.
          </p>
          <p>
            At that volume the first year costs $5,569. Add the cost of the staff time you still need for escalations. Compare the result with a quote for the same hours, languages and call types.
          </p>
          <p>
            Track the cost per completed request. Count a booking once, even if the caller rings back twice. Use your own call volume in the <a className="text-amber underline" href="/pricing#calculator">plan calculator</a>.
          </p>
        </div>
      </section>
    </ComparisonPageLayout>
  );
}
