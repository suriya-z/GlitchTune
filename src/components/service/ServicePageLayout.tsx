import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEOHead from '../SEOHead';
import Btn from '../Btn';

const SERVICE_PAGES = [
  { path: '/ai-voice-agent-services', label: 'AI Voice Agent Services' },
  { path: '/ai-phone-agent', label: 'AI Phone Agent' },
  { path: '/ai-receptionist', label: 'AI Receptionist' },
  { path: '/ai-call-automation', label: 'AI Call Automation' },
  { path: '/conversational-ai-services', label: 'Conversational AI' },
];

interface ServicePageLayoutProps {
  title: string;
  /** a shorter <title> for search results, when the H1 is too long for one */
  seoTitle?: string;
  subtitle: string;
  /** a 40-60 word answer-first definition, shown first under the hero so search and AI answers can quote it */
  definition: string;
  metaDescription: string;
  heroKeyword: string;
  children: React.ReactNode;
  onCtaClick: () => void;
}

export default function ServicePageLayout({
  title,
  seoTitle,
  subtitle,
  definition,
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
      '@id': 'https://glitchtune.com/#organization',
      name: 'Glitchtune',
      url: 'https://glitchtune.com/',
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
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
      { '@type': 'ListItem', position: 2, name: heroKeyword, item: canonicalUrl },
    ],
  };

  const relatedPages = SERVICE_PAGES.filter((p) => p.path !== location.pathname);

  return (
    <div className="pt-12">
      <SEOHead
        title={`${seoTitle ?? title} | Glitchtune`}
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


      {/* Hero */}
      <header className="relative pt-24 pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-amber mb-6 font-semibold">
            {heroKeyword}
          </span>
          <h1 data-tune="" data-intro=""
            className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6"
            data-d=""
          >
            {title}
          </h1>
          <p className="text-ink-2 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            {subtitle}
          </p>
          <div className="gt-actions">
            <Btn label="Book an intro call" onClick={onCtaClick} />
            <Btn href="/#voice" label="Hear the voice" variant="ghost" arrow={false} />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pb-20">
        <p className="text-white text-lg md:text-xl leading-relaxed border-l-2 border-amber pl-5 mb-20 max-w-3xl">
          {definition}
        </p>
        {children}

        {/* Internal cross-links */}
        <section className="mt-20 pt-12 border-t border-line">
          <h2
            className="text-white text-2xl md:text-3xl mb-8"
            data-d=""
          >
            Explore related solutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((page) => (
              <Link reloadDocument
                key={page.path}
                to={page.path}
                className="group flex items-center justify-between bg-night-1 border border-line rounded-none px-6 py-4 hover:border-amber/30 transition-colors"
              >
                <span className="text-ink-2 group-hover:text-white transition-colors text-sm font-medium">
                  {page.label}
                </span>
                <ArrowRight size={14} className="text-ink-3 group-hover:text-amber transition-colors" />
              </Link>
            ))}
            <Link reloadDocument
              to="/compare/ai-voice-agents-vs-call-centers"
              className="group flex items-center justify-between bg-night-1 border border-line rounded-none px-6 py-4 hover:border-amber/30 transition-colors"
            >
              <span className="text-ink-2 group-hover:text-white transition-colors text-sm font-medium">
                AI Voice Agents vs Call Centers
              </span>
              <ArrowRight size={14} className="text-ink-3 group-hover:text-amber transition-colors" />
            </Link>
            <Link reloadDocument
              to="/compare/ai-receptionist-vs-answering-service"
              className="group flex items-center justify-between bg-night-1 border border-line rounded-none px-6 py-4 hover:border-amber/30 transition-colors"
            >
              <span className="text-ink-2 group-hover:text-white transition-colors text-sm font-medium">
                AI Receptionist vs Answering Service
              </span>
              <ArrowRight size={14} className="text-ink-3 group-hover:text-amber transition-colors" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
