import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, Menu, X, ArrowRight, Bot, PhoneCall, UserCheck, Workflow, MessageSquare, HelpCircle, GitCompare, Zap } from 'lucide-react';
import { ShimmerButton } from './ui/shimmer-button';
import { AnimatedLogo } from './AnimatedLogo';
import FloatingParticles from './FloatingParticles';
import MagneticButton from './MagneticButton';

const DemoBox = lazy(() => import('./DemoBox'));
const CallOverlay = lazy(() => import('./CallOverlay'));

interface HeroProps {
  onOpenContact: () => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [showCall, setShowCall] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoInView, setVideoInView] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const el = videoContainerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVideoInView(true); observer.disconnect(); } },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setResourcesOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const serviceLinks = [
    { path: '/ai-voice-agent-services', icon: Bot, label: 'AI Voice Agents' },
    { path: '/ai-phone-agent', icon: PhoneCall, label: 'AI Phone Agents' },
    { path: '/ai-receptionist', icon: UserCheck, label: 'AI Receptionist' },
    { path: '/ai-call-automation', icon: Workflow, label: 'AI Call Automation' },
    { path: '/conversational-ai-services', icon: MessageSquare, label: 'Conversational AI' },
  ];

  const resourceLinks = [
    { path: '/faq', icon: HelpCircle, label: 'FAQ' },
    { path: '/compare/ai-voice-agents-vs-call-centers', icon: GitCompare, label: 'AI Agents vs Call Centers' },
    { path: '/compare/ai-receptionist-vs-answering-service', icon: GitCompare, label: 'AI Receptionist vs Answering Service' },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://glitchtune.com' },
    ],
  };

  return (
    <div role="main" className="relative min-h-screen bg-[#0d0d0d]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FloatingParticles />
      <nav className={`fixed top-0 left-0 right-0 z-30 px-6 lg:px-12 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#1a1a1a]'
          : 'pt-5 pb-2 bg-[#0d0d0d]'
      }`}>
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <AnimatedLogo />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {/* Services dropdown */}
            <div
              className="relative gt-nav-item"
              style={{ animationDelay: '0ms' }}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="gt-link-underline text-[#aaa] hover:text-white transition-all duration-300 text-[13px] tracking-[0.12em] uppercase flex items-center gap-1"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
              >
                Services
                <ChevronRight size={12} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-90' : ''}`} />
              </button>

              <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-200 ${
                servicesOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}>
                <div className="bg-[#0d0d0d] border border-[#222] rounded-lg p-5 min-w-[240px] shadow-xl">
                  <ul className="space-y-3">
                    {serviceLinks.map((item) => (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          className="flex items-center gap-3 text-white hover:text-[#ffb800] transition-colors text-[14px]"
                        >
                          <item.icon size={15} className="text-[#555]" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Resources dropdown */}
            <div
              className="relative gt-nav-item"
              style={{ animationDelay: '80ms' }}
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                className="gt-link-underline text-[#aaa] hover:text-white transition-all duration-300 text-[13px] tracking-[0.12em] uppercase flex items-center gap-1"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
              >
                Resources
                <ChevronRight size={12} className={`transition-transform duration-200 ${resourcesOpen ? 'rotate-90' : ''}`} />
              </button>

              <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-200 ${
                resourcesOpen
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}>
                <div className="bg-[#0d0d0d] border border-[#222] rounded-lg p-5 min-w-[300px] shadow-xl">
                  <ul className="space-y-3">
                    {resourceLinks.map((item) => (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          className="flex items-center gap-3 text-white hover:text-[#ffb800] transition-colors text-[14px]"
                        >
                          <item.icon size={15} className="text-[#555]" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <Link
              to="/pricing"
              className="gt-nav-item gt-link-underline text-[#aaa] hover:text-white transition-all duration-300 text-[13px] tracking-[0.12em] uppercase"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, animationDelay: '160ms' }}
            >
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <MagneticButton
              onClick={onOpenContact}
              className="bg-white text-black px-7 py-2.5 rounded-full text-[12px] tracking-[0.1em] uppercase hover:bg-[#f0f0f0] hidden sm:flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.08)]"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Book a Demo
              <ArrowRight size={14} className="gt-arrow" />
            </MagneticButton>
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-20 bg-[#0d0d0d] transition-transform duration-300 ease-out lg:hidden ${
        mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="pt-24 px-6 pb-8 h-full overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h4 className="text-[#555] text-[11px] tracking-[0.2em] uppercase mb-4">SERVICES</h4>
              <ul className="space-y-4">
                {serviceLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-white text-lg"
                    >
                      <item.icon size={18} className="text-[#555]" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#1a1a1a] pt-6">
              <h4 className="text-[#555] text-[11px] tracking-[0.2em] uppercase mb-4">RESOURCES</h4>
              <ul className="space-y-4">
                {resourceLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-white text-lg"
                    >
                      <item.icon size={18} className="text-[#555]" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#1a1a1a] pt-6">
              <Link
                to="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-white text-lg"
              >
                <Zap size={18} className="text-[#555]" />
                Pricing
              </Link>
            </div>

            <div className="border-t border-[#1a1a1a] pt-6">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
                className="gt-btn-shine gt-btn-glow gt-btn-arrow-slide bg-white text-black px-6 py-3 rounded-full text-base font-medium w-full flex items-center justify-center gap-2"
              >
                Book a Demo
                <ArrowRight size={16} className="gt-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-6 lg:px-12 flex flex-col items-center text-center pt-16 lg:pt-20">
            <div>
            <div className="mb-6 text-[11px] tracking-[0.25em] uppercase" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
              <span className="text-[#666]">Tired of </span>
              <span className="text-[#ffb800] font-semibold">losing calls?</span>
            </div>

            <h1 className="mb-5 text-white leading-[1.05]" style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 400,
              fontStyle: 'italic',
              letterSpacing: '-0.01em'
            }}>
              The future of customer conversations<br /> has already arrived
            </h1>

            <p className="text-[#888] mb-8 max-w-xl mx-auto text-[16px] leading-[1.8]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
              Customers naturally trust businesses that feel instantly available — our AI voice systems make your company sound responsive 24/7.
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <ShimmerButton
                onClick={() => setShowCall(true)}
                shimmerColor="#000000"
                shimmerSize="2px"
                shimmerDuration="2s"
                background="rgba(255, 255, 255, 1)"
                className="px-7 py-3 gt-btn-glow"
              >
                <Phone size={16} className="mr-2 text-black gt-btn-phone-ring" />
                <span className="text-[12px] tracking-[0.1em] uppercase text-black" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                  Call Now
                </span>
              </ShimmerButton>
            </div>
            </div>


          </div>

          <div id="demo" className="relative mt-20">
            <div ref={videoContainerRef} className="absolute top-[40px] left-0 right-0 bottom-0 overflow-hidden">
              {!videoLoaded && !videoError && (
                <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] to-[#252525] flex items-center justify-center">
                  {videoInView && <div className="w-8 h-8 border-2 border-[#444] border-t-white rounded-full animate-spin" />}
                </div>
              )}
              {videoError && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#252525] to-[#0d0d0d]">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_#ffb800_0%,_transparent_70%)]" />
                </div>
              )}
              {videoInView && (
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="AI voice agent call center demo background animation"
                  className={`absolute inset-0 w-full h-full object-cover scale-[1.5] transition-opacity duration-700 ${
                    videoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  src="https://drive.google.com/uc?export=download&id=1sBOeKaIQV_5fhXJqNgGkr6Nf2UVBPA2_"
                  onLoadedData={() => setVideoLoaded(true)}
                  onError={() => setVideoError(true)}
                />
              )}
              <div className="absolute inset-0 bg-black/30" />
            </div>

            <div className="relative z-10 px-4 lg:px-8 pb-20">
              <div className="max-w-5xl mx-auto">
                <Suspense fallback={<div className="h-[400px] bg-[#111111]/95 rounded-xl border border-[#1a1a1a] animate-pulse" />}>
                  <DemoBox />
                </Suspense>
              </div>
            </div>
          </div>
      {showCall && <Suspense fallback={null}><CallOverlay onClose={() => setShowCall(false)} /></Suspense>}
    </div>
  );
}
