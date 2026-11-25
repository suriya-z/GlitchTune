import { useState, useEffect, lazy, Suspense, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatedLogo } from './AnimatedLogo';
import MagneticButton from './MagneticButton';
import DecodeText from './signal/DecodeText';
import SlideToAnswer from './signal/SlideToAnswer';
import VoiceSculpture from './signal/VoiceSculpture';

const DemoBox = lazy(() => import('./DemoBox'));
const CallOverlay = lazy(() => import('./CallOverlay'));

interface HeroProps {
  onOpenContact: () => void;
}

const serviceLinks = [
  { path: '/ai-voice-agent-services', label: 'AI Voice Agents', line: '"Thanks for calling, how can I help?"' },
  { path: '/ai-phone-agent', label: 'AI Phone Agents', line: '"I can book that for Thursday at 3."' },
  { path: '/ai-receptionist', label: 'AI Receptionist', line: '"Dr. Chen is free tomorrow at nine."' },
  { path: '/ai-call-automation', label: 'AI Call Automation', line: '"Routing you to billing now."' },
  { path: '/conversational-ai-services', label: 'Conversational AI', line: '"Of course. Let me check that."' },
];

const resourceLinks = [
  { path: '/faq', label: 'FAQ' },
  { path: '/compare/ai-voice-agents-vs-call-centers', label: 'AI Agents vs Call Centers' },
  { path: '/compare/ai-receptionist-vs-answering-service', label: 'AI Receptionist vs Answering Service' },
];

const navLabel = 'gt-link-underline inline-flex items-center h-10 text-[#aaa] hover:text-white transition-colors duration-300 text-[12px] tracking-[0.16em] uppercase';

export default function Hero({ onOpenContact }: HeroProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [showCall, setShowCall] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const t = window.setTimeout(() => setAnswered(true), 1300);
    return () => window.clearTimeout(t);
  }, []);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' },
    ],
  };

  return (
    <div role="main" className="relative bg-[#0d0d0d]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav className={`fixed top-0 left-0 right-0 z-30 px-6 lg:px-12 transition-all duration-300 bg-[#0d0d0d] ${
        isScrolled ? 'py-3 border-b border-[#1c1c1c]' : 'pt-5 pb-3 border-b border-transparent'
      }`}>
        <div className="flex items-center justify-between max-w-[1400px] mx-auto gap-6">
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <AnimatedLogo />
          </div>

          <div className="hidden xl:flex items-center gap-2 gt-kicker text-[#6b6b6b] gt-nav-item" aria-hidden="true">
            <span className="gt-onair" />
            <span className="text-[#cfcfcf]">On air</span>
            <span className="text-[#333]">/</span>
            <span>24/7</span>
            <span className="text-[#333]">/</span>
            <span>340ms avg answer</span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <div
              className="relative gt-nav-item"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className={navLabel} aria-expanded={servicesOpen} onFocus={() => setServicesOpen(true)}>
                Services
              </button>
              <div className={`absolute top-full right-[-160px] pt-5 transition-all duration-300 ${
                servicesOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}>
                <div className="bg-[#0d0d0d] border border-[#232323] rounded-sm w-[520px]">
                  <div className="flex justify-between px-6 pt-5 pb-3 gt-kicker text-[#555] border-b border-[#1c1c1c]">
                    <span>Index</span><span>05 lines</span>
                  </div>
                  <ul>
                    {serviceLinks.map((item, i) => (
                      <li key={item.path} className="border-b border-[#1a1a1a] last:border-b-0">
                        <Link
                          to={item.path}
                          onBlur={() => i === serviceLinks.length - 1 && setServicesOpen(false)}
                          className="group/item grid grid-cols-[40px_1fr_auto] items-baseline gap-2 px-6 py-3.5 hover:bg-[#121212] transition-colors"
                        >
                          <span className="gt-mono text-[11px] text-[#555] group-hover/item:text-[#ffb800]">0{i + 1}</span>
                          <span>
                            <span className="block text-white text-[22px] leading-[1.2] gt-serif">{item.label}</span>
                            <span className="block max-h-0 overflow-hidden group-hover/item:max-h-6 transition-all duration-300 text-[12px] text-[#888] mt-0.5">{item.line}</span>
                          </span>
                          <ArrowUpRight size={15} className="text-[#444] group-hover/item:text-[#ffb800] transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div
              className="relative gt-nav-item"
              style={{ animationDelay: '80ms' }}
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button className={navLabel} aria-expanded={resourcesOpen} onFocus={() => setResourcesOpen(true)}>
                Resources
              </button>
              <div className={`absolute top-full right-[-40px] pt-5 transition-all duration-300 ${
                resourcesOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}>
                <ul className="bg-[#0d0d0d] border border-[#232323] rounded-sm w-[340px] py-2">
                  {resourceLinks.map((item, i) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onBlur={() => i === resourceLinks.length - 1 && setResourcesOpen(false)}
                        className="group/item flex items-baseline gap-4 px-6 py-3 hover:bg-[#121212] transition-colors"
                      >
                        <span className="gt-mono text-[11px] text-[#555] group-hover/item:text-[#ffb800]">R{i + 1}</span>
                        <span className="text-white text-[15px]">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link to="/pricing" className={`gt-nav-item ${navLabel}`} style={{ animationDelay: '160ms' }}>
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCall(true)}
              className="hidden md:inline-flex items-center gap-2.5 h-10 px-4 rounded-full border border-[#2a2a2a] hover:border-[#ffb800] text-[#ffb800] transition-colors"
              aria-label="Call now"
            >
              <span className="gt-ring-meter" aria-hidden="true"><i /><i /><i /></span>
              <span className="text-[11px] tracking-[0.16em] uppercase text-white" style={{ fontWeight: 500 }}>Call</span>
            </button>
            <MagneticButton
              onClick={onOpenContact}
              className="bg-white text-black px-6 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase hover:bg-[#f0f0f0] hidden sm:flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Book a Demo
              <ArrowRight size={14} className="gt-arrow" />
            </MagneticButton>
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-20 bg-[#0d0d0d] transition-[clip-path] duration-500 lg:hidden ${
        mobileMenuOpen ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)] pointer-events-none'
      }`} style={{ transitionTimingFunction: 'cubic-bezier(0.7,0,0.2,1)' }}>
        <div className="pt-24 px-6 pb-8 h-full overflow-y-auto flex flex-col">
          <p className="gt-kicker text-[#555] mb-4">Services</p>
          <ul className="mb-8">
            {serviceLinks.map((item, i) => (
              <li key={item.path} className="border-b border-[#1a1a1a]">
                <Link
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline gap-4 py-3"
                >
                  <span className="gt-mono text-[11px] text-[#ffb800]">0{i + 1}</span>
                  <span className="gt-serif text-white text-[28px] leading-[1.2]">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="gt-kicker text-[#555] mb-2">Resources</p>
          <ul className="mb-8">
            {[...resourceLinks, { path: '/pricing', label: 'Pricing' }].map((item) => (
              <li key={item.path}>
                <Link to={item.path} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#ccc] text-[17px]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); setShowCall(true); }}
              className="gt-btn-glow h-12 rounded-full border border-[#2a2a2a] text-white text-[13px] tracking-[0.12em] uppercase flex items-center justify-center gap-2"
            >
              <span className="gt-ring-meter text-[#ffb800]" aria-hidden="true"><i /><i /><i /></span>
              Call now
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="gt-btn-glow h-12 rounded-full bg-white text-black text-[13px] tracking-[0.12em] uppercase font-medium flex items-center justify-center gap-2"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>

      <section aria-labelledby="hero-title" className="relative min-h-[calc(100svh-76px)] flex flex-col pt-8 lg:pt-10 pb-12 px-6 lg:px-12 overflow-hidden">
        <div className="pointer-events-none absolute top-[8%] bottom-[4%] right-[-40%] sm:right-[-22%] lg:right-[-12%] w-[120%] sm:w-[80%] lg:w-[56%] opacity-40 sm:opacity-60 lg:opacity-75" aria-hidden="true">
          <VoiceSculpture />
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto flex items-center justify-between gt-kicker">
          <span className="flex items-center gap-3 text-[#cfcfcf]">
            <span className={answered ? 'w-1.5 h-1.5 rounded-full bg-[#ffb800]' : 'gt-onair'} />
            {answered ? <DecodeText text="Connected / Line 01" duration={500} /> : <span>Incoming / 02:47 AM</span>}
          </span>
          <span className="hidden sm:block">
            <span className="text-[#666]">Tired of </span>
            <span className="text-[#ffb800]">losing calls?</span>
          </span>
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto flex-1 flex flex-col justify-center py-12">
          <h1
            id="hero-title"
            className="text-white"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(44px, 8.4vw, 136px)',
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
            }}
          >
            <span className="block"><DecodeText text="The future of" start={answered} duration={700} /></span>
            <span className="block pl-[6vw]"><DecodeText text="customer conversations" start={answered} delay={180} duration={900} /></span>
            <span className="flex flex-wrap items-center gap-x-[2vw]">
              <DecodeText text="has already" start={answered} delay={380} duration={700} />
              <span aria-hidden="true" className={`hidden sm:inline-block flex-1 max-w-[260px] min-w-[48px] ${answered ? 'is-in' : ''}`}>
                <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="w-full h-[0.6em] overflow-visible">
                  <path
                    d="M0 20 H70 l8 -16 l10 32 l9 -24 l7 10 H200"
                    pathLength={1}
                    className="gt-draw"
                    style={{ '--len': 1, transitionDelay: '500ms' } as CSSProperties}
                    stroke="#ffb800"
                    strokeWidth="2"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
              <span className="text-[#ffb800]"><DecodeText text="arrived" start={answered} delay={700} duration={600} /></span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-[#1c1c1c] pt-8">
          <p className="md:col-span-5 text-[#9a9a9a] text-[16px] leading-[1.6] max-w-md" style={{ fontFamily: "'Inter', sans-serif" }}>
            Customers naturally trust businesses that feel instantly available. Our AI voice systems make your company sound responsive 24/7.
          </p>
          <div className="md:col-span-4 flex flex-col gap-2">
            <SlideToAnswer onAnswer={() => setShowCall(true)} />
            <span className="gt-kicker text-[#555] pl-2">Drag to answer, or just tap.</span>
          </div>
          <dl className="hidden md:grid md:col-span-3 grid-cols-2 gap-4 gt-mono text-[11px] text-[#666]">
            <div><dt className="uppercase tracking-[0.16em]">Answer</dt><dd className="text-white text-[15px] mt-1">340ms</dd></div>
            <div><dt className="uppercase tracking-[0.16em]">Line</dt><dd className="text-white text-[15px] mt-1">Open 24/7</dd></div>
          </dl>
        </div>
      </section>

      <section id="demo" aria-labelledby="demo-title" className="relative px-4 lg:px-12 pt-20 pb-24 border-t border-[#1c1c1c]">
        <div className="pointer-events-none absolute inset-0 hidden lg:grid grid-cols-12 px-12" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => <div key={i} className="border-l border-[#141414] last:border-r" />)}
        </div>
        <div className="relative max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="gt-kicker text-[#ffb800] mb-4">Channel 02 / The studio booth</p>
              <h2 id="demo-title" className="gt-serif text-white text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.02em]">
                Hear it before <br className="hidden sm:block" />you believe it.
              </h2>
            </div>
            <p className="text-[#888] text-[15px] leading-[1.6] max-w-xs">
              Pick a channel, edit the script, press play. Every word is generated live.
            </p>
          </div>
          <Suspense fallback={<div className="h-[400px] bg-[#111] rounded-xl border border-[#1a1a1a] animate-pulse" />}>
            <DemoBox />
          </Suspense>
        </div>
      </section>
      {showCall && <Suspense fallback={null}><CallOverlay onClose={() => setShowCall(false)} /></Suspense>}
    </div>
  );
}
