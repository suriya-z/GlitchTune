import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Clock, TrendingUp } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import LongformToc from '../components/LongformToc';

interface Props {
  onCtaClick: () => void;
}

const toc = [
  ['immediate-responses', 'Customers Expect Immediate Responses Now'],
  ['unseen-leads', 'Most Businesses Never See the Leads They Lose'],
  ['replacing-voicemail', 'Why AI Voice Agents Are Replacing Voicemail'],
  ['compounding-cost', 'The Compounding Cost of Slow Response'],
  ['faq', 'Frequently Asked Questions'],
] as const;

export default function BlogMissedCalls({ onCtaClick }: Props) {
  return (
    <div className="min-h-screen bg-night-0 pt-20 pb-24">
      <SEOHead
        title="Why Businesses Lose Customers After a Missed Call | Glitchtune"
        description="Most businesses never realize how many opportunities disappear between 'we missed your call' and the customer moving on. Here's what's actually happening."
        canonical="https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls"
        page={{ mainEntity: { '@id': 'https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls#article' } }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://glitchtune.com/blog' },
            { '@type': 'ListItem', position: 3, name: 'Why Businesses Still Lose Customers After the First Missed Call', item: 'https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls' },
          ],
        }) }}
      />

      <article className="lf">
        {/* Back link */}
        <Link reloadDocument
          to="/"
          className="inline-flex items-center gap-2 text-ink-2 hover:text-white transition-colors text-sm mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        {/* Article header */}
        <header className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-amber text-xs font-medium uppercase tracking-wider">
              Operations
            </span>
            <span className="text-moon-dim text-xs">|</span>
            <time className="text-ink-3 text-xs" dateTime="2026-05-19">
              May 19, 2026
            </time>
            <span className="text-moon-dim text-xs">|</span>
            <span className="text-ink-3 text-xs">
              By <a className="underline underline-offset-2 hover:text-white" href="/about">Suriya</a>, founder
            </span>
          </div>

          <h1 data-tune="" data-intro=""
            className="text-white text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] mb-6"
            data-d=""
          >
            Why Businesses Still Lose Customers After the First Missed Call
          </h1>

          <p className="text-ink-2 text-lg md:text-xl leading-relaxed">
            Most businesses never realize how many opportunities disappear between "we missed your call" and the customer moving on.
          </p>
        </header>

        <LongformToc items={toc} label="In this article" />

        {/* Article body */}
        <div className="prose-custom lf__body">

          {/* Opening hook */}
          <section className="mb-16">
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Most businesses think missed calls are harmless.
            </p>
            <p className="text-[#eee] text-lg font-medium leading-[1.8] mb-6">
              They're not.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Customers no longer wait hours for callbacks. They contact the next business. Then the next one after that.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              The business that responds first usually controls the conversation.
            </p>
            <p className="text-ink-2 text-base leading-[1.8]">
              And most companies still rely on voicemail like it's 2016.
            </p>
          </section>

          {/* Section 1 */}
          <section className="mb-16">
            <h2
              id="immediate-responses"
              className="text-white text-2xl md:text-3xl mb-6"
              data-d=""
            >
              Customers Expect Immediate Responses Now
            </h2>

            <div className="flex items-start gap-4 bg-night-1 border border-line rounded-none p-5 mb-8">
              <Clock className="w-5 h-5 text-amber mt-0.5 shrink-0" />
              <p className="text-ink-2 text-sm leading-relaxed">
                On average, 28% of calls to businesses go unanswered, according to{' '}<a className="text-amber underline" href="https://www.callrail.com/blog/missed-calls-costing-your-business" rel="noopener">CallRail’s customer data</a>. Each one is a caller deciding whether to try again or try someone else.
              </p>
            </div>

            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              The economy has shifted. Uber trained everyone to expect instant confirmation. Amazon trained everyone to expect instant fulfillment. And now every prospect calling your business expects the same speed.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Attention spans haven't just shortened, they've become transactional. A caller who reaches voicemail doesn't leave a message. They open Google and call the next result.
            </p>
            <p className="text-ink-2 text-base leading-[1.8]">
              This isn't a marketing problem. It's an operational one. The businesses winning right now aren't spending more on ads. They're capturing more of the demand they already generated.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-16">
            <h2
              id="unseen-leads"
              className="text-white text-2xl md:text-3xl mb-6"
              data-d=""
            >
              Most Businesses Never See the Leads They Lose
            </h2>

            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              The dangerous part isn't the missed call.
            </p>
            <p className="text-[#eee] text-lg font-medium leading-[1.8] mb-6">
              It's the customer you never knew existed.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Most businesses only track the conversations they had. Not the opportunities that disappeared silently. After-hours calls. Dropped calls during peak volume. Inquiries that came in while your team was on another line.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Say a dental practice misses three calls a day, and one caller in three would have become a patient worth $2,000 over the years. That is one lost patient a working day, roughly $500,000 of lifetime value over a year of 250 working days. Your own figures will differ, so put them into the{' '}<a className="text-amber underline" href="/tools/missed-call-calculator">missed-call calculator</a>. A real estate agency missing 5 after-hours inquiries per week might be losing its highest-intent prospects, the ones searching at 9pm after work.
            </p>
            <p className="text-ink-2 text-base leading-[1.8]">
              You can't optimize what you can't see. And most call infrastructure is designed to handle the calls that connect, not account for the ones that don't.
            </p>
          </section>

          {/* Section 3, The pivot */}
          <section className="mb-16">
            <h2
              id="replacing-voicemail"
              className="text-white text-2xl md:text-3xl mb-6"
              data-d=""
            >
              Why AI Voice Agents Are Replacing Voicemail
            </h2>

            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Voicemail was built for a world where people were patient. That world doesn't exist anymore.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-6">
              <Link reloadDocument to="/ai-voice-agent-services" className="text-amber hover:text-[#ffd000] transition-colors underline underline-offset-4 decoration-amber/30">
                AI voice agents
              </Link> answer every call instantly, no hold music, no menu trees, no "leave a message after the tone." They qualify the caller, capture intent, book appointments, and route to the right team. All in the same conversation window where the customer's attention still exists.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Phone, label: 'Instant answering', desc: 'Every call picked up in under 1 second, 24/7/365' },
                { icon: TrendingUp, label: 'Lead qualification', desc: 'AI identifies high-intent callers and captures key details' },
                { icon: Clock, label: 'Automated booking', desc: 'Appointments scheduled in real-time without human handoff' },
                { icon: ArrowRight, label: 'Intelligent routing', desc: 'Complex calls transferred with full context to the right person' },
              ].map((item) => (
                <div key={item.label} className="bg-night-1 border border-line rounded-none p-4">
                  <item.icon className="w-4 h-4 text-amber mb-2" />
                  <p className="text-white text-sm font-medium mb-1">{item.label}</p>
                  <p className="text-ink-2 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              The shift isn't about technology preference. It's about operational reality. Businesses using{' '}
              <Link reloadDocument to="/ai-receptionist" className="text-amber hover:text-[#ffd000] transition-colors underline underline-offset-4 decoration-amber/30">
                AI receptionists
              </Link>{' '}
              report capturing 3-5x more after-hours leads than those relying on voicemail or answering services.
            </p>
            <p className="text-ink-2 text-base leading-[1.8]">
              And with{' '}
              <Link reloadDocument to="/conversational-ai-services" className="text-amber hover:text-[#ffd000] transition-colors underline underline-offset-4 decoration-amber/30">
                conversational AI
              </Link>{' '}
              handling outbound follow-ups automatically, even the leads you do miss on the first ring get re-engaged within minutes, not hours, not days.
            </p>
          </section>

          {/* Section 4, The cost of inaction */}
          <section className="mb-16">
            <h2
              id="compounding-cost"
              className="text-white text-2xl md:text-3xl mb-6"
              data-d=""
            >
              The Compounding Cost of Slow Response
            </h2>

            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              Every missed call doesn't just lose one customer. It loses the referrals that customer would have generated. The repeat purchases. The lifetime value.
            </p>
            <p className="text-ink-2 text-base leading-[1.8] mb-4">
              And it compounds. A business missing 10% of inbound calls isn't 10% less efficient. It's training its market to go elsewhere. Competitors who respond faster accumulate reviews, build reputation, and eventually dominate the local search results that send you calls in the first place.
            </p>
            <p className="text-ink-2 text-base leading-[1.8]">
              The gap between businesses that respond instantly and those that don't isn't closing. It's accelerating.
            </p>
          </section>

          {/* FAQ Section */}
          <section className="mb-16">
            <h2
              id="faq"
              className="text-white text-2xl md:text-3xl mb-8"
              data-d=""
            >
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'How many calls does the average business miss?',
                  a: 'Estimates vary widely. CallRail reports that on average 28% of calls to businesses go unanswered. The number that matters is yours: check your phone system’s missed-call log, especially after 5pm and in your busiest hours, when high-intent callers are searching.',
                },
                {
                  q: 'Can AI voice agents really replace human receptionists?',
                  a: 'For the first interaction, qualifying, booking and routing, an agent can handle most routine calls on its own. How many depends on your calls, and the transcripts from a free test show it. Complex situations get transferred with full context, so your team only handles conversations that genuinely need them.',
                },
                {
                  q: 'How quickly can an AI voice agent be deployed?',
                  a: 'Most agents are live in two to four weeks, and appointment booking alone can go live in under a week. The AI is trained on your specific workflows, brand voice, and booking systems, then tested with real scenarios before handling live calls.',
                },
                {
                  q: 'What happens if the AI can\'t handle a call?',
                  a: 'Intelligent escalation. The AI recognizes when a conversation exceeds its scope and transfers to a human with complete context, the caller never has to repeat themselves.',
                },
              ].map((faq) => (
                <div key={faq.q} className="border-b border-line pb-6">
                  <h3 className="text-white text-base font-medium mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-ink-2 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-night-1 border border-line rounded-none p-8 md:p-12 text-center">
            <p className="text-ink-2 text-sm uppercase tracking-wider mb-4">
              The businesses responding instantly are already pulling ahead.
            </p>
            <h2
              className="text-white text-2xl md:text-3xl mb-4"
              data-d=""
            >
              Experience how conversational AI handles customer calls in real time
            </h2>
            <p className="text-ink-2 text-sm mb-8 max-w-md mx-auto">
              Hear an AI voice agent qualify leads, book appointments, and handle objections, live.
            </p>
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 bg-amber hover:bg-[#ffd000] text-black font-semibold px-8 py-3.5 rounded-full transition-all hover:scale-105"
            >
              Experience The Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </div>

        {/* Schema.org Article markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              '@id': 'https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls#article',
              headline: 'Why Businesses Still Lose Customers After the First Missed Call',
              description: 'Most businesses never realize how many opportunities disappear between "we missed your call" and the customer moving on.',
              author: { '@type': 'Person', '@id': 'https://glitchtune.com/about#suriya', name: 'Suriya', jobTitle: 'Founder', url: 'https://glitchtune.com/about' },
              publisher: { '@type': 'Organization', '@id': 'https://glitchtune.com/#organization', name: 'Glitchtune', logo: { '@type': 'ImageObject', url: 'https://glitchtune.com/apple-touch-icon.png', width: 180, height: 180 } },
              datePublished: '2026-05-19',
              dateModified: '2026-12-04',
              inLanguage: 'en',
              mainEntityOfPage: { '@id': 'https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls#webpage' },
              image: 'https://glitchtune.com/og.png',
            }),
          }}
        />
      </article>
    </div>
  );
}
