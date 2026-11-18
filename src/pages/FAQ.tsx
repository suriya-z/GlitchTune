import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, ChevronDown, Search } from 'lucide-react';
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
        answer: 'Glitchtune is an AI voice agent platform that builds human-like conversational agents for businesses. Our agents handle inbound and outbound calls with natural speech, understanding context and intent just like a trained human agent — but available 24/7 at a fraction of the cost.',
      },
      {
        question: 'How does Glitchtune\'s AI voice technology work?',
        answer: 'Our platform combines advanced speech recognition, natural language understanding, and neural text-to-speech to create voice agents that sound and respond like humans. The AI processes spoken language in real-time (under 340ms latency), understands caller intent through context, and generates natural responses. It integrates with your existing business systems to access information and take actions during calls.',
      },
      {
        question: 'What languages does Glitchtune support?',
        answer: 'Glitchtune supports 50+ languages and regional dialects including English, Spanish, Portuguese, French, German, Hindi, Mandarin, Japanese, Arabic, and many more. Our agents can handle multilingual conversations and automatically detect and switch languages mid-call when needed.',
      },
      {
        question: 'Is Glitchtune suitable for small businesses?',
        answer: 'Absolutely. Glitchtune scales from startups handling 50 calls per day to enterprises processing millions. Small businesses particularly benefit because they get enterprise-grade call handling without hiring a full reception or support team. Plans start with pay-per-minute pricing so you only pay for what you use.',
      },
    ],
  },
  {
    name: 'Pricing & Plans',
    faqs: [
      {
        question: 'How much does Glitchtune cost?',
        answer: 'Pricing is based on usage (minutes of conversation) and the features you need. We offer flexible plans starting from pay-as-you-go for small volumes to enterprise agreements for high-volume operations. Contact our team for a custom quote based on your call volume and requirements.',
      },
      {
        question: 'Is there a free trial available?',
        answer: 'Yes. We offer a free consultation where we build a proof-of-concept agent for your specific use case. You can test it with real calls and measure performance before committing. This lets you evaluate quality, latency, and accuracy with zero financial risk.',
      },
      {
        question: 'What\'s included in the setup?',
        answer: 'Every deployment includes custom agent design, integration with your existing systems (CRM, scheduling tools, databases), voice customization, testing and QA, and dedicated onboarding support. There are no hidden fees — setup, training, and ongoing optimization are included in your plan.',
      },
    ],
  },
  {
    name: 'Technology & Performance',
    faqs: [
      {
        question: 'What is the response latency?',
        answer: 'Glitchtune agents respond in under 340 milliseconds — faster than most human agents. This near-instant response time creates natural conversational flow without awkward pauses, making callers feel like they\'re speaking with a real person.',
      },
      {
        question: 'Can the AI handle complex conversations?',
        answer: 'Yes. Our agents maintain full conversation context, handle interruptions naturally, manage multi-turn dialogues, ask clarifying questions, and navigate branching logic. They can process complex requests like modifying orders with multiple changes, handling multi-party scheduling, or troubleshooting technical issues step by step.',
      },
      {
        question: 'What happens if the AI can\'t handle a call?',
        answer: 'Our platform includes intelligent escalation. If the agent encounters a situation beyond its capabilities (detected through confidence scoring and intent analysis), it seamlessly transfers the call to a human agent with full context of the conversation so far. You define the escalation rules and thresholds.',
      },
      {
        question: 'How accurate is the speech recognition?',
        answer: 'Our speech recognition achieves 95%+ accuracy across standard accents and environments. It handles background noise, accents, and speech variations through continuous model adaptation. For industry-specific terminology, we fine-tune recognition models on your domain vocabulary.',
      },
    ],
  },
  {
    name: 'Integration & Setup',
    faqs: [
      {
        question: 'How long does deployment take?',
        answer: 'A standard deployment takes 2-4 weeks from kickoff to live calls. This includes agent design, system integration, voice customization, testing, and gradual rollout. Simple use cases (like appointment booking) can go live in under a week. Complex multi-system integrations may take 4-6 weeks.',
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
        answer: 'Yes. We use enterprise-grade encryption (AES-256 at rest, TLS 1.3 in transit), SOC 2 Type II compliant infrastructure, and strict access controls. Call recordings and transcripts are stored in isolated environments with configurable retention policies. We never use your data to train models for other customers.',
      },
      {
        question: 'Is Glitchtune HIPAA compliant?',
        answer: 'Yes. For healthcare clients, we offer HIPAA-compliant deployments with signed BAAs, encrypted PHI handling, audit logging, and access controls that meet all regulatory requirements. Our healthcare agents are designed specifically to handle sensitive patient information appropriately.',
      },
      {
        question: 'Does Glitchtune comply with GDPR?',
        answer: 'Yes. We are fully GDPR compliant with data processing agreements, right-to-erasure support, data portability, and transparent data handling practices. European customer data can be stored in EU data centers upon request.',
      },
    ],
  },
  {
    name: 'Use Cases',
    faqs: [
      {
        question: 'What industries does Glitchtune serve?',
        answer: 'Glitchtune serves 12+ industries including healthcare (patient scheduling, triage), e-commerce (order management, returns), real estate (lead qualification, showings), financial services (account inquiries, fraud alerts), hospitality (reservations, concierge), legal (intake, scheduling), and more.',
      },
      {
        question: 'Can Glitchtune make outbound calls?',
        answer: 'Yes. Our agents handle both inbound and outbound calls. Outbound use cases include appointment reminders, payment collection, lead follow-ups, survey calls, and proactive customer outreach. Outbound campaigns can be triggered by events, scheduled, or initiated via API.',
      },
      {
        question: 'Can Glitchtune handle appointment scheduling?',
        answer: 'Appointment scheduling is one of our most popular use cases. The AI checks real-time availability, books appointments, sends confirmations, handles rescheduling and cancellations, and sends automated reminders — all through natural voice conversation integrated with your calendar system.',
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
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' },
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
    <div className="pt-12 min-h-screen bg-[#0d0d0d]">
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

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white hover:text-[#ffb800] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Glitchtune</span>
          </Link>
          <button
            onClick={onCtaClick}
            className="flex items-center gap-2 bg-[#ffb800] text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#e5a600] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Phone size={14} />
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative pt-24 pb-12 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#ffb800]/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-[#ffb800] mb-6 font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
            FAQ
          </span>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
            AI Voice Agent FAQ
          </h1>
          <p className="text-[#999] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Everything you need to know about Glitchtune's AI voice agents, pricing, integration, and more.
          </p>
        </div>
      </header>

      {/* Search & Filters */}
      <div className="max-w-4xl mx-auto px-6 mb-12">
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666]" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#111] border border-[#222] rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-[#555] focus:outline-none focus:border-[#ffb800]/50 transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...faqData.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                activeCategory === cat
                  ? 'bg-[#ffb800] text-black font-semibold'
                  : 'bg-[#111] border border-[#222] text-[#999] hover:text-white hover:border-[#444]'
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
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
            <p className="text-[#666] text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>No results found for "{searchQuery}"</p>
          </div>
        )}
        {filteredData.map((category) => (
          <div key={category.name} className="mb-12">
            <h2 className="text-white text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
              {category.name}
            </h2>
            <div className="space-y-3">
              {category.faqs.map((faq, idx) => {
                const id = `${category.name}-${idx}`;
                const isOpen = openIndex === id;
                return (
                  <div
                    key={id}
                    className={`border rounded-xl overflow-hidden transition-all ${
                      isOpen ? 'border-[#ffb800]/30 bg-[#111]' : 'border-[#1a1a1a] bg-[#0a0a0a]'
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(id)}
                      className="w-full flex items-center justify-between p-5 text-left"
                    >
                      <span className="text-white text-base pr-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-[#ffb800] flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="px-5 pb-5 text-[#bbb] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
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
        <div className="mt-16 text-center bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-10">
          <h2 className="text-white text-2xl md:text-3xl mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
            Still have questions?
          </h2>
          <p className="text-[#999] mb-8 max-w-md mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Our team is ready to help you understand how Glitchtune can transform your voice operations.
          </p>
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 bg-[#ffb800] text-black px-8 py-3.5 rounded-full font-semibold hover:bg-[#e5a600] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Phone size={16} />
            Talk to Us
          </button>
        </div>
      </div>
    </div>
  );
}
