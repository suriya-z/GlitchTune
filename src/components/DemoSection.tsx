import DemoBox from './DemoBox';

export default function DemoSection() {
  return (
    <section id="demo" className="bg-[#0d0d0d] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <p
            className="text-[11px] tracking-[0.3em] uppercase text-[#ffb800] mb-5"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
          >
            Live Demo
          </p>
          <h2
            className="text-white text-3xl md:text-5xl leading-[1.1]"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: 'italic' }}
          >
            Hear it. Believe it.
          </h2>
          <p className="text-[#666] text-base mt-4 max-w-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
            Type anything. Pick a voice. Hit play. This is not a recording.
          </p>
        </div>
        <DemoBox />
      </div>
    </section>
  );
}
