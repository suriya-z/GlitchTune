import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';

interface FooterProps {
  onCtaClick: () => void;
}

function Footer({ onCtaClick }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="about" className="bg-[#060606] text-white pt-20 pb-10 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main grid: Brand | Services | Resources | Company */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-12 lg:gap-x-20 mb-20">

          {/* Brand Block — Left side (unchanged) */}
          <div className="md:col-span-4 max-w-sm">
            <h2
              className="text-[#e0e0e0] text-3xl md:text-4xl font-medium italic mb-5"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
            >
              Experience the glitch
            </h2>
            <p className="text-[#808080] text-base leading-relaxed mb-6">
              We build Voice AI solutions that sound human, scale infinitely, and convert like nothing else.
            </p>
            <div className="flex flex-col gap-2 mb-8">
              <a href="tel:+12059641201" className="flex items-center gap-2 text-[#999] hover:text-white transition-colors text-sm" style={{ fontFamily: "'Barlow', sans-serif" }}>
                <Phone size={14} className="text-[#ffb800]" />
                +1 (205) 964-1201
              </a>
              <a href="mailto:303suriya@gmail.com" className="flex items-center gap-2 text-[#999] hover:text-white transition-colors text-sm" style={{ fontFamily: "'Barlow', sans-serif" }}>
                <Mail size={14} className="text-[#ffb800]" />
                303suriya@gmail.com
              </a>
            </div>
            <MagneticButton
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-base font-medium hover:bg-gray-100"
            >
              Get in Touch
              <ArrowRight size={16} className="gt-arrow" />
            </MagneticButton>
          </div>

          {/* Navigation columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-12 lg:gap-x-20 gap-y-12">

            {/* Services */}
            <nav>
              <h4
                className="text-white font-semibold text-xs uppercase tracking-[0.15em] mb-6"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                Services
              </h4>
              <ul className="flex flex-col gap-[14px]">
                {[
                  { label: 'AI Voice Agents', path: '/ai-voice-agent-services' },
                  { label: 'AI Phone Agents', path: '/ai-phone-agent' },
                  { label: 'AI Receptionist', path: '/ai-receptionist' },
                  { label: 'AI Call Automation', path: '/ai-call-automation' },
                  { label: 'Conversational AI', path: '/conversational-ai-services' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="gt-link-underline text-[#9a9a9a] hover:text-white transition-colors text-[14px]"
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Resources */}
            <nav>
              <h4
                className="text-white font-semibold text-xs uppercase tracking-[0.15em] mb-6"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                Resources
              </h4>
              <ul className="flex flex-col gap-[14px]">
                {[
                  { label: 'Why Missed Calls Cost You', path: '/blog/why-businesses-still-lose-customers-after-missed-calls' },
                  { label: 'FAQ', path: '/faq' },
                  { label: 'AI Agents vs Call Centers', path: '/compare/ai-voice-agents-vs-call-centers' },
                  { label: 'AI Receptionist vs Answering', path: '/compare/ai-receptionist-vs-answering-service' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="gt-link-underline text-[#9a9a9a] hover:text-white transition-colors text-[14px]"
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav>
              <h4
                className="text-white font-semibold text-xs uppercase tracking-[0.15em] mb-6"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                Company
              </h4>
              <ul className="flex flex-col gap-[14px]">
                {[
                  { label: 'Book a Demo', action: () => scrollTo('booking') },
                  { label: 'Contact Us', action: onCtaClick },
                  { label: 'How It Works', action: () => scrollTo('solutions') },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={item.action}
                      className="gt-link-underline text-[#9a9a9a] hover:text-white transition-colors text-[14px] text-left"
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Mini CTA */}
              <div className="mt-8 pt-6 border-t border-[#1a1a1a]">
                <button
                  onClick={() => scrollTo('booking')}
                  className="flex items-center gap-2 text-[#ffb800] hover:text-[#e5a600] transition-colors text-sm font-medium"
                  style={{ fontFamily: "'Barlow', sans-serif" }}
                >
                  <Phone size={13} />
                  Start Free Demo
                </button>
              </div>
            </nav>

          </div>
        </div>

        {/* Large brand text */}
        <div className="relative -mx-6 md:-mx-12 lg:-mx-20 mb-12">
          <h3
            className="text-white font-black text-[clamp(60px,12vw,160px)] leading-[0.85] tracking-[-0.04em] text-center select-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Glitchtune
          </h3>
        </div>

        {/* Bottom bar: copyright + legal */}
        <div className="border-t border-[#1a1a1a] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span
            className="text-[#555] text-sm"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            &copy; 2026 GlitchTune. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item, idx) => (
              <button
                key={item}
                className="text-[#666] hover:text-white transition-colors text-sm"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                {item}
                {idx < 2 && <span className="ml-5 text-[#333]">|</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
