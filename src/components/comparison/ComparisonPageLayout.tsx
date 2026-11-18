import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, CheckCircle, X, Minus } from 'lucide-react';
import SEOHead from '../SEOHead';

interface Feature {
  name: string;
  glitchtune: 'yes' | 'no' | 'partial' | string;
  competitor: 'yes' | 'no' | 'partial' | string;
}

interface ComparisonPageLayoutProps {
  title: string;
  subtitle: string;
  heroKeyword: string;
  competitorName: string;
  features: Feature[];
  advantages: string[];
  children: React.ReactNode;
  onCtaClick: () => void;
}

function FeatureCell({ value }: { value: string }) {
  if (value === 'yes') return <CheckCircle size={18} className="text-emerald-400" />;
  if (value === 'no') return <X size={18} className="text-red-400" />;
  if (value === 'partial') return <Minus size={18} className="text-amber-400" />;
  return <span className="text-[#ccc] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{value}</span>;
}

export default function ComparisonPageLayout({
  title,
  subtitle,
  heroKeyword,
  competitorName,
  features,
  advantages,
  children,
  onCtaClick,
}: ComparisonPageLayoutProps) {
  const location = useLocation();
  const canonicalUrl = `https://glitchtune.com${location.pathname}`;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const metaDescription = `Compare Glitchtune vs ${competitorName}: ${subtitle}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' },
      { '@type': 'ListItem', position: 2, name: heroKeyword, item: canonicalUrl },
    ],
  };

  const comparisonSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Glitchtune vs ${competitorName} - Feature Comparison`,
    description: metaDescription,
    numberOfItems: features.length,
    itemListElement: features.map((feature, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: feature.name,
      description: `Glitchtune: ${feature.glitchtune} | ${competitorName}: ${feature.competitor}`,
    })),
  };

  return (
    <div className="pt-12 min-h-screen bg-[#0d0d0d]">
      <SEOHead
        title={`${title} | Glitchtune`}
        description={metaDescription}
        canonical={canonicalUrl}
        ogTitle={title}
        ogDescription={metaDescription}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonSchema) }}
      />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white hover:text-[#ffb800] transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Glitchtune</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/ai-voice-agent-services" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Services</Link>
            <Link to="/compare/ai-voice-agents-vs-call-centers" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Comparisons</Link>
            <Link to="/faq" className="text-[#999] hover:text-white text-sm transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>FAQ</Link>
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
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
            {title}
          </h1>
          <p className="text-[#999] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            {subtitle}
          </p>
        </div>
      </header>

      {/* Comparison Table */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <div className="border border-[#1a1a1a] rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 bg-[#111] border-b border-[#1a1a1a]">
            <div className="p-4 text-[#666] text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Feature</div>
            <div className="p-4 text-center">
              <span className="text-[#ffb800] text-sm font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>Glitchtune</span>
            </div>
            <div className="p-4 text-center">
              <span className="text-[#999] text-sm font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>{competitorName}</span>
            </div>
          </div>
          {features.map((feature, idx) => (
            <div
              key={feature.name}
              className={`grid grid-cols-3 ${idx !== features.length - 1 ? 'border-b border-[#1a1a1a]' : ''}`}
            >
              <div className="p-4 text-[#ccc] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>{feature.name}</div>
              <div className="p-4 flex items-center justify-center">
                <FeatureCell value={feature.glitchtune} />
              </div>
              <div className="p-4 flex items-center justify-center">
                <FeatureCell value={feature.competitor} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Glitchtune */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-8" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Why teams choose Glitchtune
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {advantages.map((adv) => (
            <div key={adv} className="flex items-start gap-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-4">
              <CheckCircle size={18} className="text-[#ffb800] flex-shrink-0 mt-0.5" />
              <span className="text-[#ccc] text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>{adv}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Page-specific content */}
      <div className="max-w-4xl mx-auto px-6">
        {children}
      </div>

      {/* Related pages */}
      <section className="max-w-4xl mx-auto px-6 mt-16">
        <h2 className="text-white text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
          Explore our services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { path: '/ai-voice-agent-services', label: 'AI Voice Agent Services' },
            { path: '/ai-phone-agent', label: 'AI Phone Agent' },
            { path: '/ai-receptionist', label: 'AI Receptionist' },
            { path: '/ai-call-automation', label: 'AI Call Automation' },
          ].map((page) => (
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
        </div>
      </section>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-6 pb-24 mt-16">
        <div className="text-center bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-10">
          <h2 className="text-white text-2xl md:text-3xl mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
            Ready to see the difference?
          </h2>
          <p className="text-[#999] mb-8 max-w-md mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Get a free proof-of-concept built for your exact use case. No commitment required.
          </p>
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 bg-[#ffb800] text-black px-8 py-3.5 rounded-full font-semibold hover:bg-[#e5a600] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <Phone size={16} />
            Book a Demo
          </button>
        </div>
      </div>
    </div>
  );
}
