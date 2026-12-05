import { useState, useEffect } from 'react';
import { Phone, ChevronDown, Search } from 'lucide-react';
import SEOHead from '../components/SEOHead';

interface Props {
  onCtaClick: () => void;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  name: string;
  faqs: FAQItem[];
}

const faqData: FAQCategory[] = [
  {
    name: 'General',
    faqs: [
      {
        question: 'What is Glitchtune?',
        answer: "Glitchtune is a done-for-you AI voice agent service. We build, connect and run AI voice agents that answer a business's inbound calls and make its outbound calls: booking appointments, qualifying and following up on leads, sending reminders and handling routine support, then handing harder calls to a person. Plans start at $297 a month plus a one-time $997 setup.",
      },
      {
        question: 'How does Glitchtune\'s AI voice technology work?',
        answer: 'Our platform combines advanced speech recognition, natural language understanding, and neural text-to-speech to create voice agents that sound and respond like humans. The AI processes spoken language as the caller speaks, understands caller intent through context, and generates natural responses. It integrates with your existing business systems to access information and take actions during calls.',
      },
      {
        question: 'What languages does Glitchtune support?',
        answer: 'Every plan works in English. Additional languages, including switching language mid-call, are available on the Custom plan. Tell us which languages your callers speak and we will confirm what we can support before you commit.',
      },
      {
        question: 'Is Glitchtune suitable for small businesses?',
        answer: 'Yes. The Starter plan is built for solo operators and clinics: one inbound agent with calendar booking and 1,000 minutes a month.',
      },
    ],
  },
  {
    name: 'Pricing & Plans',
    faqs: [
      {
        question: 'How much does Glitchtune cost?',
        answer: 'Plans start at $297 a month with 1,000 minutes included, plus a one-time setup from $997. Every price is on the pricing page.',
      },
      {
        question: 'Is there a free trial available?',
        answer: 'Yes. After a free consultation we build a test agent for your use case and run it on your after-hours or overflow calls for one week. You keep your number, we share every transcript, and if you decide not to go ahead you owe nothing. Our guide on how to test an AI receptionist before you pay sets out the full test.',
      },
      {
        question: 'What\'s included in the setup?',
        answer: 'The one-time setup fee covers agent design, integration with your systems, voice setup, testing and onboarding. Ongoing tuning is part of your monthly plan.',
      },
    ],
  },
  {
    name: 'Technology & Performance',
    faqs: [
      {
        question: 'What is the response latency?',
        answer: 'Speech recognition, reasoning and the voice run as one streaming pipeline, so the agent replies in the rhythm of a normal conversation rather than after a long pause. You can hear it for yourself: call the demo line or play the voices on the homepage before you talk to us.',
      },
      {
        question: 'Can the AI handle complex conversations?',
        answer: 'Yes. Our agents maintain full conversation context, handle interruptions naturally, manage multi-turn dialogues, ask clarifying questions, and navigate branching logic. They can process complex requests like modifying orders with multiple changes, handling multi-party scheduling, or troubleshooting technical issues step by step.',
      },
      {
        question: 'What happens if the AI can\'t handle a call?',
        answer: 'Our platform includes intelligent escalation. If the agent encounters a situation beyond its capabilities (detected through confidence scoring and intent analysis), it transfers the call to a human agent with full context of the conversation so far. You define the escalation rules and thresholds.',
      },
      {
        question: 'How accurate is the speech recognition?',
        answer: 'Speech recognition handles background noise, accents and natural speech, and every call is transcribed so you can check exactly what was said. For industry-specific terms, we tune recognition on your vocabulary. We test the agent on calls like yours before it goes live, so you can judge the accuracy yourself.',
      },
    ],
  },
  {
    name: 'Integration & Setup',
    faqs: [
      {
        question: 'How long does deployment take?',
        answer: 'A standard deployment takes 2-4 weeks from kickoff to live calls. This includes agent design, system integration, voice customization, testing, and gradual rollout. Simple use cases (like appointment booking) can go live in under a week. Complex multi-system integrations sit at the longer end of that range, and we confirm the timeline during discovery.',
      },
      {
        question: 'What systems does Glitchtune integrate with?',
        answer: 'Glitchtune integrates with CRMs (Salesforce, HubSpot, Zoho), scheduling tools (Calendly, Acuity), helpdesks (Zendesk, Freshdesk), telephony (Twilio, Vonage, SIP), EHR systems, payment processors, and custom APIs. If your system has an API, we can connect to it.',
      },
      {
        question: 'Can I use my existing phone numbers?',
        answer: 'Yes. Glitchtune works with your existing phone numbers and telephony infrastructure. We support number porting, SIP trunking, and direct integration with major carriers. No need to change your published business numbers.',
      },
      {
        question: 'Do I need technical expertise to manage the agent?',
        answer: 'No. Our platform includes a no-code dashboard where you can update scripts, modify business hours, view analytics, and adjust settings without any programming knowledge. For advanced customization, we provide API access and dedicated support.',
      },
    ],
  },
  {
    name: 'Security & Compliance',
    faqs: [
      {
        question: 'Is my data secure with Glitchtune?',
        answer: 'Yes. Data is encrypted at rest and in transit, and access is strictly controlled. Call recordings and transcripts are stored in isolated environments with configurable retention policies. We never use your data to train models for other customers, and we can share our security documentation on request.',
      },
      {
        question: 'Is Glitchtune HIPAA compliant?',
        answer: 'HIPAA compliance depends on how a deployment is set up and on the agreements in place. For healthcare clients we review your requirements before anything goes live, including whether you need a Business Associate Agreement. Patient information is encrypted at rest and in transit, and clinical questions go to your staff.',
      },
      {
        question: 'Does Glitchtune comply with GDPR?',
        answer: 'If you serve callers in the EU or UK, tell us during discovery. Before launch we walk through where call data is stored, how long it is kept and how it is deleted on request, and agree data processing terms with you.',
      },
    ],
  },
  {
    name: 'Use Cases',
    faqs: [
      {
        question: 'What industries does Glitchtune serve?',
        answer: 'Glitchtune works with 13 industries, including healthcare (patient scheduling, triage), e-commerce (order management, returns), real estate (lead qualification, showings), financial services (account inquiries, fraud alerts), hospitality (reservations, concierge), legal (intake, scheduling), and more.',
      },
      {
        question: 'Can Glitchtune make outbound calls?',
        answer: 'Yes. Our agents handle both inbound and outbound calls. Outbound use cases include appointment reminders, payment collection, lead follow-ups, survey calls, and proactive customer outreach. Outbound campaigns can be triggered by events, scheduled, or initiated via API.',
      },
      {
        question: 'Can Glitchtune handle appointment scheduling?',
        answer: 'Appointment scheduling is one of our most popular use cases. The AI checks real-time availability, books appointments, sends confirmations, handles rescheduling and cancellations, and sends automated reminders, all through natural voice conversation integrated with your calendar system.',
      },
    ],
  },
];

export default function FAQ({ onCtaClick }: Props) {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredData = faqData
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => {
      if (activeCategory === 'All') return category.faqs.length > 0;
      return category.name === activeCategory && category.faqs.length > 0;
    });

  const toggleFaq = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://glitchtune.com/faq' },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.flatMap((category) =>
      category.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      }))
    ),
  };

  return (
    <div className="pt-12 min-h-screen bg-night-0">
      <SEOHead
        title="AI Voice Agent FAQ | Glitchtune"
        description="Pricing, setup time, integrations, compliance, and what happens when the AI gets stuck. Straight answers, no fluff."
        canonical="https://glitchtune.com/faq"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />


      {/* Hero */}
      <header className="relative pt-24 pb-12 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-amber mb-6 font-semibold">
            FAQ
          </span>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" data-d="">
            AI Voice Agent FAQ
          </h1>
          <p className="text-ink-2 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about Glitchtune's AI voice agents, pricing, integration, and more.
          </p>
        </div>
      </header>

      {/* Search & Filters */}
      <div className="max-w-4xl mx-auto px-6 mb-12">
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-night-1 border border-line rounded-none pl-12 pr-4 py-3.5 text-white placeholder-ink-3 focus:outline-none focus:border-amber/50 transition-colors"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...faqData.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 min-h-11 rounded-none text-sm transition-all ${
                activeCategory === cat
                  ? 'bg-amber text-black font-semibold'
                  : 'bg-night-1 border border-line text-ink-2 hover:text-white hover:border-line-2'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <p className="text-ink-3 text-lg">No results found for "{searchQuery}"</p>
          </div>
        )}
        {filteredData.map((category) => (
          <div key={category.name} className="mb-12">
            <h2 className="text-white text-2xl mb-6" data-d="">
              {category.name}
            </h2>
            <div className="space-y-3">
              {category.faqs.map((faq, idx) => {
                const id = `${category.name}-${idx}`;
                const answerId = `faq-${category.name.replace(/W+/g, '-').toLowerCase()}-${idx}`;
                const isOpen = openIndex === id;
                return (
                  <div
                    key={id}
                    className={`border rounded-none overflow-hidden transition-all ${
                      isOpen ? 'border-amber/30 bg-night-1' : 'border-line bg-night-1'
                    }`}
                  >
                    <h3 className="text-base font-normal">
                    <button
                      onClick={() => toggleFaq(id)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="w-full flex items-center justify-between p-5 text-left"
                    >
                      <span className="text-white text-base pr-4">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-amber flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    </h3>
                    <div
                      id={answerId}
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="px-5 pb-5 text-ink-2 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-night-1 to-night-1 border border-line rounded-none p-10">
          <h2 className="text-white text-2xl md:text-3xl mb-4" data-d="">
            Still have questions?
          </h2>
          <p className="text-ink-2 mb-8 max-w-md mx-auto">
            Our team is ready to help you understand how Glitchtune can transform your voice operations.
          </p>
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 bg-amber text-black px-8 py-3.5 rounded-full font-semibold hover:bg-amber-hot transition-colors"
          >
            <Phone size={16} />
            Talk to Us
          </button>
        </div>
      </div>
    </div>
  );
}
