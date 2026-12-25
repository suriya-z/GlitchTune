// What each replacement page says. Every figure about another company was read from that company's own website on
// the page's `checked` date and is linked to the page it came from. Before changing a `checked` date in
// alternativeLinks.ts, read the vendor's pages again and update every figure here. Nothing on these pages is a
// measured result, and each one says where the other service is the better choice.
import type { DocSection } from '../components/DocPage';
import { alternativeLinks, type AlternativeLink } from './alternativeLinks';

type Detail = {
  /** the page's h1 */
  title: string;
  seoTitle: string;
  description: string;
  /** YYYY-MM-DD */
  published: string;
  intro: string;
  sections: DocSection[];
};
export type Alternative = AlternativeLink & Detail;

const OURS = 'Glitchtune sells one of the two services on this page. Check each figure against the vendor’s own page before you decide: every one is linked.';

const detail: Record<string, Detail> = {
  'ruby-receptionists': {
    title: 'Ruby Receptionists alternative: pricing, and an AI option compared',
    seoTitle: 'Ruby Receptionists Alternative: Cost and AI Option',
    description:
      'Ruby’s published plans run from about $250 for 50 minutes to about $1,770 for 500. See a managed AI receptionist beside it, and when Ruby is the better choice.',
    published: '2026-12-20',
    intro:
      'Ruby puts a live person on every call and prices by the receptionist minute: about $250 for 50 minutes up to about $1,770 for 500, on its own pricing page. A managed AI receptionist from Glitchtune costs $297 a month for 1,000 minutes plus a one-time $997 setup. Which one fits depends on whether your calls need a person or a booking.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'Stay with Ruby if your callers need a person: upset clients, sensitive conversations, calls where judgement matters more than speed. Look at an AI receptionist if most of your calls are routine (bookings, hours, new job details) and the bill grows every time the phone gets busy, because Ruby charges by the minute and an AI plan includes far more minutes for less.',
          OURS,
        ],
      },
      {
        h: 'What Ruby is',
        p: [
          'Ruby is a live virtual receptionist service. Its own site says calls are answered by US-based people, not by an automated system, around the clock on every plan, with no extra charge for nights, weekends or holidays. Spanish call handling is included at no additional cost, though Ruby’s FAQ gives two different sets of hours for it, so confirm the hours you need. Ruby names integrations with Clio, MyCase, HubSpot, Salesforce, Calendly and Google Calendar, among others, and says a HIPAA-compliant service is available. Source: [Ruby’s live virtual receptionist page](https://www.ruby.com/solutions/live-virtual-receptionists/) and [FAQ](https://www.ruby.com/faqs/).',
        ],
      },
      {
        h: 'Ruby pricing, as published',
        table: {
          caption: 'Read from ruby.com on 20 December 2026. Ruby’s pricing page showed a slightly different price on a wide screen than on a narrow one, so both are given.',
          head: ['Plan', 'Monthly price', 'Works out per minute'],
          rows: [
            ['50 receptionist minutes', '$250 to $255', 'About $5.00 to $5.10'],
            ['100 minutes', '$395 to $405', 'About $3.95 to $4.05'],
            ['200 minutes', '$720 to $740', 'About $3.60 to $3.70'],
            ['500 minutes', '$1,725 to $1,770', 'About $3.45 to $3.54'],
          ],
        },
        list: [
          'Extra minutes are billed at an overage rate tied to your plan. Ruby does not publish the rate, so ask for it in writing.',
          'Minutes are billed in 60-second steps, rounded up, and hold time and after-call work count.',
          'Ruby’s pricing page says there are no setup or activation fees.',
          'The contract runs 30 days and renews automatically. Cancellation takes effect at the end of the billing period.',
          'First-time customers get a money-back guarantee if they cancel within 21 days or before using 500 minutes, whichever comes first.',
          'Card payments carry a 3% surcharge.',
        ],
        note: 'Sources: [Ruby plans and pricing](https://www.ruby.com/plans-and-pricing/), [Ruby FAQ](https://www.ruby.com/faqs/) and [Ruby terms](https://www.ruby.com/terms/).',
      },
      {
        h: 'When Ruby is the better choice',
        list: [
          'Your callers are often upset, in distress or elderly, and a patient person on the line is the service you are paying for.',
          'Nearly every call is an exception that cannot be written down as rules.',
          'You need Spanish call handling now. Glitchtune’s standard plans work in English, with other languages on the Custom plan.',
          'You handle patient information and need a provider that already offers a HIPAA-compliant service. With Glitchtune that is reviewed with you before launch, not assumed.',
          'You want a provider with a long record. Ruby says it has answered for more than 15,000 businesses over 20 years. Glitchtune is a small, founder-led company.',
          'You get few, short calls. At 50 minutes a month, Ruby’s entry plan costs less than any Glitchtune plan and needs no setup fee.',
        ],
      },
      {
        h: 'When a managed AI receptionist fits better',
        list: [
          'Most of your calls are routine: bookings, reschedules, hours, prices you have approved, new job details.',
          'Your bill climbs in busy months. A Starter plan includes 1,000 minutes for $297, where 500 minutes with Ruby costs about $1,725 to $1,770.',
          'You want the appointment written into your calendar during the call, with a text confirmation, and a transcript of every call.',
          'Several callers ring at once. An AI agent answers them together, so nobody waits for a free receptionist.',
          'You want one flat monthly price and a published overage rate ($0.42 a minute on Starter).',
        ],
      },
      {
        h: 'Side by side',
        table: {
          head: ['', 'Ruby', 'Glitchtune'],
          rows: [
            ['Who answers', 'A live person', 'An AI agent, with hand-off to your team under rules you set'],
            ['Entry price', '$250 to $255 a month for 50 minutes', '$297 a month for 1,000 minutes'],
            ['Setup fee', 'None, per its pricing page', '$997 once, paid after a free test agent'],
            ['Extra minutes', 'Overage rate not published', '$0.42 a minute on Starter'],
            ['Nights and weekends', 'Included', 'Included'],
            ['Books into your calendar', 'Names Calendly and Google Calendar integrations', 'Yes, during the call'],
            ['Languages', 'English and Spanish', 'English; others on the Custom plan'],
            ['Try before paying', '21-day money-back guarantee for first-time customers', 'A free test agent on your own calls for one week'],
            ['Who sets it up', 'Ruby’s team, with you', 'Glitchtune: call flows, connections, voice and test calls'],
          ],
        },
      },
      {
        h: 'A first year, added up',
        p: [
          'Take a business that uses about 200 receptionist minutes a month. Ruby’s 200-minute plan is $720 to $740 a month, which is $8,640 to $8,880 over twelve months before any overage. Glitchtune’s Starter plan is $297 a month plus $997 setup, which is $4,561 for the first year and $3,564 a year after that, with 1,000 minutes included each month.',
          'The two numbers do not buy the same thing. Ruby’s buys a person on every call. Glitchtune’s buys an AI agent that books and takes messages, and passes the calls you choose to your own team. If your calls need the person, the higher price is the right one to pay.',
        ],
      },
      {
        h: 'When Glitchtune is the wrong swap',
        p: [
          'If the reason you chose Ruby was the warmth of a person answering, an AI receptionist will not replace that, however natural the voice. If you need Spanish or a HIPAA-ready service today, or you would rather pay nothing up front, Ruby or another human service is the safer choice. Our comparison of an [AI receptionist and an answering service](/compare/ai-receptionist-vs-answering-service) lists the cases where a human service is the better fit.',
        ],
      },
      {
        h: 'How to compare them without risk',
        list: [
          'Pull three months of Ruby invoices and note the minutes used, the overage and the total.',
          'Listen to what your calls are: count how many were bookings or routine questions, and how many needed a person.',
          '[Talk to the Glitchtune demo agent](/demo) to judge the voice for yourself.',
          'Keep Ruby running and put a [free test agent](/free-test-agent) on your after-hours or overflow calls for a week, then read the transcripts.',
          'Decide with both in front of you. Plenty of businesses keep a human service for the calls that need one and use AI for the rest.',
        ],
      },
    ],
  },
  'smith-ai': {
    title: 'Smith.ai alternative: pricing, and a managed AI receptionist compared',
    seoTitle: 'Smith.ai Alternative: Pricing and Managed AI Option',
    description:
      'Smith.ai’s AI Receptionist runs from $50 for 25 calls to $500 for 300, and its human plans from $300 to $2,100. See a managed AI receptionist beside it.',
    published: '2026-12-20',
    intro:
      'Smith.ai sells an AI receptionist priced per call, from $50 a month for 25 calls to $500 for 300, and human receptionists from $300 a month for 30 calls to $2,100 for 300. Glitchtune’s managed AI receptionist is priced by the minute: $297 a month for 1,000 minutes plus a one-time $997 setup, with the setup done for you.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'Smith.ai is the better choice if you want live agents available, per-call billing or a very small plan. Glitchtune fits better if you take enough calls that per-call pricing adds up, and you want someone to build the agent around your business and keep it accurate, instead of configuring it yourself.',
          OURS,
        ],
      },
      {
        h: 'What Smith.ai is',
        p: [
          'Smith.ai sells three things: an AI Receptionist that answers first and can escalate to a live agent, Virtual Receptionists where a live North American agent answers, and a hybrid of the two sold by consultation. Calls are covered around the clock on its AI and human plans, in English and Spanish. It bills by the call, not the minute, and says spam is not charged on its human plans. Smith.ai’s own site says the service is not HIPAA compliant. Source: [Smith.ai AI Receptionist](https://smith.ai/ai-receptionist) and [Smith.ai Virtual Receptionists](https://smith.ai/receptionists).',
        ],
      },
      {
        h: 'Smith.ai pricing, as published',
        table: {
          caption: 'Read from smith.ai on 20 December 2026. All prices are per month.',
          head: ['Plan', 'Included calls', 'Monthly price', 'Each extra call'],
          rows: [
            ['AI Receptionist, Basic', '25', '$50', '$3.00'],
            ['AI Receptionist, Pro', '75', '$150', '$2.50'],
            ['AI Receptionist, Pro', '150', '$270', '$2.30'],
            ['AI Receptionist, Pro', '300', '$500', '$2.17'],
            ['Virtual Receptionists, Starter', '30', '$300', '$11.50'],
            ['Virtual Receptionists, Basic', '90', '$810', '$10.50'],
            ['Virtual Receptionists, Pro', '300', '$2,100', '$8.50'],
          ],
        },
        list: [
          'Plans are month to month. Smith.ai asks for 30 days’ notice to cancel.',
          'A 30-day money-back guarantee is advertised. Its terms and FAQ describe the conditions differently, so read them before relying on it.',
          'No setup fee is charged. On the AI plans, dedicated onboarding is included from $270 a month, and full-service setup is on Custom plans.',
          'On the human plans some features cost extra per call: $1.50 for appointment booking, $0.50 for text or Slack notifications and $0.25 for recording and transcription.',
          'A 10% discount is offered for a 12-month subscription on the human plans.',
        ],
        note: 'Sources: [Smith.ai AI Receptionist pricing](https://smith.ai/pricing/ai-receptionist), [Virtual Receptionist pricing](https://smith.ai/pricing/receptionists) and [terms](https://smith.ai/receptionists/terms).',
      },
      {
        h: 'When Smith.ai is the better choice',
        list: [
          'You want a live agent to be able to take over. Smith.ai has its own agents; Glitchtune hands calls to your team.',
          'You take very few calls. At 25 calls a month, $50 with Smith.ai is far below any Glitchtune plan, with no setup fee.',
          'You prefer to pay per call, so a long call costs the same as a short one.',
          'You need Spanish now. Glitchtune’s standard plans work in English, with other languages on the Custom plan.',
          'You run a law firm and want the legal intake integrations Smith.ai names, such as Clio, MyCase, Lawmatics and Filevine.',
          'You want a provider with a long record. Smith.ai says it has handled more than 25 million calls over 10 years. Glitchtune is a small, founder-led company.',
        ],
      },
      {
        h: 'When a managed AI receptionist fits better',
        list: [
          'You take a few hundred calls a month. Three hundred calls is $500 on Smith.ai’s AI plan and $2,100 on its human plan. On Glitchtune it is $297 if they fit in 1,000 minutes, which 300 calls averaging three minutes do.',
          'You do not want to build the call flows yourself. Setup, connections, voice and test calls are what Glitchtune’s setup fee pays for.',
          'You want booking, text confirmations and transcripts included in the plan, not added per call.',
          'You want the person who built your agent to be the one who fixes it. Ongoing tuning is part of every Glitchtune plan.',
          'You want to hear it on your own calls first. Glitchtune builds a free test agent before you pay anything.',
        ],
      },
      {
        h: 'Side by side',
        table: {
          head: ['', 'Smith.ai AI Receptionist', 'Smith.ai Virtual Receptionists', 'Glitchtune'],
          rows: [
            ['Who answers', 'AI, with escalation to live agents', 'A live agent', 'An AI agent, with hand-off to your team'],
            ['Billed by', 'The call', 'The call', 'The minute'],
            ['About 300 calls a month', '$500', '$2,100', '$297, if within 1,000 minutes'],
            ['Setup fee', 'None', 'None', '$997 once, after a free test agent'],
            ['Who builds it', 'You; dedicated onboarding from $270 a month, full-service setup on Custom', 'Smith.ai’s team, with you', 'Glitchtune'],
            ['Appointment booking', 'Check its plan page', '$1.50 a call', 'Included'],
            ['Languages', 'English and Spanish', 'English; Spanish line $1.00 a call', 'English; others on the Custom plan'],
            ['Try before paying', '30-day money-back guarantee, advertised on Basic', '30-day money-back guarantee', 'A free test agent for one week'],
          ],
        },
      },
      {
        h: 'A first year, added up',
        p: [
          'Take 300 calls a month at about three minutes each, which is 900 minutes. Smith.ai’s AI Receptionist at 300 calls is $500 a month, or $6,000 a year. Its human Pro plan is $2,100 a month, or $25,200 a year, before per-call add-ons. Glitchtune’s Starter plan is $297 a month plus $997 setup: $4,561 in the first year and $3,564 a year after that.',
          'At two minutes per call, 300 calls use 600 minutes and Starter still costs $4,561 in year one. At five minutes, 1,500 minutes adds $210 a month in overage. That brings Starter to $507 a month and $7,081 in year one. Check the cost of booking and staffed transfers on your Smith.ai quote. Glitchtune transfers to your own staff.',
        ],
      },
      {
        h: 'When Glitchtune is the wrong swap',
        p: [
          'If you need a live agent on the vendor’s side, per-call billing, Spanish today, or no upfront cost, stay with Smith.ai or choose another service. If your volume is low, a small Smith.ai plan or another self-serve app will cost less than a managed service. Our [AI receptionist cost guide](/ai-receptionist-cost) lists published prices for several of them.',
        ],
      },
      {
        h: 'How to compare them without risk',
        list: [
          'Pull three months of Smith.ai invoices and note calls, overage and add-on charges.',
          'Work out your average call length. It decides whether per-call or per-minute pricing is cheaper for you.',
          '[Talk to the Glitchtune demo agent](/demo) to judge the voice for yourself.',
          'Keep Smith.ai running and put a [free test agent](/free-test-agent) on your after-hours or overflow calls for a week, then read the transcripts.',
          'Check your notice period before you plan a switch date.',
        ],
      },
    ],
  },
};

export const alternatives: Alternative[] = alternativeLinks.map((l) => {
  if (!detail[l.slug]) throw new Error(`No content for alternative ${l.slug}`);
  return { ...l, ...detail[l.slug] };
});
