import { Phone, Calendar, Clock, MessageSquare, UserCheck, Building } from 'lucide-react';
import ServicePageLayout from '../components/service/ServicePageLayout';

interface Props {
  onCtaClick: () => void;
}

// The managed-service page: for an owner who wants an AI receptionist set up and kept working for them.
// Every capability and price here is already stated on /pricing, /faq or /about: change them together.
const handles = [
  { icon: Phone, title: 'Answering and routing', desc: 'Picks up on the first ring, works out what the caller needs and either handles it or puts the call through to the right person.' },
  { icon: Calendar, title: 'Appointment booking', desc: 'Checks your calendar during the call, books, moves and cancels appointments, and sends the caller a confirmation. Works with Google Calendar, Calendly and Acuity.' },
  { icon: MessageSquare, title: 'Messages you can read', desc: 'When nobody is free, it takes the caller’s name, number, reason and urgency and sends them to you by email, text or Slack, with the transcript.' },
  { icon: Clock, title: 'After-hours and overflow', desc: 'Nights, weekends, holidays and the calls that arrive while your line is busy. It can take every call or only the hours you choose.' },
  { icon: Building, title: 'Front desk questions', desc: 'Hours, location, services, parking and the prices you approve, answered from the information you give us.' },
  { icon: UserCheck, title: 'A person when it matters', desc: 'You define what counts as urgent or sensitive. Those calls are transferred to your team with the conversation so far.' },
];

const compare: [string, string, string, string][] = [
  ['Who sets it up', 'We do: call flows, wording, voice and connections', 'You do, from a dashboard', 'The service, from the script you write'],
  ['Who fixes it when a call goes wrong', 'We do. Ongoing tuning is part of the monthly plan', 'You do', 'You update the script and brief the service'],
  ['Books into your calendar during the call', 'Yes', 'Depends on the app and how you set it up', 'Some do; many take a message'],
  ['Who answers', 'An AI agent, with hand-off to your team', 'An AI agent', 'A person'],
  ['Price', '$297 a month plus $997 one-time setup', 'A lower monthly fee, usually no setup fee', 'Usually per minute or per call'],
  ['Test before paying', 'A free test agent on your own calls for a week', 'Often a free trial', 'Varies'],
];

const questions = [
  { q: 'Does it book the appointment, or only take a message?', a: 'It books. The agent checks your calendar during the call, takes the slot and sends the confirmation. Where it cannot write to a system directly, it sends the request to your team to confirm, and tells the caller so.' },
  { q: 'Who fixes it when it gets a call wrong?', a: 'We review transcripts with you and adjust the rules as part of your monthly plan. For example, if the agent offers a Friday visit after your closing time, ask us to update the hours, then repeat that call to check the fix.' },
  { q: 'Will callers know it is an AI?', a: 'Some will and some will not, so we recommend the agent says it is an AI assistant at the start of the call and offers a way to reach a person. You can talk to it yourself on the demo page before you speak to us.' },
  { q: 'Can an AI receptionist use my existing phone number?', a: 'Yes. Ask your carrier about conditional forwarding for busy or unanswered calls. Save the current settings, dial from another phone and test both routes. Restore the original settings and call again to check the rollback.' },
  { q: 'How long does setup take?', a: 'Setup is planned to take two to four weeks from kickoff. Appointment booking alone can go live in under a week.' },
  { q: 'What are the contract terms?', a: 'Prices are published on the pricing page. The term, billing and cancellation terms are in the written service agreement, which you read before you sign anything. You test a free agent first, and booking a consultation puts you under no obligation.' },
  { q: 'What happens in a real emergency?', a: 'You define the emergencies. The agent recognises them from the questions you write, and connects the caller to your on-call person or reads the instructions you approved.' },
];

export default function AIReceptionist({ onCtaClick }: Props) {
  return (
    <ServicePageLayout
      title="AI receptionist service, set up and managed for you"
      seoTitle="Managed AI Receptionist Service for Business"
      definition="A managed AI receptionist answers your business phone, books appointments and sends urgent calls to your team. Glitchtune builds the call flow, connects your line and calendar, tests the handoff with you and keeps the agent up to date when your hours, prices or services change."
      subtitle="For owners who want the phone answered and the appointment booked, without building or maintaining anything. You test a free agent on your own calls before you pay."
      metaDescription="Keep your number and test a done-for-you AI receptionist on real calls for a week. We handle setup and tuning. Plans start at $297 a month plus $997 setup."
      heroKeyword="AI Receptionist Service"
      onCtaClick={onCtaClick}
    >
      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Who this service is for
        </h2>
        <div className="text-ink-2 text-base leading-relaxed space-y-4">
          <p>
            A done-for-you AI receptionist suits a busy office that needs appointments booked during the call. Keep your staff on the line and use <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/use-cases/overflow-call-answering">overflow answering</a> when everyone is busy. For nights and weekends, choose <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/use-cases/after-hours">after-hours coverage</a>.
          </p>
          <p>
            If you want to build and tune an agent yourself, a self-serve app costs less each month, and our <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/compare/build-vs-buy-ai-receptionist">build or buy comparison</a> shows the numbers. If nearly every call you get needs human judgement, a <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/compare/ai-receptionist-vs-answering-service">human answering service</a> is the better fit. This service is for the business in between: plenty of routine calls, a calendar to book into, and nobody with spare hours to run the phone system.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What your AI receptionist handles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {handles.map((item) => (
            <div key={item.title} className="bg-night-1 border border-line rounded-none p-6 hover:border-amber/30 transition-colors">
              <item.icon size={24} className="text-amber mb-4" aria-hidden="true" />
              <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          What &ldquo;managed&rdquo; means
        </h2>
        <p className="text-ink-2 text-base leading-relaxed mb-8">
          You choose who takes urgent calls. We build the agent, connect your line and review test calls with you before you pay.
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line mb-8">
          {[
            ['Call mapping', 'Your call types, questions, answers and hand-off rules, written down with you.'],
            ['Connections', 'Phone and calendar on Starter. CRM sync from Growth.'],
            ['Voice and wording', 'A voice and greeting that fit your business.'],
            ['Test calls', 'Real test calls, awkward ones included, before a customer hears it.'],
            ['Running it', 'Transcripts read with you, mistakes fixed, changes made when your hours or prices change.'],
          ].map(([title, text], i) => (
            <li key={title} className="bg-night-1 p-5">
              <span className="text-amber text-xs font-semibold tabular-nums" aria-hidden="true">{`0${i + 1}`}</span>
              <h3 className="text-white text-base font-semibold mt-3 mb-2">{title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
        <p className="text-ink-2 text-base leading-relaxed">
          The first four steps are the one-time setup. The fifth is what the monthly plan pays for, along with your included minutes and hosting. The full process, step by step, is on <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/how-it-works">how an agent goes live</a>.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-6" data-d="">
          Managed service, self-serve app or answering service
        </h2>
        <div className="overflow-x-auto border border-line" tabIndex={0} role="region" aria-label="Three ways to get the phone answered, compared">
          <table className="w-full text-left text-sm min-w-[640px]">
            <thead className="bg-night-1">
              <tr>
                <th scope="col" className="p-3 text-ink-3 font-medium"></th>
                <th scope="col" className="p-3 text-amber font-semibold">Glitchtune managed service</th>
                <th scope="col" className="p-3 text-white font-semibold">Self-serve AI app</th>
                <th scope="col" className="p-3 text-white font-semibold">Human answering service</th>
              </tr>
            </thead>
            <tbody>
              {compare.map(([row, us, app, human]) => (
                <tr key={row} className="border-t border-line">
                  <th scope="row" className="p-3 text-white font-medium align-top">{row}</th>
                  <td className="p-3 text-ink-2 align-top">{us}</td>
                  <td className="p-3 text-ink-2 align-top">{app}</td>
                  <td className="p-3 text-ink-2 align-top">{human}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ink-3 text-sm mt-3">
          The other two columns describe the category, not one vendor. Dated prices for named services are in our <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/ai-receptionist-cost">AI receptionist cost guide</a>.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-10" data-d="">
          What it costs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { metric: '$297', label: 'A month', desc: 'Starter plan: 1,000 minutes, hosting and ongoing tuning. Extra minutes are $0.42 each.' },
            { metric: '$997', label: 'One-time setup', desc: 'Paid once, only after you have tested a free agent on real calls and decided to go ahead.' },
            { metric: '$4,561', label: 'First year, Starter', desc: 'Twelve months at $297 plus the $997 setup, if you stay within the included minutes.' },
          ].map((item) => (
            <div key={item.label} className="bg-night-1 border border-line rounded-none p-6 text-center">
              <span className="text-amber text-4xl font-black block mb-2">{item.metric}</span>
              <span className="text-white text-sm font-semibold block mb-2">{item.label}</span>
              <span className="text-ink-2 text-xs leading-relaxed">{item.desc}</span>
            </div>
          ))}
        </div>
        <p className="text-ink-2 text-base leading-relaxed mt-8">
          Every plan and per-minute rate is on the <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/pricing">pricing page</a>. To see what your unanswered calls are worth against that, use the <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/tools/missed-call-calculator">missed call calculator</a>.
        </p>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-3" data-d="">
          How a call sounds
        </h2>
        <p className="text-ink-3 text-sm mb-6">Scripted example, not a recording of a real call. To hear the voice, <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/demo">talk to the demo agent</a>.</p>
        <div className="bg-night-1 border border-line rounded-none p-6 md:p-8 space-y-4">
          {[
            { role: 'AI', text: 'Good morning, Westside Dental. How can I help you today?' },
            { role: 'Caller', text: 'Hi, I need to schedule a cleaning. Preferably sometime next week.' },
            { role: 'AI', text: 'I can help with that. I have Tuesday at 10 AM or Thursday at 2 PM. Does either work for you?' },
            { role: 'Caller', text: 'Thursday afternoon is perfect.' },
            { role: 'AI', text: 'You are booked for Thursday at 2 PM with Dr. Martinez. A confirmation text is on its way. Is there anything else I can help with?' },
          ].map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'Caller' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-none text-sm ${
                msg.role === 'AI'
                  ? 'bg-night-2 text-ink-2 rounded-bl-sm'
                  : 'bg-amber/10 text-ink border border-amber/20 rounded-br-sm'
              }`}>
                <span className={`text-[10px] font-medium block mb-1 uppercase tracking-wider ${msg.role === 'AI' ? 'text-amber' : 'text-ink-2'}`}>
                  {msg.role === 'AI' ? 'AI Receptionist' : 'Caller'}
                </span>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-8" data-d="">
          Questions owners ask before they sign
        </h2>
        <div className="space-y-6">
          {questions.map((item) => (
            <div key={item.q} className="border-b border-line pb-5">
              <h3 className="text-white text-base font-semibold mb-2">{item.q}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </ServicePageLayout>
  );
}
