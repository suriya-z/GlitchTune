import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onCtaClick: () => void;
}

export default function CtaBanner({ onCtaClick }: CtaBannerProps) {
  return (
    <section className="bg-[#1a1a1a] py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="text-white text-3xl md:text-5xl leading-tight mb-5 italic"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
        >
          Ready to upgrade your
          <br />
          customer experience?
        </h2>
        <p className="text-[#999] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Tell us about your project and our team will craft a custom Voice AI solution tailored to your business needs.
        </p>
        <button
          onClick={onCtaClick}
          className="gt-btn-ripple gt-btn-glow gt-btn-shine gt-btn-arrow-slide inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full text-base font-medium hover:bg-gray-100 transition-all"
        >
          Book a Demo
          <ArrowRight size={18} className="gt-arrow" />
        </button>
      </div>
    </section>
  );
}
