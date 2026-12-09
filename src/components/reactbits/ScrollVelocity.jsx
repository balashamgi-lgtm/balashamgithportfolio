const ScrollVelocity = ({ items = [], className = "" }) => {
  if (!items.length) return null;

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-4 ${className}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#06060a] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#06060a] to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-10">
        {[...items, ...items].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 text-sm font-medium tracking-wide text-slate-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/80" />
            <span className="whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollVelocity;
