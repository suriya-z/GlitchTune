import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Clock } from 'lucide-react';
import SEOHead from '../components/SEOHead';

interface Props {
  onCtaClick: () => void;
}

// Newest work first. The title and excerpt of each post match its own page.
const posts = [
  {
    slug: '/blog/questions-to-ask-ai-receptionist-vendor',
    title: 'Questions to Ask an AI Receptionist Vendor Before You Sign',
    excerpt: 'How calls are billed, what happens when you go over, how you cancel, who keeps your number and who fixes mistakes, with what vendors’ own terms say.',
    readTime: '11 min read',
    category: 'Buyer’s checklist',
  },
  {
    slug: '/blog/ai-phone-agent-for-small-business',
    title: 'AI Receptionist for Small Business: Is It Worth It?',
    excerpt: 'Who an AI receptionist suits, which of three kinds to buy, what it costs in outline, and when a small business is better off with voicemail or a person.',
    readTime: '8 min read',
    category: 'Buyer’s guide',
  },
  {
    slug: '/blog/test-ai-receptionist-before-you-pay',
    title: 'How to Test an AI Receptionist on Real Calls Before You Pay',
    excerpt: 'Test an AI receptionist before you pay: write pass rules, make 12 scripted calls, then send it only after-hours or overflow calls for a week.',
    readTime: '13 min read',
    category: 'Buyer’s guide',
  },
  {
    slug: '/blog/why-businesses-still-lose-customers-after-missed-calls',
    title: 'How to Count Your Missed Calls and What They Cost',
    excerpt: 'Count your missed calls for one week, turn them into a monthly cost, and compare voicemail, an answering service and an AI receptionist for a small business.',
    readTime: '7 min read',
    category: 'How-to guide',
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
        title="AI Receptionist Guides for Small Business | Glitchtune Blog"
        description="Guides for small businesses buying an AI receptionist: what to ask a vendor, how to test one on your own calls, and how to count what missed calls cost you."
        canonical="https://glitchtune.com/blog"
        page={{
          '@type': 'CollectionPage',
          hasPart: posts.map((post) => ({
            '@type': 'BlogPosting',
            '@id': `https://glitchtune.com${post.slug}#article`,
            headline: post.title,
            url: `https://glitchtune.com${post.slug}`,
          })),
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
            Guides
          </span>
          <h1 data-tune="" data-intro="" className="text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6" data-d="">
            AI receptionist guides for small business
          </h1>
          <p className="text-ink-2 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Practical guides on choosing an AI receptionist, testing one on your own calls, and working out what missed calls cost you.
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
            Test a free agent on your own calls
          </h2>
          <p className="text-ink-2 mb-8 max-w-md mx-auto">
            <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/demo">
              Hear the agent
            </a>{' '}
            first. Then a{' '}
            <a className="text-amber underline underline-offset-4 decoration-amber/30" href="/free-test-agent">
              free test agent
            </a>{' '}
            takes your after-hours or overflow calls for one week before you pay anything.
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
