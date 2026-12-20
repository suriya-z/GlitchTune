import ComparisonPageLayout from '../components/comparison/ComparisonPageLayout';

// Build-it-yourself on a voice-agent platform vs a done-for-you agent. Platform prices were read from each
// vendor's own pricing page on 2026-12-10 and must be re-checked before the page is updated: they change often.
// The page must keep its "when building it yourself is better" section: it is what makes the comparison fair.
const CHECKED = '10 December 2026';

const features = [
  { name: 'Who builds the agent', glitchtune: 'We do: call flows, prompts, voice, integrations', competitor: 'You, or a developer you hire' },
  { name: 'Platform fees at 1,000 minutes', glitchtune: 'Included in $297 a month (Starter)', competitor: 'About $82 to $129 a month on Vapi, before your time' },
  { name: 'Upfront cost', glitchtune: '$997 one-time setup, after a free test agent', competitor: 'Your build time, or a developer’s invoice' },
  { name: 'Time to live calls', glitchtune: 'Two to four weeks; booking alone can be under a week', competitor: 'Depends on your skills and integrations' },
  { name: 'Calendar and CRM connections', glitchtune: 'Built and tested for you', competitor: 'You wire the APIs and webhooks' },
  { name: 'Testing before launch', glitchtune: 'Real test calls, including hand-offs', competitor: 'Whatever testing you do' },
  { name: 'Fixing a call that went wrong', glitchtune: 'Monthly tuning included in the plan', competitor: 'You debug prompts, models and carriers' },
  { name: 'Keeping your number', glitchtune: 'Porting, SIP trunking or carrier integration', competitor: 'You set up telephony and forwarding' },
  { name: 'Customisation', glitchtune: 'Anything the plan and your systems allow', competitor: 'partial' },
  { name: 'Lowest possible running cost', glitchtune: 'no', competitor: 'yes' },
];

const advantages = [
  'Someone else designs the call flows, writes the prompts and connects your tools, so your team does not become voice-agent engineers',
  'Real test calls, hand-offs included, before any customer hears the agent',
  'Ongoing tuning is part of the monthly plan: when a call goes wrong, we change the agent',
  'Your existing numbers, through porting, SIP trunking or direct carrier integration',
  'You test a free agent on your own calls before paying for setup or a plan',
  'One monthly price with included minutes and a published overage rate, instead of five separate bills',
];

const row = 'border-t border-line';
const cell = 'p-3 text-ink-2 align-top';

export default function CompareBuildVsBuy({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <ComparisonPageLayout
      title="Build Your Own AI Receptionist or Hire It Done: Real Costs"
      seoTitle="Build vs Buy an AI Receptionist: Real Costs"
      description="Building an AI receptionist on Vapi or Retell costs cents a minute, plus your time to build and maintain it. See the itemised math and when DIY wins."
      subtitle="Voice-agent platforms charge cents a minute. A done-for-you agent costs more. Here is what each one really costs, and when building it yourself is the better choice."
      heroKeyword="Build vs buy"
      competitorName="Build it yourself"
      features={features}
      advantages={advantages}
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What building it yourself costs per minute
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4 mb-6">
          <p>
            Developer platforms such as Vapi, Retell and Bland give you the parts of a voice agent: speech recognition, a language model, a voice and a phone line. Each part is billed separately or bundled into a per-minute rate. The table shows the published rates.
          </p>
        </div>
        <div className="overflow-x-auto border border-line">
          <table className="w-full text-left text-sm">
            <caption className="text-ink-3 text-xs text-left p-3">Prices from each vendor&rsquo;s pricing page, checked {CHECKED}. Check current pricing before you decide.</caption>
            <thead className="bg-night-1">
              <tr>
                <th scope="col" className="p-3 text-white">Item</th>
                <th scope="col" className="p-3 text-white">Published price</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Vapi hosting fee', '$0.05 a minute'],
                ['Vapi speech recognition, language model and voice', 'Billed on top: about $0.01 for speech recognition, $0.008 to $0.045 for the model, $0.015 to $0.024 for the voice, per minute'],
                ['Vapi estimate for 1,000 minutes', 'About $82 to $129 a month, from Vapi’s own calculator'],
                ['Vapi HIPAA add-on', '$2,000 a month'],
                ['Retell, all-in', '$0.07 to $0.31 a minute, depending on the voice and model'],
                ['Bland, Start plan', '$0.14 a minute'],
                ['Twilio US phone number', '$1.15 a month, plus about $0.0085 a minute for inbound calls'],
              ].map(([item, price]) => (
                <tr className={row} key={item}>
                  <th scope="row" className="p-3 text-white font-medium align-top">{item}</th>
                  <td className={cell}>{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ink-3 text-sm mt-3">
          Sources: <a className="text-amber underline" href="https://vapi.ai/pricing" rel="noopener">Vapi</a>,{' '}
          <a className="text-amber underline" href="https://www.retellai.com/pricing" rel="noopener">Retell</a>,{' '}
          <a className="text-amber underline" href="https://www.bland.ai/pricing" rel="noopener">Bland</a>,{' '}
          <a className="text-amber underline" href="https://www.twilio.com/en-us/voice/pricing/us" rel="noopener">Twilio</a>.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          The cost that is not on the pricing page
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            Platform fees are the smaller part. Someone has to map the calls, write and test the prompts, connect the calendar and CRM, set up the phone line, and then keep the agent working as your business and the models change. A fair monthly figure for building it yourself is:
          </p>
          <p className="border-l-2 border-amber/60 pl-4 text-white">
            minutes &times; per-minute rate + phone numbers + extra concurrent lines + (hours spent maintaining it &times; what an hour of that person&rsquo;s time is worth)
          </p>
          <p>
            No platform publishes how many hours upkeep takes, because it depends on your calls. Time it for a month: listening to calls, fixing prompts, updating hours and prices, chasing failed transfers. For a healthcare practice, add the HIPAA arrangements your platform requires.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          When building it yourself is the better choice
        </h2>
        <ul className="list-disc pl-6 space-y-3 text-ink-2 text-base leading-relaxed">
          <li>You, or someone on your team, enjoys this work and has time for it every month.</li>
          <li>Your call flow is simple: one kind of call, no bookings or a calendar with an easy API.</li>
          <li>You have very high volume and in-house engineers, so per-minute savings outweigh the build and upkeep.</li>
          <li>You need deep customisation that you want to own and change daily yourself.</li>
        </ul>
        <p className="text-ink-2 text-base leading-relaxed mt-6">
          If that is you, a platform is a good choice and we would tell you so. If nobody on your team owns that job, a done-for-you agent is usually cheaper once time is counted. You can find out on your own calls first: we build a <a className="text-amber underline" href="/free-test-agent">free test agent</a> before you pay anything.
        </p>
      </section>
    </ComparisonPageLayout>
  );
}
