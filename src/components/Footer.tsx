import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import SignOffLine from './signal/SignOffLine';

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
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-4 flex items-center justify-between gt-kicker text-[#5c5c5c]">
          <span className="flex items-center gap-2"><span className="gt-onair" />Line open 24/7</span>
          <span>End of transmission</span>
        </div>
        <h2
          className="gt-serif text-white leading-[0.95] tracking-[-0.03em] sm:whitespace-nowrap -ml-[0.04em]"
          style={{ fontSize: 'clamp(52px, 9.6vw, 172px)' }}
        >
          Experience the <span className="text-[#ffb800]">glitch</span>
        </h2>
        <SignOffLine />
        <div className="mb-20" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-12 lg:gap-x-20 mb-20">

          {/* Brand Block — Left side (unchanged) */}
          <div className="md:col-span-4 max-w-sm">
            <p className="text-[#9a9a9a] text-[17px] leading-[1.6] mb-6">
              We build Voice AI solutions that sound human, scale infinitely, and convert like nothing else.
            </p>
            <div className="flex flex-col gap-2 mb-8">
              <a href="tel:+12059641201" className="flex items-center gap-2 text-[#999] hover:text-white transition-colors text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <Phone size={14} className="text-[#ffb800]" />
                +1 (205) 964-1201
              </a>
              <a href="mailto:303suriya@gmail.com" className="flex items-center gap-2 text-[#999] hover:text-white transition-colors text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <Mail size={14} className="text-[#ffb800]" />
                303suriya@gmail.com
              </a>
            </div>
            <MagneticButton
              onClick={onCtaClick}
              className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-[12px] tracking-[0.14em] uppercase font-medium hover:bg-[#f0f0f0]"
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
                className="gt-kicker text-[#5c5c5c] mb-6"
                style={{ fontFamily: "'Inter', sans-serif" }}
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
                      style={{ fontFamily: "'Inter', sans-serif" }}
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
                className="gt-kicker text-[#5c5c5c] mb-6"
                style={{ fontFamily: "'Inter', sans-serif" }}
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
                      style={{ fontFamily: "'Inter', sans-serif" }}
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
                className="gt-kicker text-[#5c5c5c] mb-6"
                style={{ fontFamily: "'Inter', sans-serif" }}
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
                      style={{ fontFamily: "'Inter', sans-serif" }}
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
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <Phone size={13} />
                  Start Free Demo
                </button>
              </div>
            </nav>

          </div>
        </div>

        {/* Large brand text */}
        <div className="relative -mx-6 md:-mx-12 lg:-mx-20 mb-10 overflow-hidden">
          <p
            aria-hidden="true"
            className="text-center select-none leading-[0.78] tracking-[-0.06em] h-[0.62em] overflow-hidden"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 'clamp(80px, 21vw, 360px)' }}
          >
            <span className="gt-glitch-hover"><span className="text-[#1c1c1c]">Glitch</span><span className="text-[#ffb800]/90">tune</span></span>
          </p>
        </div>

        {/* Bottom bar: copyright + legal */}
        <div className="border-t border-[#1a1a1a] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span
            className="text-[#555] text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            &copy; 2026 GlitchTune. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item, idx) => (
              <button
                key={item}
                className="text-[#666] hover:text-white transition-colors text-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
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
