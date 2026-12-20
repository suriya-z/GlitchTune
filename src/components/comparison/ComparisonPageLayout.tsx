import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Phone, CheckCircle, X, Minus } from 'lucide-react';
import SEOHead from '../SEOHead';

interface Feature {
  name: string;
  glitchtune: 'yes' | 'no' | 'partial' | string;
  competitor: 'yes' | 'no' | 'partial' | string;
}

interface ComparisonPageLayoutProps {
  title: string;
  /** a shorter <title> for search results, when the H1 is too long for one */
  seoTitle?: string;
  /** the meta description; defaults to the subtitle */
  description?: string;
  subtitle: string;
  heroKeyword: string;
  competitorName: string;
  features: Feature[];
  advantages: string[];
  children: React.ReactNode;
  onCtaClick: () => void;
}

function FeatureCell({ value }: { value: string }) {
  const icon = (Icon: typeof X, cls: string, text: string) => (
    <span className="inline-flex justify-center">
      <Icon size={18} className={cls} aria-hidden="true" />
      <span className="sr-only">{text}</span>
    </span>
  );
  if (value === 'yes') return icon(CheckCircle, 'text-emerald-400', 'Yes');
  if (value === 'no') return icon(X, 'text-red-400', 'No');
  if (value === 'partial') return icon(Minus, 'text-amber-400', 'Partly');
  return <span className="text-ink-2 text-sm">{value}</span>;
}

export default function ComparisonPageLayout({
  title,
  seoTitle,
  description,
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

  const metaDescription = description ?? subtitle;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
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
    <div className="pt-12 min-h-screen bg-night-0">
      <SEOHead
        title={`${seoTitle ?? title} | Glitchtune`}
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


      {/* Hero */}
      <header className="relative pt-24 pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-amber mb-6 font-semibold">
            {heroKeyword}
          </span>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" data-d="">
            {title}
          </h1>
          <p className="text-ink-2 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>
      </header>

      {/* Comparison Table */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <div className="border border-line rounded-none overflow-hidden">
          <table className="w-full table-fixed border-collapse">
            <caption className="sr-only">
              Glitchtune compared with a {competitorName.toLowerCase()}, feature by feature
            </caption>
            <thead className="bg-night-1 border-b border-line">
              <tr>
                <th scope="col" className="p-4 text-left text-ink-3 text-sm font-medium">Feature</th>
                <th scope="col" className="p-4 text-center text-amber text-sm font-semibold">Glitchtune</th>
                <th scope="col" className="p-4 text-center text-ink-2 text-sm font-semibold">{competitorName}</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <tr key={feature.name} className={idx !== features.length - 1 ? 'border-b border-line' : ''}>
                  <th scope="row" className="p-4 text-left text-ink-2 text-sm font-normal">{feature.name}</th>
                  <td className="p-4 text-center align-middle">
                    <FeatureCell value={feature.glitchtune} />
                  </td>
                  <td className="p-4 text-center align-middle">
                    <FeatureCell value={feature.competitor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Why Glitchtune */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <h2 className="text-white text-3xl md:text-4xl mb-8" data-d="">
          Where Glitchtune is the stronger choice
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {advantages.map((adv) => (
            <div key={adv} className="flex items-start gap-3 bg-night-1 border border-line rounded-none p-4">
              <CheckCircle size={18} className="text-amber flex-shrink-0 mt-0.5" />
              <span className="text-ink-2 text-sm leading-relaxed">{adv}</span>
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
        <h2 className="text-white text-2xl mb-6" data-d="">
          Before you decide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { path: '/ai-receptionist', label: 'AI Receptionist Service' },
            { path: '/ai-receptionist-cost', label: 'What an AI Receptionist Costs' },
            { path: '/free-test-agent', label: 'The Free Test Agent' },
            { path: '/demo', label: 'Hear the Agent' },
          ].map((page) => (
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
        </div>
      </section>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-6 pb-24 mt-16">
        <div className="text-center bg-gradient-to-br from-night-1 to-night-1 border border-line rounded-none p-10">
          <h2 className="text-white text-2xl md:text-3xl mb-4" data-d="">
            Test it on your own calls first
          </h2>
          <p className="text-ink-2 mb-8 max-w-md mx-auto">
            We build a free test agent and it takes your after-hours or overflow calls for one week. If you decide not to go ahead, you owe nothing.
          </p>
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 bg-amber text-black px-8 py-3.5 rounded-full font-semibold hover:bg-amber-hot transition-colors"
          >
            <Phone size={16} />
            Get a free test agent
          </button>
        </div>
      </div>
    </div>
  );
}
