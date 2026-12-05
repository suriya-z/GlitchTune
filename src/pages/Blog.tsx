import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Clock } from 'lucide-react';
import SEOHead from '../components/SEOHead';

interface Props {
  onCtaClick: () => void;
}

const posts = [
  {
    slug: '/blog/test-ai-receptionist-before-you-pay',
    title: 'How to Test an AI Receptionist on Real Calls Before You Pay',
    excerpt: 'Write pass rules, make 12 scripted test calls, then send only after-hours or overflow calls to the agent for a week and read every transcript.',
    date: '2026-12-06',
    readTime: '12 min read',
    category: 'Buyer’s Guide',
  },
  {
    slug: '/blog/ai-phone-agent-for-small-business',
    title: 'AI Phone Agent for Small Business: A Buyer\u2019s Guide',
    excerpt: 'What an AI phone agent does for a small business, what it costs, what to check before you buy, and when it is not the right fit.',
    date: '2026-11-29',
    readTime: '8 min read',
    category: 'Buyer\u2019s Guide',
  },
  {
    slug: '/blog/why-businesses-still-lose-customers-after-missed-calls',
    title: 'Why Businesses Still Lose Customers After the First Missed Call',
    excerpt: "Most businesses never realize how many opportunities disappear between 'we missed your call' and the customer moving on.",
    date: '2026-05-19',
    readTime: '7 min read',
    category: 'Customer Experience',
  },
];

export default function Blog({ onCtaClick }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://glitchtune.com/blog' },
    ],
  };

  return (
    <div className="pt-12 min-h-screen bg-night-0">
      <SEOHead
        title="AI Voice Agent Insights & Resources | Glitchtune Blog"
        description="Expert analysis on AI voice technology, call automation ROI, and customer experience optimization for modern businesses."
        canonical="https://glitchtune.com/blog"
        page={{
          '@type': 'CollectionPage',
          hasPart: [
            {
              '@type': 'BlogPosting',
              '@id': 'https://glitchtune.com/blog/test-ai-receptionist-before-you-pay#article',
              headline: 'How to Test an AI Receptionist on Real Calls Before You Pay',
              url: 'https://glitchtune.com/blog/test-ai-receptionist-before-you-pay',
            },
            {
              '@type': 'BlogPosting',
              '@id': 'https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls#article',
              headline: 'Why Businesses Still Lose Customers After the First Missed Call',
              url: 'https://glitchtune.com/blog/why-businesses-still-lose-customers-after-missed-calls',
            },
            {
              '@type': 'BlogPosting',
              '@id': 'https://glitchtune.com/blog/ai-phone-agent-for-small-business#article',
              headline: 'AI Phone Agent for Small Business: A Buyer’s Guide',
              url: 'https://glitchtune.com/blog/ai-phone-agent-for-small-business',
            },
          ],
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />


      {/* Hero */}
      <header className="relative pt-24 pb-12 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-amber mb-6 font-semibold">
            Resources
          </span>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" data-d="">
            AI Voice Agent Insights
          </h1>
          <p className="text-ink-2 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Research, case studies, and practical guides on deploying AI voice technology for business growth.
          </p>
        </div>
      </header>

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-6">
          {posts.map((post) => (
            <Link reloadDocument
              key={post.slug}
              to={post.slug}
              className="block group border border-line bg-night-1 rounded-none p-8 hover:border-amber/30 hover:bg-night-1 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] tracking-[0.2em] uppercase text-amber font-semibold">
                  {post.category}
                </span>
                <span className="text-moon-dim">|</span>
                <span className="flex items-center gap-1 text-ink-3 text-sm">
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>
              <h2 className="text-white text-2xl md:text-3xl mb-3 group-hover:text-amber transition-colors" data-d="">
                {post.title}
              </h2>
              <p className="text-ink-2 text-base leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-amber text-sm font-medium group-hover:gap-2 transition-all">
                Read article <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-night-1 to-night-1 border border-line rounded-none p-10">
          <h2 className="text-white text-2xl md:text-3xl mb-4" data-d="">
            Ready to automate your calls?
          </h2>
          <p className="text-ink-2 mb-8 max-w-md mx-auto">
            See how Glitchtune's AI voice agents can handle your inbound and outbound calls.
          </p>
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 bg-amber text-black px-8 py-3.5 rounded-full font-semibold hover:bg-amber-hot transition-colors"
          >
            <Phone size={16} />
            Book a Demo
          </button>
        </div>
      </div>
    </div>
  );
}
