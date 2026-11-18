import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Phone, CheckCircle, Mail } from 'lucide-react';
import SEOHead from '../SEOHead';

const SERVICE_PAGES = [
  { path: '/ai-voice-agent-services', label: 'AI Voice Agent Services' },
  { path: '/ai-phone-agent', label: 'AI Phone Agent' },
  { path: '/ai-receptionist', label: 'AI Receptionist' },
  { path: '/ai-call-automation', label: 'AI Call Automation' },
  { path: '/conversational-ai-services', label: 'Conversational AI' },
];

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  metaDescription: string;
  heroKeyword: string;
  children: React.ReactNode;
  onCtaClick: () => void;
}

export default function ServicePageLayout({
  title,
  subtitle,
  metaDescription,
  heroKeyword,
  children,
  onCtaClick,
}: ServicePageLayoutProps) {
  const location = useLocation();
  const canonicalUrl = `https://glitchtune.com${location.pathname}`;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description: metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'Glitchtune',
      url: 'https://glitchtune.com',
    },
    url: canonicalUrl,
    serviceType: heroKeyword,
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Australia' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' },
      { '@type': 'ListItem', position: 2, name: heroKeyword, item: canonicalUrl },
    ],
  };

  const relatedPages = SERVICE_PAGES.filter((p) => p.path !== location.pathname);

  return (
    <div className="pt-12">
      <SEOHead
        title={`${title} | Glitchtune`}
        description={metaDescription}
        canonical={canonicalUrl}
        ogTitle={title}
        ogDescription={metaDescription}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Nav bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white hover:text-[#ffb800] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Glitchtune</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/ai-voice-agent-services" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Services</Link>
            <Link to="/ai-phone-agent" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Phone Agent</Link>
            <Link to="/ai-receptionist" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Receptionist</Link>
            <Link to="/ai-call-automation" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Automation</Link>
            <Link to="/conversational-ai-services" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Conversational AI</Link>
            <Link to="/pricing" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Pricing</Link>
          </div>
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
      <header className="relative pt-24 pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#ffb800]/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-[#ffb800] mb-6 font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
            {heroKeyword}
          </span>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            {title}
          </h1>
          <p className="text-[#999] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onCtaClick}
              className="inline-flex items-center justify-center gap-2 bg-[#ffb800] text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-[#e5a600] transition-all hover:shadow-[0_0_30px_rgba(255,184,0,0.2)]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Book a Free Consultation
              <ArrowRight size={16} />
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 border border-[#333] text-white px-8 py-4 rounded-full text-base font-medium hover:border-[#ffb800] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Try Live Demo
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 md:px-12 pb-20">
        {children}

        {/* Internal cross-links */}
        <section className="mt-20 pt-12 border-t border-[#1a1a1a]">
          <h2
            className="text-white text-2xl md:text-3xl mb-8"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            Explore related solutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className="group flex items-center justify-between bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-6 py-4 hover:border-[#ffb800]/30 transition-colors"
              >
                <span className="text-[#ccc] group-hover:text-white transition-colors text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {page.label}
                </span>
                <ArrowRight size={14} className="text-[#555] group-hover:text-[#ffb800] transition-colors" />
              </Link>
            ))}
            <Link
              to="/compare/ai-voice-agents-vs-call-centers"
              className="group flex items-center justify-between bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-6 py-4 hover:border-[#ffb800]/30 transition-colors"
            >
              <span className="text-[#ccc] group-hover:text-white transition-colors text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                AI Voice Agents vs Call Centers
              </span>
              <ArrowRight size={14} className="text-[#555] group-hover:text-[#ffb800] transition-colors" />
            </Link>
            <Link
              to="/compare/ai-receptionist-vs-answering-service"
              className="group flex items-center justify-between bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-6 py-4 hover:border-[#ffb800]/30 transition-colors"
            >
              <span className="text-[#ccc] group-hover:text-white transition-colors text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                AI Receptionist vs Answering Service
              </span>
              <ArrowRight size={14} className="text-[#555] group-hover:text-[#ffb800] transition-colors" />
            </Link>
          </div>
        </section>
      </main>

      {/* CTA Banner */}
      <section className="bg-[#060606] border-t border-[#1a1a1a] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-white text-3xl md:text-4xl mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            Ready to transform your voice operations?
          </h2>
          <p className="text-[#999] text-lg mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            Join hundreds of businesses already using Glitchtune to handle calls with human-like AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 bg-[#ffb800] text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-[#e5a600] transition-all"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Schedule Your Free Call
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="flex flex-wrap gap-6 justify-center text-[#666] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
            <span className="flex items-center gap-2"><CheckCircle size={14} className="text-[#ffb800]" /> No contracts</span>
            <span className="flex items-center gap-2"><CheckCircle size={14} className="text-[#ffb800]" /> Live in 7 days</span>
            <span className="flex items-center gap-2"><CheckCircle size={14} className="text-[#ffb800]" /> 340ms latency</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060606] border-t border-[#111] py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <span className="text-[#666] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Glitchtune</span>
            <div className="flex gap-6 flex-wrap justify-center">
              <Link to="/" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Home</Link>
              <Link to="/ai-voice-agent-services" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Services</Link>
              <Link to="/ai-phone-agent" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Phone Agent</Link>
              <Link to="/ai-receptionist" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Receptionist</Link>
              <Link to="/ai-call-automation" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Automation</Link>
              <Link to="/conversational-ai-services" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Conversational AI</Link>
              <Link to="/faq" className="text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>FAQ</Link>
            </div>
          </div>
          <div className="border-t border-[#151515] pt-5 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:+12059641201" className="flex items-center gap-2 text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
              <Phone size={13} className="text-[#ffb800]" />
              +1 (205) 964-1201
            </a>
            <a href="mailto:303suriya@gmail.com" className="flex items-center gap-2 text-[#888] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
              <Mail size={13} className="text-[#ffb800]" />
              303suriya@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
