export function AnimatedLogo({ size = 'default' }: { size?: 'default' | 'large' }) {
  const dim = size === 'large' ? 36 : 28;

  return (
    <a href="#" className="group inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 32 32"
        width={dim}
        height={dim}
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-110"
        fill="none"
      >
        <rect width="32" height="32" rx="6" fill="#0d0d0d" />
        <path
          d="M4 16 h4 l3 -7 l4 14 l3.5 -9.5 l2.5 5.5 H28"
          stroke="url(#logo-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="gt-wave-draw"
        />
        <defs>
          <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffb800" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className="text-lg tracking-tight"
        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
      >
        <span className="text-white">Glitch</span>
        <span className="text-[#ffb800]">tune</span>
      </span>
    </a>
  );
}
