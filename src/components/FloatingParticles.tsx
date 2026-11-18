export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute top-1/3 right-[15%] w-[300px] h-[300px]">
        <div className="pulse-ring absolute top-1/2 left-1/2 w-full h-full rounded-full border border-[#ffb800]/10" />
        <div className="pulse-ring-delay absolute top-1/2 left-1/2 w-full h-full rounded-full border border-[#ffb800]/8" />
        <div className="pulse-ring-delay-2 absolute top-1/2 left-1/2 w-full h-full rounded-full border border-[#ffb800]/5" />
      </div>
      <div className="absolute top-[20%] left-[5%] w-1 h-1 rounded-full bg-white/10" />
      <div className="absolute top-[60%] right-[10%] w-1.5 h-1.5 rounded-full bg-[#ffb800]/15" />
      <div className="absolute bottom-[30%] left-[40%] w-1 h-1 rounded-full bg-white/8" />
    </div>
  );
}
