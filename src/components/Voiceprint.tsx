import { memo } from 'react';

// A voiceprint: rings pressed outward by a voice, like the groove of a record seen from above.
// The shape is worked out from the name it is given, so every solution has its own and always
// gets the same one. It is a still drawing: nothing here moves.
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function draw(name: string, rings: number, points: number) {
  const r = random(hash(name));
  // three tones: a slow one that gives the print its outline, and two finer ones
  const tones = [2 + Math.floor(r() * 3), 5 + Math.floor(r() * 4), 9 + Math.floor(r() * 6)].map((k, n) => ({
    k,
    w: [0.55, 0.3, 0.15][n] * (0.7 + r() * 0.6),
    phase: r() * Math.PI * 2,
    twist: (r() - 0.5) * 2.4,
  }));
  const total = tones.reduce((sum, t) => sum + t.w, 0);
  const peak = 0.4 + r() * 0.4; // where on the way out the voice is loudest
  const spread = 0.2 + r() * 0.16;
  const loud = 4 + r() * 2.5;

  return Array.from({ length: rings }, (_, i) => {
    const t = i / (rings - 1);
    const base = 5 + t * 34;
    const env = Math.exp(-(((t - peak) / spread) ** 2));
    const amp = 0.3 + env * loud + t * 0.6;
    let d = '';
    for (let j = 0; j < points; j++) {
      const a = (j / points) * Math.PI * 2;
      const v = tones.reduce((sum, tone) => sum + (tone.w / total) * Math.sin(tone.k * a + tone.phase + tone.twist * t), 0);
      const rad = base + amp * v;
      d += `${j ? 'L' : 'M'}${(50 + rad * Math.cos(a)).toFixed(1)} ${(50 + rad * Math.sin(a)).toFixed(1)}`;
    }
    const hot = Math.abs(t - peak) < spread * 0.3;
    // a small print has few rings: its quiet ones are drawn stronger so they still read
    return { d: `${d}Z`, hot, o: hot ? 1 : Number(((rings < 12 ? 0.42 : 0.2) + 0.55 * env).toFixed(2)) };
  });
}

function Voiceprint({ name, small }: { name: string; small?: boolean }) {
  const rings = draw(name, small ? 9 : 26, small ? 48 : 96);
  return (
    <svg className="vp" viewBox="0 0 100 100" aria-hidden="true">
      {rings.map((ring, i) => (
        <path key={i} d={ring.d} className={ring.hot ? 'vp__hot' : undefined} opacity={ring.o} />
      ))}
    </svg>
  );
}

export default memo(Voiceprint);
