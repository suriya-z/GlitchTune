import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Clock } from 'lucide-react';
import SEOHead from '../components/SEOHead';

interface Props {
  onCtaClick: () => void;
}

const posts = [
  {
    slug: '/blog/why-businesses-still-lose-customers-after-missed-calls',
    title: 'Why Businesses Still Lose Customers After the First Missed Call',
    excerpt: "Most businesses never realize how many opportunities disappear between 'we missed your call' and the customer moving on.",
    date: '2025-11-15',
    readTime: '7 min read',
    category: 'Customer Experience',
  },
];

export default function Blog({ onCtaClick }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Voice Agent Insights & Resources',
    description: 'Expert analysis on AI voice technology, call automation, and customer experience optimization.',
    url: 'https://glitchtune.com/blog',
    publisher: {
      '@type': 'Organization',
      name: 'Glitchtune',
      url: 'https://glitchtune.com',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://glitchtune.com/blog' },
    ],
  };

  return (
    <div className="pt-12 min-h-screen bg-[#0d0d0d]">
      <SEOHead
        title="AI Voice Agent Insights & Resources | Glitchtune Blog"
        description="Expert analysis on AI voice technology, call automation ROI, and customer experience optimization for modern businesses."
        canonical="https://glitchtune.com/blog"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
            Resources
          </span>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
            AI Voice Agent Insights
          </h1>
          <p className="text-[#999] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            Research, case studies, and practical guides on deploying AI voice technology for business growth.
          </p>
        </div>
      </header>

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={post.slug}
              className="block group border border-[#1a1a1a] bg-[#0a0a0a] rounded-xl p-8 hover:border-[#ffb800]/30 hover:bg-[#111] transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#ffb800] font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {post.category}
                </span>
                <span className="text-[#444]">|</span>
                <span className="flex items-center gap-1 text-[#666] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>
              <h2 className="text-white text-2xl md:text-3xl mb-3 group-hover:text-[#ffb800] transition-colors" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
                {post.title}
              </h2>
              <p className="text-[#999] text-base leading-relaxed mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                {post.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-[#ffb800] text-sm font-medium group-hover:gap-2 transition-all" style={{ fontFamily: "'Inter', sans-serif" }}>
                Read article <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-10">
          <h2 className="text-white text-2xl md:text-3xl mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}>
            Ready to automate your calls?
          </h2>
          <p className="text-[#999] mb-8 max-w-md mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            See how Glitchtune's AI voice agents can handle your inbound and outbound calls.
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
